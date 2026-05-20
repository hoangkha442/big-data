import React, { useEffect } from 'react'
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { ConfigProvider, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import './styles.module.css'
import { convertDuration, convertTime } from './function';
import { IListing } from '@pigdata/util/ConvertType';
import { FaGlobe, FaDatabase, FaLayerGroup } from 'react-icons/fa';
import { PiStack, PiWebhooksLogoBold } from 'react-icons/pi';
import { HiServer } from 'react-icons/hi';
import { Box, Typography } from '@mui/material';
import ReactDOM from 'react-dom/client';
import Split from 'react-split'
import SpanDetails from './SpanDetails';
import WaveLoading from '@pigdata/components/LoaderEffect/WaveLoading';
import { setSpanState } from '@pigdata/store/spanModel';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { ServiceType } from '../Map/TransformData';
import { DistributedTrace } from '@pigdata/components/Chart/function/TraceConvert';

type Props = {
    dataSpan: DistributedTrace[]
    dataType: ServiceType[];
}

type DataType = {
    key: string;
    name: string;
    span: number | string;
    duration: string;
    start_time: string;
    service_name: string;
    type?: {
        type_service: string;
        service_name: string;
    }
    childCount?: number
    children?: DataType[]
}

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['TraceChart']
const themeState = (state: rootState) => state.theme.theme
const spanState = (state: rootState) => state.span
const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector(
    [selectTables, isloadingTable, themeState, spanState, languageState],
    (tables, loading, theme, span, language) => ({
        rawData: tables['TraceChart'],
        loadingState: loading,
        theme: theme,
        rawDataType: tables['TypeService'],
        span,
        language
    })
);

const calculateChildCount = (node: DataType): number => {
    if (!node.children || node.children.length === 0) {
        return 0;
    }

    let childCount = node.children.length;

    for (const child of node.children) {
        const childChildCount = calculateChildCount(child);
        childCount += childChildCount;
        child.span = childChildCount + 1
    }

    // const currentChildInfo: any = { key: node.key, childCount };
    // childInfoArray.push(currentChildInfo);
    // console.log(node.key, childCount);



    return childCount;
};

function findAncestors(data: DataType, targetName: string, ancestors: { parrent?: string[], currentData?: DataType } = { parrent: [], currentData: null }): { parrent?: string[], currentData?: DataType } | null {
    // Check if the current node has the target name
    if (data.key === targetName) {
        ancestors.parrent.push(data.key)
        ancestors.currentData = data
        return ancestors;
    }

    // If the current node has children, recursively search in each child
    if (data.children) {
        for (const child of data.children) {
            ancestors.parrent.push(data.key)
            const foundInChild = findAncestors(child, targetName, ancestors);
            if (foundInChild) {
                return foundInChild;
            }
        }
    }

    // If the target name is not found in the current node or its children
    return null;
}

function findAncestorsInArray(dataArray: DataType[], targetName: string, ancestors: { parrent?: string[], currentData?: DataType } = { parrent: [], currentData: null }): { parrent?: string[], currentData?: DataType } | null {
    for (const data of dataArray) {
        ancestors.parrent.push(data.key)

        if (data.key === targetName) {
            ancestors.currentData = data
            return ancestors;
        }

        const ancestorsInData = findAncestors(data, targetName, ancestors);
        if (ancestorsInData) {
            return ancestorsInData;
        }
    }
    return null;
}

const convertData = (rawDataType: ServiceType[], dataSpan: DistributedTrace[]) => {
    const idToNodeMap: { [id: string]: DataType } = {};
    const record: IListing = {};

    rawDataType.forEach((item) => {
        record[item.service_name] = item.type_service ? item.type_service : 'null';
    });

    for (let item of dataSpan) {
        let ID = item.span_id;
        let name = item.name;
        let span = parseInt(item.span);
        let startTime = item.start_time;
        let duration = convertDuration(item.duration);
        let serviceName = item.serviceName;
        let typeService = record[item.serviceName];

        const node: DataType = {
            key: ID,
            span: span,
            name: name,
            start_time: startTime,
            duration: duration,
            service_name: serviceName,
            type: typeService,
            childCount: 0,
        };
        idToNodeMap[ID] = node;
    }

    for (let item of dataSpan) {
        if (item.parent_span_id !== null && item.parent_span_id !== '') {
            if (!idToNodeMap[item.parent_span_id]) {
                idToNodeMap[item.parent_span_id] = {
                    key: item.parent_span_id,
                    span: 'undefined',
                    name: 'undefined',
                    start_time: 'undefined',
                    duration: 'undefined',
                    service_name: 'undefined',
                    type: idToNodeMap[item.span_id].type,
                    childCount: 0,
                };
            }
            if (!idToNodeMap[item.parent_span_id].children) {
                idToNodeMap[item.parent_span_id].children = [];
            }
            idToNodeMap[item.parent_span_id].children.push(idToNodeMap[item.span_id]);
        }
    }

    let rootNodes: DataType[] = [];
    const parentIds = new Set(dataSpan.map(item => item.parent_span_id));
    const spanIds = new Set(dataSpan.map(item => item.span_id));

    for (let item of dataSpan) {
        if (!item.parent_span_id || !spanIds.has(item.parent_span_id)) {
            rootNodes.push(idToNodeMap[item.span_id]);
        }
    }

    rootNodes.forEach(rootNode => {
        rootNode.childCount = calculateChildCount(rootNode);
    });

    return rootNodes;
};


const GutterComponent = ({ theme }) => {
    // Define styles based on the theme prop
    const spanStyleDark = {
        '--text-color': '#3b3b3b'
    } as React.CSSProperties
    const spanStyleLight = {
        '--text-color': '#d8d8d8'
    } as React.CSSProperties

    // Return a div with the appropriate style and className
    return (
        <div
            className='gutter gutter-vertical'
            style={theme === 'dark' ? spanStyleDark : spanStyleLight}
        >
        </div>
    );
};

const SpanList = (props: Props) => {

    const { theme, span, language } = useSelector(selectData);

    const [isLoading, setIsLoading] = React.useState(false)
    const [flameData, setFlameData] = React.useState<DataType[]>([])
    const [spanId, setSpanId] = React.useState<string[]>([])
    const [selectedRowKeys, setSelectedRowKeys] = React.useState([]);
    const divRef = React.useRef<HTMLDivElement>(null);
    const [heightSpan, setHeightSpan] = React.useState(0);

    const dispatch = useDispatch();
    const handleSelectRow = (record) => {
        const newSelectedRowKeys = [];
        const index = newSelectedRowKeys.indexOf(record.key);
        if (index >= 0) {
            newSelectedRowKeys.splice(index, 1);
        } else {
            newSelectedRowKeys.push(record.key);
        }
        setSelectedRowKeys(newSelectedRowKeys);
    };

    // React.useEffect(() => {
    //     if (loadingState === true && isLoading === false) {
    //         setIsLoading(loadingState)
    //     }
    // }, [loadingState])

    React.useEffect(() => {
        console.log('props', props.dataSpan, props.dataType)
        if (props.dataSpan && props.dataType) {
            const newData = convertData(props.dataType, props.dataSpan);
            console.log('newData', newData)
            setFlameData(newData)
            setIsLoading(false)
        } else {
            setIsLoading(false);
        }
    }, [props])

    React.useEffect(() => {
        if (span && flameData.length > 0) {
            const currentSpan: string[] = []
            if (span.Span.length > 0) {
                console.log('spanId', span.Span, flameData)
                const ancestors = findAncestorsInArray(flameData, span.Span);
                console.log('ancestor', ancestors)
                ancestors && handleSelectRow(ancestors.currentData)
                ancestors && currentSpan.push(...ancestors.parrent)
            }

            setSpanId(currentSpan)
        }
    }, [span, flameData])


    const columns: ColumnsType<DataType> = [
        {
            title: 'Tài nguyên',
            dataIndex: 'key',
            key: 'key',
            width: 350,
            ellipsis: true,
            render: ((text, record) => {
                const Icon = () => {
                    switch (record.type.type_service) {
                        case 'Database': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={DATABASE_COLOR}><FaDatabase size={16} /></Box>;
                        case 'Queue': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={QUEUE_COLOR}><FaLayerGroup size={16} /></Box>;
                        case 'Web': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={WEB_COLOR}><FaGlobe size={16} /></Box>;
                        case 'Backend': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={BACKEND_COLOR}><HiServer size={16} /></Box>
                        case 'Cache': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={CACHE_COLOR}><PiStack size={16} /></Box>
                        default: return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={DEFAULT_COLOR}><PiWebhooksLogoBold size={16} /></Box>
                    }
                }
                return (
                    <Box display={'flex'} gap="0.5rem">
                        <Icon />
                        {text}

                    </Box>
                )
            })
        },
        {
            title: language === 'EN' ? 'Spans' : 'Thẻ',
            dataIndex: 'span',
            key: 'span',
            width: 100,
        },
        {
            title: language === 'EN' ? 'Duration' : 'Thời lượng',
            dataIndex: 'duration',
            key: 'duration',
            ellipsis: true,
            width: 200
        },
        {
            title: language === 'EN' ? 'Start Time' : 'Thời gian bắt đầu',
            dataIndex: 'start_time',
            key: 'start_time',
            render: ((text) => {
                const newDate = (new Date(parseFloat(text) / 1e6)).toLocaleString()
                return (
                    <Box>{newDate}</Box>
                )
            }),
            ellipsis: true,
            width: 200
        },
        // {
        //     title: '% thời gian thực hiện',
        //     dataIndex: 'percent_exec_time',
        //     key: 'percent_exec_time'
        // }
        {
            title: 'Tên dịch vụ',
            dataIndex: 'service_name',
            key: 'service_name',
            ellipsis: true,
        }
    ]



    useEffect(() => {
        const updateHeight = () => {
            if (divRef.current) {
                setHeightSpan(divRef.current.offsetHeight);
            }
        };

        // Initial height set
        updateHeight();

        // Update height on window resize
        window.addEventListener('resize', updateHeight);

        // Cleanup listener on component unmount
        return () => {
            window.removeEventListener('resize', updateHeight);
        };
    }, []);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            if (divRef.current) {
                setHeightSpan(divRef.current.offsetHeight);
            }
        });

        if (divRef.current) {
            observer.observe(divRef.current, { childList: true, subtree: true, attributes: true });
        }

        return () => {
            observer.disconnect();
        };
    }, []);


    return (
        <div>
            <Split style={{ width: '100%', height: '77dvh' }}
                sizes={[40, 60]}
                minSize={100}
                dragInterval={1}
                cursor='row-resize'
                direction='vertical'
                className='split'
                // gutterStyle={gutterStyle}
                gutter={() => {
                    const gutterWrapper = document.createElement("div");

                    const root = ReactDOM.createRoot(gutterWrapper);
                    root.render(<GutterComponent theme={theme} />)
                    return gutterWrapper;
                }}
            >
                <div ref={divRef} style={{ width: '100%', height: 'auto', display: 'flex', justifyContent: 'space-between', color: theme === 'light' ? '#302c34' : '#eeeeee' }}>
                    <ConfigProvider
                        theme={{
                            components: {
                                Table: {
                                    headerBg: theme === "dark" ? '#1D1C1F' : "#EAF6FC",
                                    headerColor: theme === "dark" ? "white" : 'black',
                                    rowHoverBg: theme === 'dark' ? "#091222" : '#EAF6FC',
                                    cellFontSize: 12,
                                    rowSelectedBg: theme === 'dark' ? "#313236" : "#e8f4fc",
                                    rowSelectedHoverBg: theme === 'dark' ? "#36383d" : "#cfdce6"
                                }

                            },
                            token: {
                                colorBgContainer: theme === 'dark' ? "#222126" : 'white',
                                colorText: theme === 'dark' ? "white" : 'black',
                                fontFamily: 'Roboto Mono, Menlo'
                            },
                        }}
                    >
                        {flameData.length > 0 && spanId.length > 0 ? (<Table rowSelection={{
                            type: "radio",
                            selectedRowKeys,
                            onChange: setSelectedRowKeys,
                        }}
                            onRow={(record) => ({
                                onClick: () => {
                                    console.log("record", record)
                                    dispatch(setSpanState({ service: record.service_name, span: record.key, type: record.type.type_service }))
                                    handleSelectRow(record);
                                },
                            })}
                            expandable={{ defaultExpandedRowKeys: spanId }}
                            columns={columns}
                            dataSource={flameData}
                            size='small'
                            pagination={false}
                            scroll={heightSpan > 0 && { y: heightSpan }} />)
                            : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                                    <WaveLoading />
                                </div>
                            )}

                    </ConfigProvider>
                </div>
                <SpanDetails />
            </Split>
        </div>
    )
}

export default SpanList