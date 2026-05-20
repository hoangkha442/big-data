import { getOrInsert, itForEach, sortBy } from "../lib/utils";
import { CallTreeProfileBuilder, Frame, FrameInfo, HostName, Profile, ProfileGroup, StatusInf } from "../lib/profile";
import { TimeFormatter } from "../lib/value-formatters";
import { getColorValue } from "@pigdata/pages/Dashboard/APM/Trace/AnotherTrace";

export type DistributedTrace = {
    duration: string;
    end_time: string;
    method: string;
    name: string;
    parent_span_id: string;
    serviceName: string;
    span: string;
    span_id: string;
    start_time: string;
    status: string;
    trace: string;
    trace_id: string;
    host: string;
    "container.id"?: string | null;
};

interface TraceNode {
    trace: DistributedTrace;
    children: TraceNode[];
    col: number;
    serviceName: string;
    host: HostName,
    status: StatusInf,
    color: string
}

type TypeMap = {
    [key: string]: string
}


export const convertToProfile = (data: DistributedTrace[], typeService: TypeMap): Profile => {
    const builder = new CallTreeProfileBuilder();

    // Sort the traces by startTime to ensure they are processed in the correct order
    data.sort((a, b) => parseFloat(a.start_time) - parseFloat(b.start_time));

    // Find the minimum startTime to normalize the timestamps
    const min = parseFloat(data[0].start_time);

    // Build a map of nodes
    const nodeMap = new Map<string, TraceNode>();
    data.forEach(trace => {
        const hostName: HostName = trace.host ? (trace["container.id"] ? {
            name: trace.host,
            type: "container"
        } : {
            name: trace.host,
            type: "host"
        }) : ({
            name: "",
            type: null
        })

        nodeMap.set(trace.span_id, {
            trace, children: [],
            col: 0,
            serviceName: trace.serviceName,
            host: hostName,
            status: trace.status ? (trace.status === '200' ? "success" : "error") : 'warning',
            color: getColorValue(typeService[trace.serviceName])
        });
    });
    // Build the tree structure and calculate column depth
    let rootNodes: TraceNode[] = [];
    nodeMap.forEach(node => {
        if (node.trace.parent_span_id) {
            const parentNode = nodeMap.get(node.trace.parent_span_id);
            if (parentNode) {
                parentNode.children.push(node);
            } else {
                rootNodes.push(node);
            }
        } else {
            rootNodes.push(node);
        }
    });
    console.log('rootNode', rootNodes)

    // Normalize the startTime and endTime and add nodes to the profile builder
    function addNodeToProfile(node: TraceNode, depth: number) {
        node.col = depth;
        const duration = parseFloat(node.trace.duration) * 1000; // Convert to milliseconds
        const startTime = parseFloat(node.trace.start_time) - min; // Normalize to start from 0
        const endTime = startTime + duration;
        const frameInfo: FrameInfo = {
            key: node.trace.span_id,
            name: node.trace.name,
            col: node.col,
            serviceName: node.serviceName,
            host: node.host,
            status: node.status,
            color: node.color
        };

        const traceFrame = new Frame(frameInfo);
        builder.enterFrame(traceFrame, startTime);
        node.children.forEach(child => addNodeToProfile(child, depth + 1));
        builder.leaveFrame(traceFrame, endTime);
    }

    rootNodes.forEach(root => addNodeToProfile(root, 0));
    builder.setValueFormatter(new TimeFormatter('microseconds'))
    return builder.build();
};

function isDistributedTrace(rawEvent: any): boolean {
    if (typeof rawEvent !== 'object') return false;
    const requiredKeys = [
        'duration', 'endTime', 'method', 'name', 'parent_span_id',
        'serviceName', 'span', 'span_id', 'startTime', 'status', 'trace', 'trace_id'
    ];
    return requiredKeys.every(key => key in rawEvent);
}

