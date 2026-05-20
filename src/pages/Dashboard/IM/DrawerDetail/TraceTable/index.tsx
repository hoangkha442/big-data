// Libraries
import React, { useEffect, useMemo, useState } from 'react';

// Redux
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

// Material React Table
import { MaterialReactTable, type MRT_ColumnDef } from 'material-react-table';

// Design Components
import { Box, ThemeProvider, Tooltip, Typography, createTheme } from '@mui/material';
import { ConfigProvider, Drawer, Checkbox } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { AiOutlineCaretRight } from "react-icons/ai";
import { CheckboxChangeEvent } from 'antd/es/checkbox';

// Store
import { rootState } from '@pigdata/store/store';
import { setIpState } from '@pigdata/store/ipModel';

// Utils
import { IListing } from '@pigdata/util/ConvertType';

// Component
import CustomIcon from '@pigdata/components/Icon';

// import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '../../../../const/const';

// Types
import { Trace_Data_Type } from '../type';




const selectTable = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['TraceByHost'];
const languageState = (state: rootState) => state.language.selectedLanguage;
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector([selectTable, isLoadingTable, themeState, languageState], (tables, loading, theme, language) => ({
    traceTable: tables['TraceByHost'],
    loadingState: loading,
    theme,
    rawDataType: tables['TypeService'],
    language
}));

type Props = {
    // type: string
}

