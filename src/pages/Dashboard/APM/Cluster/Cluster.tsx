/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, {
    addEdge,
    MiniMap,
    Controls,
    Background,
    Node,
    Edge,
    Position,
    applyNodeChanges,
    applyEdgeChanges,
} from 'reactflow';
import 'reactflow/dist/style.css';

import MiniMapNode from '@pigdata/components/Cluster/MiniMapNode';
import PlaceholderNode from '@pigdata/components/Cluster/PlaceholderNode';
import ServiceNode from '@pigdata/components/Cluster/ServiceNode';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { ThemeMode } from '@pigdata/store/themeSlice';
import LegendService from '@pigdata/components/Cluster/LegendService';
import MovableEdge from '@pigdata/components/Edges/MovableEdge';
import CustomMarker from '@pigdata/components/Marker/CustomMarker';
import { signal } from '@preact/signals-react';
import { setSearchClickState } from '@pigdata/store/searchClickModel';
import { ServiceGraph, ServiceInfor, ServiceType, calculateNodeAndEdge } from '../Map/TransformData';

import { BACKEND_COLOR, BOX_SHADOW1_COLOR, BOX_SHADOW2_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, DEFAULT_POSITIONX, DEFAULT_POSITIONY, ERROR_DARKMODE_COLOR, ERROR_LIGHTMODE_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant'
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { convertTimeSec } from '@pigdata/util/ConvertType';
import Loader from '@pigdata/pages/Loading';

const nodeTypes = {
    Database: ServiceNode,
    Queue: ServiceNode,
    Cache: ServiceNode,
    Web: ServiceNode,
    Backend: ServiceNode,
    Other: ServiceNode,
    placeholder: PlaceholderNode,
};

const edgeTypes = {
    movable: MovableEdge,
};

type Props = {
    theme: ThemeMode;
    checkedKey: string[],
    checkedTypeKey: string[]
};

export type EdgeMarker = {
    id: string;
    size: number;
};

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['TypeService'];
const selectLinkService = (state: rootState) => state.serviceLink.serviceLink;
const isSearchClicked = (state: rootState) => state.searchClick.searchClick;
const timeRange = (state: rootState) => state.time.time
const refreshState = (state: rootState) => state.refresh.refreshSwap

const selectData = createSelector([selectTables, isloadingTable, selectLinkService, isSearchClicked, timeRange, refreshState], (tables, loading, serviceLink, searchClick: boolean, time, refresh) => ({
    loadingState: loading,
    rawDataType: tables['TypeService'],
    rawServiceGraph: tables['ServiceGraph'],
    rawServiceInfor: tables['ServiceInfor'],
    serviceLink,
    searchClick,
    time,
    refresh
}));

const nodeColor = (node) => {
    switch (node.type) {
        case 'Database':
            return DATABASE_COLOR;
        case 'Queue':
            return QUEUE_COLOR;
        case 'Web':
            return WEB_COLOR;
        case 'Backend':
            return BACKEND_COLOR;
        case 'Cache':
            return CACHE_COLOR;
        default:
            return DEFAULT_COLOR;
    }
};

const maxRequest = signal(0);
const minRequest = signal(0);

const checkedNode = signal(['']);
export const backToMap = signal(false);
const nodePosition = signal(false);
const nodeLayer = signal<string[][]>([]);
const clusterState = signal<number>(0);
const firstLoadState = signal(false);

const OverviewFlow = ({ theme, checkedKey, checkedTypeKey }: Props) => {
    // const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    // const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const { loadingState, serviceLink, searchClick, time, refresh } = useSelector(selectData);

    const [isLoading, setIsLoading] = React.useState(false);
    const [isLoadingMeta, setIsLoadingMeta] = React.useState(false);
    const [isLoadingType, setIsLoadingType] = React.useState(false);
    const [isLoadingFlow, setIsLoadingFlow] = React.useState(false);
    const [clusterNode, setClusterNode] = React.useState<Node[]>([]);
    const [clusterEdge, setClusterEdge] = React.useState<Edge[]>([]);
    const [originalNode, setOriginalNode] = React.useState<Node[]>([]);
    const [originalEdge, setOriginalEdge] = React.useState<Edge[]>([]);
    const [edgeMarker, setEdgeMarker] = React.useState<EdgeMarker[]>([]);
    const [serviceGraph, setServiceGraph] = React.useState<ServiceGraph[] | null>(null);
    const [serviceInfor, setServiceInfor] = React.useState<ServiceInfor | null>(null);
    const [serviceType, setServiceType] = React.useState<ServiceType[] | null>(null);
    const auth = useAuth();
    const [linkAction, setLinkAction] = React.useState(false)
    const [mouseLeave, setMouseLeave] = React.useState(false)
    useEffect(() => {
        console.log('Trigger useEffect');
    
        setIsLoadingMeta(true);
        setIsLoadingFlow(true);
        setIsLoadingType(true);
    
        const fetchServiceFlow = auth.fetchData({
          path: '/api/v1/collector/apm/service-flow',
          limit: '100',
          time: time,
        });
    
        const fetchServiceType = auth.fetchData({
          path: '/api/v1/collector/apm/service-type',
          limit: '100',
          time: time,
        });
    
        const fetchServiceMetadata = auth.fetchData({
          path: '/api/v1/collector/apm/service-metadata',
          limit: '100',
          time: time,
        });
    
        Promise.all([fetchServiceFlow, fetchServiceType, fetchServiceMetadata])
          .then(([flowData, typeData, metaData]) => {
            console.log('service-flow', flowData);
            setServiceGraph(flowData.result);
            console.log('service-type', typeData);
            setServiceType(typeData.result);
            console.log('service-metadata', metaData);
            setServiceInfor(metaData.result);
          })
          .catch((error) => {
            console.error('Error fetching data:', error);
            // Handle error here
          })
          .finally(() => {
            setIsLoadingFlow(false);
            setIsLoadingType(false);
            setIsLoadingMeta(false);
          });
      }, [time, refresh]);

    React.useEffect(() => {
        if (!isLoadingFlow && !isLoadingMeta && !isLoadingType) {
            setIsLoading(false)
        } else setIsLoading(true)
    }, [isLoadingFlow, isLoadingMeta, isLoadingType])


    const dispatch = useDispatch();

    const onConnect = useCallback(
        (params) => setClusterEdge((eds) => addEdge(params, eds)),
        [setClusterEdge]
    );
    const [animationEdge, setAnimationEdge] = React.useState(false);

    React.useEffect(() => {
        setLinkAction(true)
        if (serviceLink !== '' && serviceLink) {
            const statusNode = { [serviceLink]: true };
            const thisClusterEdge: Edge[] = [];
            const thisClusterNode: Node[] = [];
            for (let i = 0; i < originalEdge.length; i++) {
                const currentEdge = originalEdge[i];
                const sourceNode = originalEdge[i].source;
                const destinationNode = originalEdge[i].target;
                if (sourceNode === serviceLink) {
                    statusNode[destinationNode] = true;
                    thisClusterEdge.push(currentEdge)
                }
                if (destinationNode === serviceLink) {
                    statusNode[sourceNode] = true;
                    thisClusterEdge.push(currentEdge)
                }
            }

            for (let i = 0; i < originalNode.length; i++) {
                const currentNode = originalNode[i];
                const nodeName = originalNode[i].id;
                if (statusNode[nodeName]) {
                    thisClusterNode.push(currentNode);
                }
            }

            setClusterEdge(thisClusterEdge);
            setClusterNode(thisClusterNode);
            backToMap.value = true;
        } else {
            console.log('inhere')
            setClusterNode(originalNode);
            setClusterEdge(originalEdge);
        }
        setLinkAction(false)
    }, [serviceLink])

    React.useEffect(() => {
        if (loadingState && !firstLoadState.value) {
            setIsLoading(true);
        }
    }, [loadingState]);

    React.useEffect(() => {
        if (searchClick) {
            setIsLoading(true)
        }
    }, [searchClick])

    React.useEffect(() => {
        clusterState.value++;
        if (serviceGraph && serviceInfor && serviceType && clusterState.value >= 1) {
            clusterState.value = 0;

            const resultData = calculateNodeAndEdge(serviceGraph, theme, animationEdge, serviceInfor, serviceType, convertTimeSec(time))

            setClusterNode(resultData.resultNode);
            setOriginalNode(resultData.resultNode);
            setClusterEdge(resultData.resultEdge);
            setOriginalEdge(resultData.resultEdge);
            setEdgeMarker(resultData.markerType);
            setIsLoading(false);
            dispatch(setSearchClickState(false));
            firstLoadState.value = true;
            minRequest.value = resultData.minReq;
            maxRequest.value = resultData.maxReq;
            nodeLayer.value = resultData.layers
        }
        setTimeout(() => { setIsLoading(false) }, 10000)
    }, [serviceGraph, serviceInfor, serviceType])


    React.useEffect(() => {
        let PositionX = 250;
        let PositionY = 0;
        let currentIndex = 0;
        const changedNode: Node[] = []
        if (nodePosition.value && originalNode.length > 0) {
            for (let i = 0; i < nodeLayer.value.length; i++) {
                const thisLayer = nodeLayer.value;
                thisLayer[i].forEach((item, index) => {
                    const radiusNode = originalNode[currentIndex].data.radiusNode
                    const thisPositionX = - index * DEFAULT_POSITIONX + PositionX - radiusNode / 2;
                    PositionY = i * DEFAULT_POSITIONY - radiusNode / 2;
                    const thisNode = originalNode[currentIndex]
                    thisNode.position = { x: PositionY, y: thisPositionX }
                    changedNode.push(thisNode)
                    currentIndex++
                })
            }
            setClusterNode(changedNode);
            setOriginalNode(changedNode);
        } else if (!nodePosition.value && originalNode.length > 0) {
            for (let i = 0; i < nodeLayer.value.length; i++) {
                const thisLayer = nodeLayer.value;
                const avgN = (thisLayer[i].length - 1) / 2;

                thisLayer[i].forEach((item, index) => {
                    const radiusNode = originalNode[currentIndex].data.radiusNode
                    const thisPositionX = (index - avgN) * DEFAULT_POSITIONX + PositionX - radiusNode / 2;
                    PositionY = i * DEFAULT_POSITIONY - radiusNode / 2;
                    const thisNode = originalNode[currentIndex]
                    thisNode.position = { x: PositionY, y: thisPositionX }
                    changedNode.push(thisNode)
                    currentIndex++

                })
            }
            setClusterNode(changedNode);
            setOriginalNode(changedNode);
        }
    }, [nodePosition.value])

    React.useEffect(() => {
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

    React.useEffect(() => {
        if (clusterEdge.length > 0) {
            const updatedEdges = clusterEdge.map((item) => {
                return {
                    ...item,
                    style: {
                        ...item.style,
                        stroke: theme === 'dark' ? '#636363' : '#d4d4d4',
                    },
                };
            });
            const updatedOriginEdges = originalEdge.map((item) => {
                return {
                    ...item,
                    style: {
                        ...item.style,
                        stroke: theme === 'dark' ? '#636363' : '#d4d4d4',
                    },
                };
            });
            setClusterEdge(updatedEdges);
            setOriginalEdge(updatedOriginEdges);
        }

        if (clusterNode.length > 0) {
            const updatedNodes = clusterNode.map((item) => {
                return {
                    ...item,
                    data: {
                        ...item.data,
                        className: `pie ${theme === 'dark' ? 'dark-theme' : 'light-theme'
                            } animate no-round`,
                        style: {
                            ...item.data.style,
                            '--c': theme === 'dark' ? ERROR_DARKMODE_COLOR : ERROR_LIGHTMODE_COLOR,
                        },
                    },
                };
            });
            const updatedOriginNodes = originalNode.map((item) => {
                return {
                    ...item,
                    data: {
                        ...item.data,
                        className: `pie ${theme === 'dark' ? 'dark-theme' : 'light-theme'
                            } animate no-round`,
                        style: {
                            ...item.data.style,
                            '--c': theme === 'dark' ? ERROR_DARKMODE_COLOR : ERROR_LIGHTMODE_COLOR,
                        },
                    },
                };
            });
            setClusterNode(updatedNodes);
            setOriginalNode(updatedOriginNodes);
        }
    }, [theme]);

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
                    className: `${item.className}  circleHover`,
                };
            }
            const classNames = item.className.split(' ');
            // Remove 'flowHover' from the classNames array
            const updatedClassNames = classNames.filter((className) => className !== 'normalNode');

            const updatedClassName = updatedClassNames.join(' ');
            return { ...item, className: `${updatedClassName} selectNode` };
        });
        setClusterNode(updatedNodes);
        const updatedEdges = clusterEdge.map((item) => {
            if (!keepEdge.includes(item.id)) {
                return {
                    ...item,
                    className: `${item.className}  circleHover`,
                    data: { ...item.data, className: `${item.data.className} circleHover` },
                };
            }
            return { ...item, animated: true };
        });
        setClusterEdge(updatedEdges);
    };
    const handleMouseLeave = (event) => {

        setMouseLeave(!mouseLeave)
    };

    React.useEffect(() => {
        if (!linkAction) {
            const updatedNodes = clusterNode.map((item) => {
                const classNames = item.className.split(' ');
                // Remove 'flowHover' from the classNames array
                const updatedClassNames = classNames.filter(
                    (className) => className !== 'circleHover' && className !== 'selectNode'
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
                const updatedClassNames = classNames.filter((className) => className !== 'circleHover');
                const updatedClassName = updatedClassNames.join(' ');

                const dataClass = item.data.className.split(' ');
                const updatedDataClasses = dataClass.filter((className) => className !== 'circleHover');
                const updatedDataClass = updatedDataClasses.join(' ');

                return {
                    ...item,
                    animated: false,
                    className: `${updatedClassName}`,
                    data: { ...item.data, className: updatedDataClass },
                };
            });
            setClusterEdge(updatedEdges);
        }
    }, [linkAction, mouseLeave])

    const onNodesChange = useCallback(
        (changes) => setClusterNode((nds) => applyNodeChanges(changes, nds)),
        [setClusterNode]
    );
    const onEdgesChange = useCallback(
        (changes) => setClusterEdge((eds) => applyEdgeChanges(changes, eds)),
        [setClusterEdge]
    );
    const proOptions = { hideAttribution: true };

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
                initializeNodeStatusIfUndefined(sourceNode);
                initializeNodeStatusIfUndefined(destinationNode);
            } else {
                thisClusterEdge.push(currentEdge);

                if (!checkedNode.value.includes(sourceNode)) {
                    updateNodeStatusAndConnectedCount(sourceNode);
                } else if (!checkedNode.value.includes(destinationNode)) {
                    updateNodeStatusAndConnectedCount(destinationNode);
                }
            }

            function initializeNodeStatusIfUndefined(node) {
                if (statusNode[node] === undefined) {
                    statusNode[node] = 'hidden';
                }
            }

            function updateNodeStatusAndConnectedCount(node) {
                statusNode[node] = 'showEmpty';
                connectedNode[node] = (connectedNode[node] || 0) + 1;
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
                        toolbarPosition: Position.Right,
                        tooltipPosition: Position.Top,
                        nodeConnect: connectedNode[nodeName],
                    },
                    className: `circle normalNode placeholderNode mediumCircle`,
                    position: currentNode.position,
                };
                thisClusterNode.push(thisdataNode);
            }
        }
        setClusterEdge(thisClusterEdge);
        setClusterNode(thisClusterNode);
    }, [checkedNode.value])


    return (
        <div style={{ display: 'flex', width: '100%', gap: '1%', height: '100%' }}>
            <div style={{ width: '100%', height: '100%' }}>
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
                            <LegendService theme={theme} toggleSetter={setAnimationEdge} maxValue={maxRequest} minValue={minRequest} tooglePosition={nodePosition} backToMap={backToMap} />
                            {edgeMarker.map((item) => {
                                return (
                                    <CustomMarker
                                        id={item.id}
                                        size={item.size}
                                        key={item.id}
                                        color={theme === 'dark' ? '#636363' : '#d4d4d4'}
                                    />
                                );
                            })}
                            <ReactFlow
                                nodes={clusterNode}
                                edges={clusterEdge}
                                onNodesChange={onNodesChange}
                                onEdgesChange={onEdgesChange}
                                onConnect={onConnect}
                                fitView
                                onNodeMouseEnter={handleMouseEnter}
                                onNodeMouseLeave={handleMouseLeave}
                                // onMouseOut={handleMouseLeave}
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
                                <Controls style={{ backgroundColor: theme === 'dark' ? '#111111' : '#eeeeee' }} />
                                <Background color="#aaa" gap={16} />
                            </ReactFlow>
                        </>
                    ) : (
                        <Loader />
                    )}
                </div>
            </div>
        </div>
    );
};

export default OverviewFlow;