export function importDistributedTraces(events: DistributedTrace[], serviceName: string): ProfileGroup {
    // Maps trace IDs to events
    const eventsByTraceId = new Map<string, DistributedTrace[]>();

    // Group events by trace ID
    for (let event of events) {
        if (!isDistributedTrace(event)) continue;
        const DistributedTraces = getOrInsert(eventsByTraceId, event.trace_id, () => []);
        DistributedTraces.push(event);
    }

    const profiles: Profile[] = [];

    itForEach(eventsByTraceId.keys(), (traceId) => {
        const DistributedTraces = eventsByTraceId.get(traceId)!;
        sortBy(DistributedTraces, (e) => new Date(e.start_time).getTime());

        const profile = importFromDistributedTraces(DistributedTraces);
        profile.setName(`${serviceName} - ${traceId}`);
        profiles.push(profile);
    });

    return { name: serviceName, indexToView: 0, profiles };
}

function importFromDistributedTraces(DistributedTraces: DistributedTrace[]): Profile {
    const profile = new CallTreeProfileBuilder(
        new Date(DistributedTraces[DistributedTraces.length - 1].end_time).getTime() - new Date(DistributedTraces[0].start_time).getTime()
    );

    const frameBySpanId = new Map<string, Frame>();

    function frameForDistributedTrace(event: DistributedTrace) {
        return getOrInsert(frameBySpanId, event.span_id, () => {
            const name = event.name || '(unknown)';
            const file = event.trace;
            const line = parseInt(event.span, 10) || 0;
            return new Frame({
                key: `${name}:${file}:${line}`,
                name,
                file,
                line,
            });
        });
    }

    const sampleTimes: number[] = [];
    const samples: string[] = [];

    for (let event of DistributedTraces) {
        const startTime = new Date(event.start_time).getTime();
        const endTime = new Date(event.end_time).getTime();

        sampleTimes.push(startTime);
        samples.push(event.span_id);

        sampleTimes.push(endTime);
        samples.push(event.parent_span_id || '');
    }

    let prevStack: string[] = [];

    for (let i = 0; i < samples.length; i++) {
        const value = sampleTimes[i];
        const spanId = samples[i];

        if (!spanId) {
            while (prevStack.length > 0) {
                const closingSpanId = prevStack.pop()!;
                const closingEvent = DistributedTraces.find(e => e.span_id === closingSpanId);
                if (closingEvent) {
                    profile.leaveFrame(frameForDistributedTrace(closingEvent), value);
                }
            }
            continue;
        }

        const stackTopEvent = DistributedTraces.find(e => e.span_id === spanId);
        if (!stackTopEvent) continue;

        let lcaIndex = -1;

        for (lcaIndex = prevStack.length - 1; lcaIndex >= 0; lcaIndex--) {
            if (prevStack[lcaIndex] === spanId) break;
        }

        while (prevStack.length > lcaIndex + 1) {
            const closingSpanId = prevStack.pop()!;
            const closingEvent = DistributedTraces.find(e => e.span_id === closingSpanId);
            if (closingEvent) {
                profile.leaveFrame(frameForDistributedTrace(closingEvent), value);
            }
        }

        if (lcaIndex === -1) {
            const toOpen: DistributedTrace[] = [];
            for (let node: DistributedTrace | undefined = stackTopEvent; node; node = DistributedTraces.find(e => e.span_id === node.parent_span_id)) {
                toOpen.push(node);
            }
            toOpen.reverse();

            for (let node of toOpen) {
                profile.enterFrame(frameForDistributedTrace(node), value);
                prevStack.push(node.span_id);
            }
        }
    }

    // Ensure all frames are exited before completing the profile
    while (prevStack.length > 0) {
        const closingSpanId = prevStack.pop()!;
        const closingEvent = DistributedTraces.find(e => e.span_id === closingSpanId);
        if (closingEvent) {
            profile.leaveFrame(frameForDistributedTrace(closingEvent), sampleTimes[sampleTimes.length - 1]);
        }
    }

    profile.setValueFormatter(new TimeFormatter('microseconds'));
    return profile.build();
}