import React, { useState, useEffect, useMemo } from 'react';
import { ThemeMode } from '@pigdata/store/themeSlice';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { MaterialReactTable, type MRT_ColumnDef } from 'material-react-table';

import { Box, Tooltip, Typography, createTheme, ThemeProvider } from '@mui/material';
import CustomIcon from '@pigdata/components/Icon';
import { convertLatency } from '../Trace/function';

import FloatingComponent, { FloatingProps } from '@pigdata/components/FloatingComponent/FloatingComponent';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { ServiceType } from '../Map/TransformData';

import { useSignals } from '@preact/signals-react/runtime';

type Props = {
    checkedKey: string[],
    checkedTypeKey: string[]
};

type MetaData = {
    key: string,
    c: string,
    latency: string,
    percentage: string
}

type DataRender = {
    srcService: string,
    c: string,
    latency: string,
    errorRate?: string,
    percentage: string,
    typeService: string,
    destService: string
}

type ServiceFlow = {
    dest_service: string,
    src_service: string
}


const themeMode = (state: rootState) => state.theme.theme
const languageState = (state: rootState) => state.language.selectedLanguage
const timeRange = (state: rootState) => state.time.time
const refreshState = (state: rootState) => state.refresh.refreshSwap

const selectData = createSelector([themeMode, languageState, timeRange, refreshState], (theme, language, time, refresh) => ({

    theme,
    language,
    time,
    refresh
}));

