import { Edge, Position, Node } from "reactflow";
import { EdgeMarker } from "../Cluster/Cluster";
import { ThemeMode } from "@pigdata/store/themeSlice";
import { SizeProp } from "@fortawesome/fontawesome-svg-core";
import React from "react";
import { FaDatabase, FaGlobe, FaLayerGroup } from "react-icons/fa";
import { HiServer } from "react-icons/hi";
import { PiStack, PiWebhooksLogoBold } from "react-icons/pi";
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, DEFAULT_FONTSIZE, DEFAULT_POSITIONX, DEFAULT_POSITIONY, QUEUE_COLOR, TRANSLATE_CONSTANT, TRANSLATE_DISTANT, WEB_COLOR } from "@pigdata/constants/ServiceGraphConstant";

type ResultMap = {
    resultNode: Node[];
    resultEdge: Edge[];
    markerType: EdgeMarker[];
    minReq: number;
    maxReq: number;
    layers: string[][];
}

type RequestThreshold = {
    minReq: number;
    threshold1: number;
    threshold2: number;
    threshold3: number;
}



const calculateThreshold = (maxReq: number, minReq: number): RequestThreshold => {
    const thresholdNames = ['minReq', 'threshold1', 'threshold2', 'threshold3'];

    const calculateThresholdValue = (index: number): number => minReq + (index * (maxReq - minReq) * 100 / thresholdNames.length) / 100;

    const result: RequestThreshold = thresholdNames.reduce((acc, name, index) => {
        acc[name] = calculateThresholdValue(index);
        return acc;
    }, {} as RequestThreshold);

    return result;
};

const calculateWidthEdge = (resultThreshold: RequestThreshold, dataRequest: number): number => {
    const thresholds: Array<{ limit: number; width: number }> = [
        { limit: resultThreshold.threshold1, width: 2 },
        { limit: resultThreshold.threshold2, width: 6 },
        { limit: resultThreshold.threshold3, width: 10 },
    ];

    const defaultWidth = 14;
    const { width } = thresholds.find(t => dataRequest < t.limit) || { width: defaultWidth };

    return width;
};

const calculateNodeSize = (resultThreshold: RequestThreshold, dataRequest: number): {
    radiusCircle: string;
    iconSize: SizeProp;
    widthNode: string;
    thickNode: string;
    radiusNode: number;
} => {
    const thresholds = [
        { limit: resultThreshold.threshold1, circle: 'smallCircle', icon: 'xl', width: '60px', thick: '6px', radius: 60 },
        { limit: resultThreshold.threshold2, circle: 'mediumCircle', icon: '2x', width: '80px', thick: '8px', radius: 80 },
        { limit: resultThreshold.threshold3, circle: 'largeCircle', icon: '3x', width: '100px', thick: '10px', radius: 100 },
    ];

    const defaultSize = { circle: 'hugeCircle', icon: '4x', width: '120px', thick: '12px', radius: 120 };

    const { circle, icon, width, thick, radius } = thresholds.find(t => dataRequest < t.limit) || defaultSize;

    return {
        radiusCircle: circle,
        iconSize: icon as SizeProp,
        widthNode: width,
        thickNode: thick,
        radiusNode: radius
    };
};

export type ServiceType = {
    service_name: string;
    type_service: string;
    status?: 'active' | 'inactive'
}
export type ServiceGraph = {
    src_service: string;
    dest_service: string[]
}

