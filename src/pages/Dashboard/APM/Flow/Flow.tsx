import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
    addEdge,
    MiniMap,
    Controls,
    Background,
    Edge,
    MarkerType,
    Position,
    applyEdgeChanges,
    applyNodeChanges,
    Node,
} from 'reactflow';

import 'reactflow/dist/style.css';

import MiniMapNode from '@pigdata/components/Cluster/MiniMapNode';
import CacheNode from '@pigdata/components/Cluster/CacheNode';
import StoreFrontendNode from '@pigdata/components/Cluster/ServiceNode';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import type { DataNode, TreeProps } from 'antd/es/tree';
import { ThemeMode } from '@pigdata/store/themeSlice';
import MovableEdge from '@pigdata/components/Edges/MovableEdge';
import { FaGlobe, FaDatabase, FaLayerGroup } from 'react-icons/fa';
import { PiStack, PiWebhooksLogoBold } from 'react-icons/pi';
import { HiServer } from 'react-icons/hi';
import { PiPlaceholderBold } from "react-icons/pi";
import { Spin } from "antd";


import PlaceholderFlowNode from '@pigdata/components/Cluster/PlaceholderFlowNode';
import { effect, signal } from '@preact/signals-react';
import { BACKEND_COLOR, BOX_SHADOW1_COLOR, BOX_SHADOW2_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, PLACEHOLDER_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';


type Props = {
    theme: ThemeMode;
    checkedKey: string[],
    checkedTypeKey: string[]
};

const themeState = (state: rootState) => state.theme.theme;

const nodeTypes = {
    store: StoreFrontendNode,
    cache: CacheNode,
    placeholder: PlaceholderFlowNode
};

const edgeTypes = {
    movable: MovableEdge,
};

type EdgeMarker = {
    id: string;
    size: number;
};

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['ServiceGraphReq'];

const selectData = createSelector(
    [selectTables, isloadingTable, themeState],
    (tables, loading, theme) => ({
        rawData: tables['ServiceGraphReq'],
        loadingState: loading,
        rawDataType: tables['TypeService'],
    })
);

const nodeColor = (node) => {
    switch (node.type) {
        case 'cache':
            return '#9454fc';
    }
};

const checkedNode = signal(['']);

const onInit = (reactFlowInstance) => console.log('flow loaded:', reactFlowInstance);

const OverviewFlow = ({ theme, checkedKey, checkedTypeKey }: Props) => {
    const { rawData, loadingState, rawDataType } = useSelector(selectData);
    const [isLoading, setIsLoading] = useState(false);
    const [clusterNode, setClusterNode] = useState<Node[]>([]);
    const [clusterEdge, setClusterEdge] = useState<Edge[]>([]);
    const [originalNode, setOriginalNode] = useState<Node[]>([]);
    const [originalEdge, setOriginalEdge] = useState<Edge[]>([]);
    const [animationEdge, setAnimationEdge] = useState(false);

    const [resize, setResize] = useState<number>(0.5);

    const onConnect = useCallback(
        (params) => setClusterEdge((eds) => addEdge(params, eds)),
        [setClusterEdge]
    );

    const backgroundColor = theme === 'dark' ? '#000000' : '#eeeeee';
    const color = theme === 'dark' ? '#eeeeee' : '#000000';

    useEffect(() => {
        if (loadingState) {
            setIsLoading(true);
        }
    }, [loadingState]);

    useEffect(() => {
        if (
            rawData &&
            rawData.columns.length > 0 &&
            rawDataType &&
            rawDataType.columns.length > 0
        ) {
            const graph: Record<string, string[]> = {};
            const inDegree: Record<string, number> = {};
            const layers: string[][] = [];
            const queue: string[] = [];
            const srcSrv = rawData.columns[0];
            const desSrv = rawData.columns[1];
            const dataRequest = rawData.columns[2];
            const latencyRaw = rawData.columns[3];
            const rawTypeData = rawDataType.columns[1];
            const typeData = {};

            for (let i = 0; i < rawTypeData.length; i++) {
                typeData[rawDataType.columns[0][i]] = rawTypeData[i];
            }

            const alreadyInQueue = {};
            const resultNode = [];
            const resultEdge = [];
            const errorRate = {};
            const dataReq = {};
            const latencyData = {};
            const markerType: EdgeMarker[] = [];
            const markerChecker = {};

            for (let i = 0; i < desSrv.length; i++) {
                const destinationNode = desSrv[i];
                const sourceNode = srcSrv[i];
                const dataNode = parseFloat(dataRequest[i]);
                const latencyNode = parseFloat(latencyRaw[i]);
                if (!graph[sourceNode]) {
                    graph[sourceNode] = [];
                }
                if (!inDegree[sourceNode]) {
                    inDegree[sourceNode] = 0;
                }

                dataReq[sourceNode] = dataNode;
                latencyData[sourceNode] = latencyNode;
                const randomValue = Math.floor(Math.random() * 101);
                errorRate[sourceNode] = randomValue;

                if (Array.isArray(destinationNode)) {
                    for (const destination of destinationNode) {
                        let widthEdge = 2;
                        if (dataNode < 0.2) {
                            widthEdge = 2;
                        } else if (dataNode < 0.3) {
                            widthEdge = 4;
                        } else if (dataNode < 0.4) {
                            widthEdge = 6;
                        } else {
                            widthEdge = 8;
                        }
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
                                markerEnd: {
                                    type: MarkerType.ArrowClosed,
                                },
                                type: 'default',
                                style: {
                                    strokeWidth: 5,
                                    stroke: theme === 'dark' ? '#636363' : '#d4d4d4',
                                },
                                className: 'edge',
                                data: {
                                    className: 'edge',
                                    animationEdge,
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
                } else {
                    let widthEdge = 2;
                    if (dataNode < 0.2) {
                        widthEdge = 2;
                    } else if (dataNode < 0.3) {
                        widthEdge = 6;
                    } else if (dataNode < 0.4) {
                        widthEdge = 10;
                    } else {
                        widthEdge = 14;
                    }
                    const markerSize = 60 / widthEdge;
                    const markerId = `marker${markerSize}`;
                    const currentMarker: EdgeMarker = {
                        id: markerId,
                        size: markerSize,
                    };

                    if (!markerChecker[markerId]) {
                        markerType.push(currentMarker);
                        markerChecker[markerId] = true;
                    }
                    if (destinationNode) {
                        const destinationNodes = destinationNode.split(' ');
                        for (const destination of destinationNodes) {
                            if (destination !== sourceNode) {
                                const thisEdge: Edge = {
                                    id: `e${sourceNode}${destination}`,
                                    source: sourceNode,
                                    target: destination,
                                    markerEnd: {
                                        type: MarkerType.ArrowClosed,
                                        width: 8,
                                        height: 8
                                    },
                                    type: 'default',
                                    style: {
                                        strokeWidth: 5,
                                        stroke: theme === 'dark' ? '#636363' : '#d4d4d4',
                                    },
                                    className: 'edge',
                                    data: {
                                        className: 'edge',
                                        animationEdge,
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
                        }
                    }
                }
            }

            for (const service of srcSrv) {
                if (inDegree[service] === undefined || inDegree[service] === 0) {
                    queue.push(service);
                    alreadyInQueue[service] = true;
                }
            }

            while (queue.length > 0) {
                const currentLayer: string[] = [];
                const currentLayerSize = queue.length;

                for (let i = 0; i < currentLayerSize; i++) {
                    const service = queue.shift()!;
                    currentLayer.push(service);

                    if (graph[service]) {
                        for (const dest of graph[service]) {
                            if (!alreadyInQueue[dest]) {
                                queue.push(dest);
                                alreadyInQueue[dest] = true;
                            }
                        }
                    }
                }
                layers.push(currentLayer);
            }
            let PositionX = 350;
            let PositionY = 0;
            let tree: DataNode[] = [];
            let defaultSelect: string[] = [];

            for (let i = 0; i < layers.length; i++) {
                const avgN = (layers[i].length - 1) / 2;

                layers[i].forEach((item, index) => {
                    const errorValue = errorRate[item];
                    const iconValue = typeData[item];
                    const thisTreeData: DataNode = {
                        title: item,
                        key: item,
                    };
                    const thisDataRequest = dataReq[item];

                    let widthNode = '100px';
                    let heightNode = '100px';

                    const thisPositionY = (index - avgN) * 350 + PositionY;
                    PositionX = i * 210;

                    const thisdataNode = {
                        id: item,
                        type: 'cache',
                        data: {
                            label: (
                                <div id={item}>
                                    {
                                        (() => {
                                            switch (iconValue) {
                                                case 'Database': return <FaDatabase color={DATABASE_COLOR} size={40} />;
                                                case 'Queue': return <FaLayerGroup color={QUEUE_COLOR} size={40} />;
                                                case 'Web': return <FaGlobe color={WEB_COLOR} size={40} />;
                                                case 'Backend': return <HiServer color={BACKEND_COLOR} size={40} />
                                                case 'Cache': return <PiStack color={CACHE_COLOR} size={40} />
                                                default: return <PiWebhooksLogoBold color={DEFAULT_COLOR} size={40} />
                                            }
                                        })()
                                    }
                                </div>
                            ),
                            typeService: iconValue,
                            toolbarPosition: Position.Right,
                            tooltipPosition: Position.Top,
                            name: item,
                            placeholder: false,
                            emoji: errorValue > 50 ? '🟥' : '🟩',
                            dataRequest: thisDataRequest.toFixed(3),
                            dataLatency: latencyData[item] ? latencyData[item] : '--',
                            className: `squareSmall`,
                            resizeFn: setResize,
                            style: {
                                '--bg-color': '',
                                '--text-color': '',
                            }
                        },
                        className: `squareSmall`,
                        position: { x: thisPositionY, y: PositionX },
                    };
                    resultNode.push(thisdataNode);
                    tree.push(thisTreeData);
                    defaultSelect.push(item);
                });
            }
            const parentTree: DataNode[] = [
                {
                    title: 'Service Filter',
                    key: 'Service Filter',
                    checkable: false,
                    children: tree,
                },
            ];
            setClusterNode(resultNode);
            setOriginalNode(resultNode);
            setClusterEdge(resultEdge);
            setOriginalEdge(resultEdge);
            setIsLoading(false);
        } else {
            setIsLoading(false);
        }
    }, [rawData, rawDataType]);

    React.useEffect(() => {
        if (clusterNode.length > 0) {
            const classSquare = resize < 0.75 ? 'squareSmall' : (resize < 1.5 ? 'squareBig' : 'squareLarge')
            const updatedNodes = clusterNode.map((item) => {
                if (!item.data.placeholder) {
                    const iconValue = item.data.typeService;
                    return {
                        ...item,
                        data: {
                            ...item.data,
                            className: classSquare,
                            label: (
                                <div id={item.id}>
                                    {
                                        (() => {
                                            switch (iconValue) {
                                                case 'Database': return <FaDatabase color={DATABASE_COLOR} size={40} />;
                                                case 'Queue': return <FaLayerGroup color={QUEUE_COLOR} size={40} />;
                                                case 'Web': return <FaGlobe color={WEB_COLOR} size={40} />;
                                                case 'Backend': return <HiServer color={BACKEND_COLOR} size={40} />
                                                case 'Cache': return <PiStack color={CACHE_COLOR} size={40} />
                                                default: return <PiWebhooksLogoBold color={DEFAULT_COLOR} size={40} />
                                            }
                                        })()
                                    }
                                </div>
                            ),
                        },
                        className: classSquare
                    };
                } else {
                    return item
                }
            });

            const updatedOriginNodes = originalNode.map((item) => {
                if (!item.data.placeholder) {
                    const iconValue = item.data.typeService;
                    return {
                        ...item,
                        data: {
                            ...item.data,
                            className: classSquare,
                            label: (
                                <div id={item.id}>
                                    {
                                        (() => {
                                            switch (iconValue) {
                                                case 'Database': return <FaDatabase color={DATABASE_COLOR} size={40} />;
                                                case 'Queue': return <FaLayerGroup color={QUEUE_COLOR} size={40} />;
                                                case 'Web': return <FaGlobe color={WEB_COLOR} size={40} />;
                                                case 'Backend': return <HiServer color={BACKEND_COLOR} size={40} />
                                                case 'Cache': return <PiStack color={CACHE_COLOR} size={40} />
                                                default: return <PiWebhooksLogoBold color={DEFAULT_COLOR} size={40} />
                                            }
                                        })()
                                    }
                                </div>
                            ),
                        },
                        className: classSquare
                    };
                } else {
                    return item
                }

            });
            setClusterNode(updatedNodes);
            setOriginalNode(updatedOriginNodes);
        }
    }, [resize])



    useEffect(() => {
        if (clusterEdge.length > 0) {

            const updatedEdges = clusterEdge.map((item) => {
                return {
                    ...item,
                    data: {
                        ...item.data,
                        animationEdge: animationEdge,
                    },
                };
            });
            const updatedOriginEdges = originalEdge.map((item) => {
                return {
                    ...item,
                    data: {
                        ...item.data,
                        animationEdge: animationEdge,
                    },
                };
            });
            setClusterEdge(updatedEdges);
            setOriginalEdge(updatedOriginEdges);
        }
    }, [animationEdge]);

    const handleMouseEnter = (event) => {
        const thisNodeName = event.target.id
            ? event.target.id
            : event.target.firstChild
                ? event.target.firstChild.id
                    ? event.target.firstChild.id
                    : event.target.firstChild.data
                : event.target.dataset.nodeid;
        const keepNode = [thisNodeName];
        const keepEdge = [];
        clusterEdge.forEach((item, index) => {
            if (item.source === thisNodeName) {
                keepNode.push(item.target);
                keepEdge.push(item.id);
            }
            if (item.target === thisNodeName) {
                keepNode.push(item.source);
                keepEdge.push(item.id);
            }
        });

        const updatedNodes = clusterNode.map((item) => {
            if (!keepNode.includes(item.id)) {
                return {
                    ...item,
                    className: `${item.className} flowHover`,
                };
            }
            const classNames = item.className.split(' ');
            // Remove 'flowHover' from the classNames array
            const updatedClassNames = classNames.filter((className) => className !== 'normalNode');

            const updatedClassName = updatedClassNames.join(' ');
            return { ...item, className: `${updatedClassName} selectNodeFlow` };
        });
        setClusterNode(updatedNodes);
        const updatedEdges = clusterEdge.map((item) => {
            if (!keepEdge.includes(item.id)) {
                return {
                    ...item,
                    className: `${item.className}  flowHover`,
                    data: { ...item.data, className: `${item.data.className} flowHover` },
                };
            }
            return { ...item, animated: true };
        });
        setClusterEdge(updatedEdges);
    };
    const handleMouseLeave = (event) => {
        const updatedNodes = clusterNode.map((item) => {
            const classNames = item.className.split(' ');
            // Remove 'flowHover' from the classNames array
            const updatedClassNames = classNames.filter(
                (className) => className !== 'flowHover' && className !== 'selectNodeFlow'
            );
            // Join the updated classNames array back into a string
            const updatedClassName = updatedClassNames.join(' ');
            // Return a new object with the updated className
            return { ...item, className: `${updatedClassName} normalNode` };
        });
        setClusterNode(updatedNodes);
        const updatedEdges = clusterEdge.map((item) => {
            const classNames = item.className.split(' ');
            // Remove 'flowHover' from the classNames array
            const updatedClassNames = classNames.filter((className) => className !== 'flowHover');
            const updatedClassName = updatedClassNames.join(' ');

            const dataClass = item.data.className.split(' ');
            const updatedDataClasses = dataClass.filter((className) => className !== 'flowHover');
            const updatedDataClass = updatedDataClasses.join(' ');

            return {
                ...item,
                animated: false,
                className: `${updatedClassName}`,
                data: { ...item.data, className: updatedDataClass },
            };
        });
        setClusterEdge(updatedEdges);
    };
    const onNodesChange = useCallback(
        (changes) => setClusterNode((nds) => applyNodeChanges(changes, nds)),
        [setClusterNode]
    );
    const onEdgesChange = useCallback(
        (changes) => setClusterEdge((eds) => applyEdgeChanges(changes, eds)),
        [setClusterEdge]
    );

    React.useEffect(() => {
        const nodeChecked: string[] = []
        for (let i = 0; i < originalNode.length; i++) {
            if (checkedTypeKey.includes(originalNode[i].data.typeService)) {
                nodeChecked.push(originalNode[i].id)
            }
        }
        const intersectArray: string[] = nodeChecked.filter((value) => checkedKey.includes(value));

        checkedNode.value = intersectArray
    }, [checkedKey, checkedTypeKey, originalNode])

    React.useEffect(() => {
        const statusNode = {};
        const connectedNode = {};
        const thisClusterEdge: Edge[] = [];
        const thisClusterNode: Node[] = [];
        for (let i = 0; i < originalEdge.length; i++) {
            const currentEdge = originalEdge[i];
            const sourceNode = originalEdge[i].source;
            const destinationNode = originalEdge[i].target;
            if (!checkedNode.value.includes(sourceNode) && !checkedNode.value.includes(destinationNode)) {
                if (statusNode[sourceNode] === undefined) {
                    statusNode[sourceNode] = 'hidden';
                }
                if (statusNode[destinationNode] === undefined) {
                    statusNode[destinationNode] = 'hidden';
                }
            } else {
                thisClusterEdge.push(currentEdge);
                if (!checkedNode.value.includes(sourceNode)) {
                    statusNode[sourceNode] = 'showEmpty';
                    if (!connectedNode[sourceNode]) {
                        connectedNode[sourceNode] = 1;
                    } else {
                        connectedNode[sourceNode]++;
                    }
                } else if (!checkedNode.value.includes(destinationNode)) {
                    statusNode[destinationNode] = 'showEmpty';
                    if (!connectedNode[destinationNode]) {
                        connectedNode[destinationNode] = 1;
                    } else {
                        connectedNode[destinationNode]++;
                    }
                }
            }
        }

        for (let i = 0; i < originalNode.length; i++) {
            const currentNode = originalNode[i];
            const nodeName = originalNode[i].id;
            if (statusNode[nodeName] === undefined) {
                thisClusterNode.push(currentNode);
            } else if (statusNode[nodeName] === 'showEmpty') {
                const thisdataNode = {
                    id: nodeName,
                    type: 'placeholder',
                    data: {
                        label: (
                            <div id={nodeName}>
                                <PiPlaceholderBold color={PLACEHOLDER_COLOR} size={40} />
                            </div>
                        ),
                        name: nodeName,
                        placeholder: true,
                        toolbarPosition: Position.Right,
                        tooltipPosition: Position.Top,
                        nodeConnect: connectedNode[nodeName],
                        className: `squareSmall`
                    },
                    className: `squareSmall`,
                    position: currentNode.position,
                };
                thisClusterNode.push(thisdataNode);
            }
        }
        setClusterEdge(thisClusterEdge);
        setClusterNode(thisClusterNode);
    }, [checkedNode.value])

    const proOptions = { hideAttribution: true };

    return (
        <div style={{ display: 'flex', width: '100%', height: '75vh', gap: '1%' }}>
            <div style={{ width: '100%', }}>
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        borderWidth: '1px',
                        borderRadius: '3px',
                        padding: '10px',
                        margin: '10px',
                        boxShadow:
                            theme === 'light'
                                ? `0 0 5px ${BOX_SHADOW1_COLOR}`
                                : `0 0 5px ${BOX_SHADOW2_COLOR}`,
                    }}
                >
                    {!isLoading ? (
                        <>
                            <ReactFlow
                                nodes={clusterNode}
                                edges={clusterEdge}
                                onNodesChange={onNodesChange}
                                onEdgesChange={onEdgesChange}
                                onConnect={onConnect}
                                onInit={onInit}
                                fitView
                                onNodeMouseEnter={handleMouseEnter}
                                onNodeMouseLeave={handleMouseLeave}
                                attributionPosition="top-right"
                                nodeTypes={nodeTypes}
                                edgeTypes={edgeTypes}
                                proOptions={proOptions}
                            >
                                <MiniMap
                                    nodeComponent={MiniMapNode}
                                    nodeColor={nodeColor}
                                    maskColor={theme === 'dark' ? '#333333' : '#d4d4d4'}
                                    zoomable
                                    pannable
                                    style={{ backgroundColor: theme === 'dark' ? '#111111' : '#eeeeee' }}
                                />
                                <Controls />
                                <Background color="#aaa" gap={16} />
                            </ReactFlow>
                        </>
                    ) : (
                        <Spin />
                    )}
                </div>
            </div>
        </div>
    );
};

export default OverviewFlow;