const ServiceTable = ({ checkedKey, checkedTypeKey }: Props) => {
    const { theme, language, time, refresh } = useSelector(selectData);
    const [isLoading, setIsLoading] = useState(false);
    const [isServiceTypeLoading, setIsServiceTypeLoading] = useState(false);
    const [isMetaDataLoading, setIsMetaDataLoading] = useState(false);
    const [isServiceFlowLoading, setIsServiceFlowLoading] = useState(false);

    useSignals();
    const [positionFloating, setPositionFloating] = useState<FloatingProps | null>(null);
    const [serviceType, setServiceType] = React.useState<ServiceType[] | null | {}>(null);
    const [metaData, setMetaData] = React.useState<MetaData[] | null>(null);
    const [dataRender, setDataRender] = React.useState<DataRender[] | null>(null);

    const [showData, setShowData] = React.useState<DataRender[] | null>([]);
    const [serviceFlow, setServiceFlow] = React.useState<ServiceFlow[] | null>(null);
    const auth = useAuth();

    // useEffect(() => {
    //     if (loadingState === true && isLoading === false) {
    //         setIsLoading(loadingState);
    //     }
    // }, [loadingState]);


    useEffect(() => {
        setIsServiceTypeLoading(true);
        auth.fetchData({
            path: '/api/v1/collector/apm/service-type',
            //   host: '*',
            limit: '100',
            time: time

        })
            .then((data: any) => {
                console.log('service-type', data);
                // Assuming data is a string, set it to the state
                // setAmData(data);
                setServiceType(data.result)
            })
            .catch((error: any) => {
                console.error('Error fetching data:', error);
                // Handle error here
            }).finally(() => setIsServiceTypeLoading(false));
    }, [time, refresh])

    useEffect(() => {
        setIsMetaDataLoading(true);
        auth.fetchData({
            path: '/api/v1/collector/apm/service-metadata',
            //   host: '*',
            limit: '100',
            time: time

        })
            .then((data: any) => {
                // Assuming data is a string, set it to the state
                // setAmData(data);
                setMetaData(data.result)

            })
            .catch((error: any) => {
                console.error('Error fetching data:', error);
                // Handle error here
            }).finally(() => setIsMetaDataLoading(false));
    }, [time, refresh])

    useEffect(() => {
        setIsServiceFlowLoading(true);
        auth.fetchData({
            path: '/api/v1/collector/apm/service-flow',
            //   host: '*',
            limit: '100',
            time: time

        })
            .then((data: any) => {
                // Assuming data is a string, set it to the state
                // setAmData(data);

                setServiceFlow(data.result)

            })
            .catch((error: any) => {
                console.error('Error fetching data:', error);
                // Handle error here
            }).finally(() => setIsServiceFlowLoading(false));
    }, [time, refresh])

    useEffect(() => {
        if (!isMetaDataLoading && !isServiceFlowLoading && !isServiceTypeLoading) {
            setIsLoading(false);
        } else setIsLoading(true)

    }, [isMetaDataLoading, isServiceFlowLoading, isServiceTypeLoading])

    useEffect(() => {
        if (metaData && serviceType && serviceFlow && Array.isArray(serviceType)) {


            let currentData: DataRender[] = Object.values(metaData).map((item: any) => {


                return {
                    srcService: Object.keys(metaData).find(key => metaData[key] === item),
                    c: item.c,
                    latency: item.latency,
                    percentage: item.percentage,
                    typeService: serviceType?.find((type) => type.service_name === Object.keys(metaData).find(key => metaData[key] === item))?.type_service,
                    destService: serviceFlow?.find((flow) => flow.src_service === Object.keys(metaData).find(key => metaData[key] === item))?.dest_service
                }
            })
            setDataRender(currentData)
        }

    }, [metaData, serviceType, serviceFlow])


    // useEffect(() => {
    //     if (serviceTable) {

    //         if (serviceTable.columns.length && serviceTable.fields.length) {
    //             const datar = rawDataType.columns[0].map((_, index) => {
    //                 const record: IListing = {};
    //                 rawDataType.fields.forEach((key, i) => {
    //                     record[key] = rawDataType.columns[i][index]
    //                         ? rawDataType.columns[i][index]
    //                         : 'null';
    //                 });
    //                 return record;
    //             });

    //             const currentServiceTable = serviceTable.columns[0].map((_, index) => {
    //                 const record: IListing = {};
    //                 serviceTable.fields.forEach((key, i) => {
    //                     record[key] = serviceTable.columns[i][index]
    //                         ? serviceTable.columns[i][index]
    //                         : 'null';
    //                 });
    //                 return record;
    //             });

    //             let newData = currentServiceTable.map((item) => {
    //                 let currentType = datar.find((type) => {
    //                     if (type.service_name === item.src_service) {
    //                         return type.type_service
    //                     }
    //                 })

    //                 return {
    //                     ...item,
    //                     type: currentType.type_service
    //                 }
    //             })

    //             setServiceData(newData);
    //             setOriginalServiceData(newData);
    //             setIsLoading(false);
    //         } else {
    //             setIsLoading(false);
    //         }
    //     }

    // }, [serviceTable]);

    useEffect(() => {
        console.log('checkedKey', checkedKey, checkedTypeKey)
        if (dataRender && dataRender.length > 0) {
            const newServiceData: DataRender[] = [];
            dataRender.forEach((item, index) => {
                if (checkedTypeKey.includes(item.typeService) && checkedKey.includes(item.srcService)) {
                    newServiceData.push(item)
                }
            })
            console.log('new', newServiceData)
            setShowData(newServiceData)
        }
    }, [dataRender, checkedKey, checkedTypeKey])

    const columns = useMemo<MRT_ColumnDef<DataRender>[]>(
        () => [
            {
                accessorKey: 'typeService',
                header: language === 'EN' ? 'SERVICE TYPE' : 'LOẠI DỊCH VỤ',
                size: 150,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();


                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>
                                <CustomIcon type={cellValue} />
                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {cellValue}

                                </Typography>
                            </div>
                        </Box>

                    );
                },

            },
            {
                accessorKey: 'srcService',
                header: language === 'EN' ? 'SRC_SERVICE' : 'DỊCH VỤ GỐC',
                size: 200,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();


                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {cellValue}

                                </Typography>
                            </div>
                        </Box>

                    );
                },
            },
            {
                accessorKey: 'destService',
                header: language === 'EN' ? 'DEST_SERVICES' : 'CÁC DỊCH VỤ LIÊN QUAN',
                size: 200,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string[]>();

                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <Tooltip title={cellValue && cellValue.join(', ')}>
                                <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

                                    <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                    }} >
                                        {cellValue && cellValue.join(', ').slice(0, 20) + '...'}
                                    </Typography>
                                </div>
                            </Tooltip>
                        </Box>

                    );
                },
            },


            {
                accessorKey: 'c',
                header: language === 'EN' ? 'REQUESTS' : 'YÊU CẦU',
                size: 150,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();


                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <div style={{ display: 'flex', flexDirection: 'row', gap: '0.25rem', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {cellValue}

                                </Typography>
                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {language === 'EN' ? 'rq/s' : 'yc/s'}
                                </Typography>
                            </div>
                        </Box>

                    );
                },
            },
            {
                accessorKey: 'percentage',
                header: language === 'EN' ? 'ERROR RATE' : 'TỈ LỆ LỖI',
                size: 150,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();
                    let value = parseFloat(cellValue).toFixed(0)
                    let finalValue = (parseFloat(value)).toFixed(0)

                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {finalValue}%

                                </Typography>
                            </div>
                        </Box>

                    );
                },
            },
            {
                accessorKey: 'latency',
                header: language === 'EN' ? 'P95 LATENCY' : 'ĐỘ TRỄ P95',
                size: 150,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();

                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >
                                    {convertLatency(cellValue)}

                                </Typography>
                            </div>
                        </Box>

                    );
                },
            },
            // {
            //     accessorKey: 'deploy',
            //     header: 'LAST DEPLOY',
            //     size: 100,
            //     Cell: ({ cell }) => {
            //         let cellValue = cell.getValue<string>();


            //         return (
            //             <Box borderRight={'0.75px solid #38363A'}>
            //                 <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

            //                     <Typography fontFamily={'Roboto Mono, Menlo'}  color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
            //                     }} >
            //                         {cellValue}

            //                     </Typography>
            //                 </div>
            //             </Box>

            //         );
            //     },
            // },
            // {
            //     accessorKey: 'infrastructure',
            //     header: 'INFRASTRUCTURE',
            //     size: 150,
            //     Cell: ({ cell }) => {
            //         let cellValue = cell.getValue<string>();


            //         return (
            //             <Box borderRight={'0.75px solid #38363A'}>
            //                 <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

            //                     <Typography fontFamily={'Roboto Mono, Menlo'}  color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
            //                     }} >
            //                         {cellValue}

            //                     </Typography>
            //                 </div>
            //             </Box>

            //         );
            //     },
            // },
            // {
            //     accessorKey: 'dashboard',
            //     header: 'DASHBOARDS',
            //     size: 150,
            //     Cell: ({ cell }) => {
            //         let cellValue = cell.getValue<string>();


            //         return (
            //             <Box borderRight={'0.75px solid #38363A'}>
            //                 <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

            //                     <Typography fontFamily={'Roboto Mono, Menlo'}  color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
            //                     }} >
            //                         {cellValue}

            //                     </Typography>
            //                 </div>
            //             </Box>

            //         );
            //     },
            // },
            // {
            //     accessorKey: 'monitor',
            //     header: 'MONITORS',
            //     size: 150,
            //     Cell: ({ cell }) => {
            //         let cellValue = cell.getValue<string>();


            //         return (
            //             <Box borderRight={'0.75px solid #38363A'}>
            //                 <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', textAlign: 'center' }}>

            //                     <Typography fontFamily={'Roboto Mono, Menlo'}  color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
            //                     }} >
            //                         {cellValue}

            //                     </Typography>
            //                 </div>
            //             </Box>

            //         );
            //     },
            // },
        ],
        [theme, language]
    );

    const lightTheme = createTheme({
        palette: {
            mode: 'light',
            background: {
                default: "#fff"
            }
        }
    })
    const darkTheme = createTheme({
        palette: {
            mode: 'dark',
            background: {
                default: '#000000'
            }
        }
    })

    const divRef = React.useRef<HTMLDivElement>(null);
    const [positionTable, setPositionTable] = React.useState<{ x: number, y: number } | null>(null);
    React.useEffect(() => {
        if (divRef.current) {
            const rect = divRef.current.getBoundingClientRect();
            setPositionTable({ x: rect.x, y: rect.y })
            const handleClickOutside = (event: MouseEvent) => {
                const clickedElement = event.target as HTMLElement;

                if (divRef.current && divRef.current.contains(event.target as Node)) {
                    if ((clickedElement.tagName === 'TR' || clickedElement.closest('tr')) && clickedElement.closest('tbody')) {

                    } else {
                        if (!clickedElement.closest('#floatingComponent')) {
                            setPositionFloating(null);
                        }
                    }
                } else {
                    if (!clickedElement.closest('#floatingComponent')) {
                        setPositionFloating(null);
                    }
                }
            };
            document.addEventListener('mousedown', handleClickOutside);
            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }
    }, [divRef, isLoading])

    return (
        <>
            <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
                <div ref={divRef} style={{
                    boxShadow:
                        theme === 'light'
                            ? '0 0 5px rgba(141, 76, 255, 0.5)'
                            : '0 0 5px #8fffff',
                }}>
                    <MaterialReactTable
                        columns={columns}
                        data={showData}
                        state={{
                            isLoading: isLoading,
                        }}
                        initialState={{
                            pagination: {
                                pageSize: 15,
                                pageIndex: 0,
                            },
                            density: 'compact',
                        }}
                        enableColumnActions={false}
                        enableColumnFilters={false}
                        muiTableBodyRowProps={({ row }) => ({
                            onClick: (event) => {
                                setPositionFloating({
                                    x: event.clientX - positionTable.x,
                                    y: event.clientY - positionTable.y,
                                    name: row.original.srcService,
                                    typeService: row.original.typeService
                                })
                            },
                            hover: false,
                            sx: {
                                transition: 'background-color 0.3s', // Add a transition effect for smoother hover
                                '&:hover': {
                                    backgroundColor: theme === 'dark' ? '#2e2828' : '#ccc8c8',
                                    filter: 'brightness(1.2)',
                                },
                                height: '6px',

                            },
                            id: row.original.srcService,
                        })}

                        muiTableHeadCellProps={{
                            sx: {
                                fontFamily: 'Roboto Mono, LMMono10',
                                fontSize: '14px'
                            }
                        }}
                        muiPaginationProps={{
                            sx: {
                                '& .css-pdct74-MuiTablePagination-selectLabel': {
                                    color: theme === 'dark' ? '#FFFFFF' : '#242424',
                                },
                                '& .css-levciy-MuiTablePagination-displayedRows': {
                                    color: theme === 'dark' ? '#FFFFFF' : '#242424',
                                },
                            }
                        }}
                    />
                    {
                        positionFloating && (<FloatingComponent
                            x={positionFloating.x}
                            y={positionFloating.y}
                            name={positionFloating.name}
                            typeService={positionFloating.typeService} />)
                    }
                </div>
            </ThemeProvider>
        </>
    );
};

export default ServiceTable;