export type ServiceInfor = {
    [key: string]: {
        c: string;
        latency: string;
        percentage: string;
    }
}
export const calculateNodeAndEdge = (
    serviceGraph: ServiceGraph[],
    theme: ThemeMode,
    animationEdge: boolean,
    serviceInfor: ServiceInfor,
    service_type: ServiceType[],
    time: number): ResultMap => {

    const graph: Record<string, string[]> = {};
    const inDegree: Record<string, number> = {};
    const layers: string[][] = [];
    const serviceQueue: string[] = [];
    const typeQueue: string[] = [];
    console.log('serviceInfor',serviceInfor)

    const newDataRequest = Object.keys(serviceInfor).map((item) => serviceInfor[item].c)
    newDataRequest.sort((a, b) => parseFloat(b) - parseFloat(a));

    const maxReq = Math.floor(parseFloat(newDataRequest[0]) * 100 / time) / 100;
    const minReq = Math.ceil(parseFloat(newDataRequest[(newDataRequest.length - 1)]) * 100 / time) / 100;
    const requestThreshold = calculateThreshold(maxReq, minReq)
    const typeData: { [key: string]: string } = {};
    const statusNode: { [key: string]: 'active' | 'inactive' } = {}
    for (let i = 0; i < service_type.length; i++) {
        typeData[service_type[i].service_name] = service_type[i].type_service;
        statusNode[service_type[i].service_name] = service_type[i].status
    }


    const inServiceQueue = {};
    const inTypeQueue = {};
    const resultNode: Node[] = [];
    const resultEdge: Edge[] = [];

    const markerType: EdgeMarker[] = [];
    const markerChecker = {};

    for (let i = 0; i < serviceGraph.length; i++) {
        const destinationNode = serviceGraph[i].dest_service;
        const sourceNode = serviceGraph[i].src_service;
        if (!graph[sourceNode]) {
            graph[sourceNode] = [];
        }
        if (!inDegree[sourceNode]) {
            inDegree[sourceNode] = 0;
        }

        for (const destination of destinationNode) {

            const dataNodeDes = serviceInfor[destination].c
            const widthEdge = calculateWidthEdge(requestThreshold, Math.round(parseFloat(dataNodeDes) * 100 / time) / 100)

            const markerSize = 60 / widthEdge;
            const markerId = `marker${markerSize}`;
            const currentMarker: EdgeMarker = {
                id: markerId,
                size: markerSize,
            };

            if (destination && destination !== '' && destination !== sourceNode) {
                const thisEdge: Edge = {
                    id: `e${sourceNode}${destination}`,
                    source: sourceNode,
                    target: destination,
                    markerEnd: markerId,
                    type: 'movable',
                    style: {
                        strokeWidth: widthEdge,
                        stroke: theme === 'dark' ? '#636363' : '#d4d4d4',
                    },
                    className: 'edge',
                    data: {
                        className: 'edge',
                        animationEdge,
                        errorRatio: serviceInfor[sourceNode].percentage,
                    },
                };
                resultEdge.push(thisEdge);
                if (!graph[destination]) {
                    graph[destination] = [];
                }
                if (!inDegree[destination]) {
                    inDegree[destination] = 0;
                }

                graph[sourceNode].push(destination);
                inDegree[destination]++;
            }
            if (!markerChecker[markerId]) {
                markerType.push(currentMarker);
                markerChecker[markerId] = true;
            }
        }


    }

    for (const service of serviceGraph) {
        if (inDegree[service.src_service] === undefined || inDegree[service.src_service] === 0) {
            serviceQueue.push(service.src_service);
            inServiceQueue[service.src_service] = true;
        }
    }

    for (const type of service_type) {
        if (inDegree[type.type_service] === undefined || inDegree[type.type_service] === 0) {
            typeQueue.push(type.type_service);
            inTypeQueue[type.type_service] = true;
        }
    }

    while (serviceQueue.length > 0) {
        const currentLayer: string[] = [];
        const currentLayerSize = serviceQueue.length;

        for (let i = 0; i < currentLayerSize; i++) {
            const service = serviceQueue.shift()!;

            currentLayer.push(service);

            if (graph[service]) {
                for (const dest of graph[service]) {
                    if (!inServiceQueue[dest]) {
                        serviceQueue.push(dest);
                        inServiceQueue[dest] = true;
                    }
                }
            }
        }
        layers.push(currentLayer);
    }
    let PositionX = 250;
    let PositionY = 0;

    for (let i = 0; i < layers.length; i++) {
        const avgN = (layers[i].length - 1) / 2;

        layers[i].forEach((item, index) => {
            const errorValue = Math.round(parseFloat(serviceInfor[item].percentage) * 1000) / 1000;
            const iconValue = typeData[item];
            const thisDataRequest = Math.round(parseFloat(serviceInfor[item].c) * 100 / time) / 100;

            const nodeProperties = calculateNodeSize(requestThreshold, thisDataRequest)
            const translateNode = TRANSLATE_CONSTANT + nodeProperties.radiusNode - (item.includes('-') ? TRANSLATE_DISTANT : 0);
            PositionY = i * DEFAULT_POSITIONY - nodeProperties.radiusNode / 2;
            const thisPositionX = (index - avgN) * DEFAULT_POSITIONX + PositionX - nodeProperties.radiusNode / 2;
            const fontSizeNode = DEFAULT_FONTSIZE + nodeProperties.radiusNode / 10;
            const thisdataNode = {
                id: item,
                type: iconValue,
                data: {
                    label: (
                        <div id={item}>
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: `translate(-50%, -${translateNode}%)`,
                                    fontWeight: '300',
                                    fontFamily: 'Roboto',
                                    fontSize: fontSizeNode,
                                }}
                            >
                                {item}
                            </div>
                            {
                                (() => {
                                    switch (iconValue) {
                                        case 'Database': return <FaDatabase color={DATABASE_COLOR} size={nodeProperties.radiusNode / 2.5} />;
                                        case 'Queue': return <FaLayerGroup color={QUEUE_COLOR} size={nodeProperties.radiusNode / 2.5} />;
                                        case 'Web': return <FaGlobe color={WEB_COLOR} size={nodeProperties.radiusNode / 2.5} />;
                                        case 'Backend': return <HiServer color={BACKEND_COLOR} size={nodeProperties.radiusNode / 2.5} />
                                        case 'Cache': return <PiStack color={CACHE_COLOR} size={nodeProperties.radiusNode / 2.5} />
                                        default: return <PiWebhooksLogoBold color={DEFAULT_COLOR} size={nodeProperties.radiusNode / 2.5} />
                                    }
                                })()
                            }
                        </div>
                    ),
                    toolbarPosition: Position.Right,
                    tooltipPosition: Position.Top,
                    typeService: iconValue,
                    name: item,
                    emoji: errorValue > 50 ? '🟥' : '🟩',
                    linkStatus: false,
                    dataRequest: thisDataRequest,
                    dataLatency: serviceInfor[item].latency ? serviceInfor[item].latency : '--',
                    className: `pie ${theme === 'dark' ? 'dark-theme' : 'light-theme'
                        } animate no-round`,
                    style: {
                        '--p': errorValue,
                        '--c': '#ff3856',
                        '--w': nodeProperties.widthNode,
                        '--b': nodeProperties.thickNode,
                    },
                    radiusNode: nodeProperties.radiusNode,
                    error: errorValue
                },
                className: `circle ${nodeProperties.radiusCircle} ${statusNode[item] === 'inactive' ? 'circleUnavailable' : ''}`,
                position: { x: PositionY, y: thisPositionX },
            };
            resultNode.push(thisdataNode);
        });
    }

    const result = {
        resultNode,
        resultEdge,
        markerType,
        minReq,
        maxReq,
        layers
    }
    return result
}