const TraceByHost = (props: Props) => {
    const { traceTable, loadingState, theme, rawDataType, language } = useSelector(selectData);
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState([]);
    const [openTrace, setOpenTrace] = React.useState(false);
    const [traceData, setTraceData] = React.useState('');
    const [traceName, setTraceName] = React.useState('')
    const [traceService, setTraceService] = React.useState('')
    const [isCheckOk, setIsCheckOk] = useState(true)
    const [isCheckError, setIsCheckError] = useState(true)
    const dispatch = useDispatch();

    useEffect(() => {
        if (loadingState === true && !isLoading) {
            setIsLoading(true);
        }
        console.log(theme);

    }, [loadingState, theme]);

    const convertTime = (time: string) => {
        if (parseFloat(time) < 1000) {
            return time + "μs"
        }
        else if (parseFloat(time) < 1000000) {
            return Math.round(parseFloat(time) / 10) / 100 + "ms"
        }
        else {
            return Math.round(parseFloat(time) / 10000) / 100 + "s"
        }
    }

    useEffect(() => {
        if (traceTable && traceTable.fields.length > 0) {
            const datar = traceTable.columns[0].map((_, index) => {
                const record: IListing = {};
                traceTable.fields.forEach((key, i) => {
                    record[key] = traceTable.columns[i][index]
                        ? traceTable.columns[i][index]
                        : 'null';
                });
                return record;
            });
            const filteredDatar = datar.filter((record) => Object.keys(record).length > 0);
            const filterData = filteredDatar.map((data) => {
                return {
                    ...data,
                    duration: convertTime(data.duration)
                }
            })

            const typeDatar = rawDataType.columns[0].map((_, index) => {
                const record: IListing = {};
                rawDataType.fields.forEach((key, i) => {
                    record[key] = rawDataType.columns[i][index]
                        ? rawDataType.columns[i][index]
                        : 'null';
                });
                return record;
            });

            let newData = filterData.map((item) => {

                let newDataType = typeDatar.find((type) => {
                    if (type.service_name === item.serviceName) {
                        return {
                            type: type.type_service
                        }
                    }
                })

                return {
                    ...item,
                    type: newDataType.type_service
                }
            })

            if (isCheckOk && isCheckError) {
                setData(newData)
            }
            else if (isCheckOk && !isCheckError) {
                let currentData = newData.filter((item) => {
                    if (item.status < 300) {
                        return item
                    }
                })
                setData(currentData)
            }
            else if (!isCheckOk && isCheckError) {
                let currentData = newData.filter((item) => {
                    if (item.status >= 400) {
                        return item
                    }
                })
                setData(currentData)
            }
            else {
                setData([])
            }



            setIsLoading(false);
        } else if (loadingState === false) {
            setIsLoading(false);
        }
    }, [traceTable, loadingState, rawDataType, isCheckError, isCheckOk]);

    useEffect(() => {
        console.log(data);

    }, [data])

    useEffect(() => {
    }, [isLoading])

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

    const [isOk, setIsOk] = React.useState(false);
    const handleClose = () => {
        setIsOk(false);
        setOpenTrace(false)
    }

    const handleAnimation = () => {
        if (openTrace) {
            setIsOk(true)
        }
    }
    const handleTabChange = (activeKey: string) => {
        if (activeKey === 'Flame Graph') {
            setTimeout(() => setIsOk(true), 50)
        } else {
            setIsOk(false)
        }
    }

    const handleChangeStatusOk = (e: CheckboxChangeEvent) => {
        setIsCheckOk(!isCheckOk)

    }

    const handleChangeStatusError = (e: CheckboxChangeEvent) => {
        setIsCheckError(!isCheckError)
    }

    useEffect(() => {
        console.log(isCheckOk, isCheckError)

    }, [isCheckOk, isCheckError])

    const columns = useMemo<MRT_ColumnDef<Trace_Data_Type>[]>(
        () => [
            {
                accessorKey: 'startTime',
                header: language === 'EN' ? 'Start Time' : 'Thời điểm bắt đầu',
                size: 230,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();
                    let [datePart, timePart] = cellValue.split(" ")
                    let [year, month, day] = datePart.split("-")
                    let date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
                    let newMonth = date.toLocaleString('default', { month: 'short' });
                    let currentStatus = cell.row.original.status
                    return (
                        <Box display="flex" gap="0.5rem" alignItems="center" borderRight={'0.75px solid #38363A'}>
                            <Box width={'0.5rem'} height={'1.5rem'} borderRadius={'10px'}
                                bgcolor={isNaN(parseInt(currentStatus)) ? '#97DDA2' :
                                    (parseInt(currentStatus) > 400 ? "#E3554C" :
                                        (parseInt(currentStatus) > 300 && parseInt(currentStatus) <= 400 ? "#ffcf21" : "#97DDA2"))}>

                            </Box>
                            <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                            }} >
                                {newMonth}  {day}   {timePart}
                            </Typography>

                        </Box>

                    )
                }
            },
            {
                accessorKey: 'serviceName',
                header: 'Tên dịch vụ',
                size: 130,
                Cell: ({ cell, row }) => {
                    let cellValue = cell.getValue<string>();
                    if (cellValue.length > 15) {
                        const firstThree = cellValue.slice(0, 15);
                        cellValue = `${firstThree}...`;
                    }
                    let type = row.original.type
                    return (
                        <Tooltip title={cell.getValue<string>()}>
                            <Box borderRight={'0.75px solid #38363A'} display={'flex'} gap="0.5rem" flexDirection={'row'} justifyContent={'flex-start'} alignItems={'center'} textAlign={'center'}>
                                <CustomIcon type={type} />
                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >{cellValue}</Typography>
                            </Box>
                        </Tooltip>
                    );
                },
            },
            {
                accessorKey: 'name',
                header: language === 'EN' ? 'Trace Name' : 'Tên truy vết',
                size: 130,
                Cell: ({ cell }) => {
                    let cellValue = cell.getValue<string>();
                    if (cellValue.length > 15) {
                        const firstThree = cellValue.slice(0, 15);
                        cellValue = `${firstThree}...`;
                    }
                    return (
                        <Tooltip title={cell.getValue<string>()}>
                            <Box borderRight={'0.75px solid #38363A'}>
                                <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                                }} >{cellValue}</Typography>
                            </Box>
                        </Tooltip>
                    );
                },



            },

            {
                accessorKey: 'duration',

                header: language === 'EN' ? 'Duration' : 'Thời lượng',
                size: 100,
                Cell: ({ cell }) => {
                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                            }} >
                                {cell.getValue<string>()}
                            </Typography>
                        </Box>
                    )
                }
            },
            {
                accessorKey: 'method',

                header: 'Phương thức',
                size: 100,
                Cell: ({ cell }) => {
                    return (
                        <Box borderRight={'0.75px solid #38363A'}>
                            <Typography fontFamily={'Roboto Mono, Menlo'} color={theme === 'dark' ? '#C4C6CA' : 'black'} fontSize={'14px'} sx={{
                            }} >
                                {cell.getValue<string>() !== "null" ? cell.getValue<string>() : ""}
                            </Typography>
                        </Box>
                    )
                }
            },
            {
                accessorKey: 'status',
                header: 'Trạng thái',
                size: 100,
                Cell: ({ cell }) => {
                    let cellString = cell.getValue<string>();
                    let cellValue = -1;

                    if (!isNaN(parseFloat(cellString))) {
                        cellValue = parseFloat(cellString)
                    }
                    return (
                        <Box >
                            {!isNaN(parseFloat(cellString)) ? (
                                <Box textAlign={'center'}
                                    component="span"
                                    sx={(theme) => ({
                                        backgroundColor:
                                            cellValue < 300
                                                ? "#97DDA2"
                                                : cellValue >= 300 && cellValue <= 400
                                                    ? "#ffcf21"
                                                    : "#E3554C",
                                        borderRadius: '0.25rem',
                                        color: '#333232',
                                        maxWidth: '9ch',
                                        fontWeight: 400,
                                        p: '0.25rem',
                                    })}
                                >
                                    {cellValue}
                                </Box>

                            ) : (<Box color="#1D1D1D" ></Box>)}

                        </Box>

                    );
                },
                muiTableHeadCellProps: {
                    sx: {
                        textAlign: "center",
                        fontFamily: 'Roboto Mono, LMMono10',
                        fontSize: "14px",
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: theme === 'light' ? "#EAF6FC" : ""
                    }
                },
                muiTableBodyCellProps: {
                    sx: {
                        fontFamily: 'Roboto Mono, Menlo',
                        paddingLeft: '2rem'
                    }
                }
            },
        ],
        [language]
    );



    return (
        <>
            <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
                <MaterialReactTable

                    columns={columns}
                    data={data}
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
                        onClick: () => {
                            const traceId = row.original.trace_id;
                            const name = row.original.type
                            setTraceName(name)
                            setTraceService(row.original.serviceName)
                            dispatch(setIpState(traceId));
                            setTraceData(traceId);
                            setOpenTrace(true);
                        },
                        hover: false,
                        sx: {
                            transition: 'background-color 0.3s', // Add a transition effect for smoother hover
                            '&:hover': {
                                filter: 'brightness(1.1)',
                            },
                            height: '6px',

                        },
                    })}


                    muiTableHeadCellProps={{
                        sx: {
                            fontFamily: 'Roboto Mono, LMMono10',
                            fontSize: '14px',
                            backgroundColor: theme === 'light' ? '#EAF6FC' : ""
                        }
                    }}
                    renderTopToolbarCustomActions={() => {
                        return (
                            <>
                                <Box display="flex" justifyContent={"center"} alignItems={"center"} gap="0.5rem">
                                    <Checkbox checked={isCheckOk} onChange={handleChangeStatusOk} />
                                    <Box mr="2rem" display={'flex'} gap="0.5rem" justifyContent={'center'} alignItems={'center'}>
                                        <Box width={'0.5rem'} height={'1.25rem'} borderRadius={'10px'}
                                            bgcolor={'#97DDA2'}>

                                        </Box>
                                        <Typography color={theme === 'dark' ? 'white' : 'black'} fontWeight={'bold'} fontFamily={'Roboto Mono, Menlo'} fontSize='12px'>Ok</Typography>
                                    </Box>

                                    <Checkbox checked={isCheckError} onChange={handleChangeStatusError} />
                                    <Box display={'flex'} gap="0.5rem" justifyContent={'center'} alignItems={'center'}>
                                        <Box width={'0.5rem'} height={'1.25rem'} borderRadius={'10px'}
                                            bgcolor={'#E3554C'}>

                                        </Box>
                                        <Typography color={theme === 'dark' ? 'white' : 'black'} fontWeight={'bold'} fontFamily={'Roboto Mono, Menlo'} fontSize='12px'>Error</Typography>
                                    </Box>
                                </Box>
                            </>
                        )
                    }}
                />
            </ThemeProvider>
            <Drawer title={
                <div style={{
                    color: theme === 'light' ? '#302c34' : '#eeeeee',
                    display: 'flex', gap: "0.5rem",
                    alignItems: 'center'
                }}>
                    <CustomIcon type={traceName} /> {` Trace ID: ${traceData}`} <AiOutlineCaretRight />{language === 'EN' ? ` Service name: ${traceService} ` : ` Service name: ${traceService} `}
                </div>
            } width={1000} open={openTrace} onClose={() => handleClose()}
                style={{ backgroundColor: theme === 'dark' ? '#302c34' : '#eeeeee', color: theme === 'light' ? '#302c34' : '#eeeeee' }} closable={true}
                closeIcon={<CloseOutlined style={{ color: theme === 'light' ? '#302c34' : '#eeeeee' }} />} afterOpenChange={() => handleAnimation()}>
                <ConfigProvider
                    theme={{
                        components: {
                            Tabs: {
                                /* here is your component tokens */
                                inkBarColor: '#14f1f5'
                            },
                        },
                    }}
                >
                </ConfigProvider>
            </Drawer>
        </>
    );
};

export default TraceByHost;
