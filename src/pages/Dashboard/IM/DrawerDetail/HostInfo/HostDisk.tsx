// Libraries
import React from 'react'

// Design Components
import { Box, Typography, Tooltip } from '@mui/material';
import { ConfigProvider, Collapse } from 'antd';
import type { CollapseProps } from 'antd';
import { Loader } from 'rsuite';

// Store
import { rootState } from '@pigdata/store/store';

// Redux
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

// Utils
import { IListing } from '@pigdata/util/ConvertType';

// Signals
import { effect, signal } from '@preact/signals-react';


type Props = {}

type HostDisk = {
    Device: string,
    Mountpoint: string,
    Total_Space: string
}

const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['HostDisk']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        hostDisk: tables['HostDisk'],
        loadingState: loading,
        theme: theme
    })
);

const HostDiskComponent = (props: Props) => {
    const { hostDisk, loadingState, theme } = useSelector(selectData)


    const [dataTable, setDataTable] = React.useState<HostDisk[]>([]);
    const isLoading = signal(false)
    const [dataCollapse, setDataCollapse] = React.useState([])

    React.useEffect(() => {
        isLoading.value = true
        if (hostDisk && hostDisk.fields.length > 0) {
            const datar = hostDisk.columns[0].map((_, index) => {
                const record: IListing = {};
                hostDisk.fields.forEach((key, i) => {
                    record[key] = hostDisk.columns[i][index];
                });
                return record;
            });
            setDataTable(datar)
            isLoading.value = false
        }
        else {
            setDataTable([{
                Device: '',
                Mountpoint: '',
                Total_Space: ''
            }])
            isLoading.value = false

        }

    }, [hostDisk])

    const getTruncateString = (s: string) => {
        if (s.length > 30) {
            const firstThree = s.slice(0, 30);
            return `${firstThree}...`;
        }
        else {
            return s
        }
    }

    React.useEffect(() => {
        if (dataTable && dataTable.length) {

            let items: CollapseProps['items'] = [
                {
                    key: '1',
                    label: (<Typography color={theme === 'light' ? 'black' : 'white'}>FILESYSTEM</Typography>),
                    children: (
                        <>
                            {dataTable[0].Device !== '' ? (
                                <>
                                    {dataTable.map((item, index) => {
                                        return (
                                            <Box alignItems={'center'} key={index} display={'flex'} gap={'0.5rem'} pb="0.25rem" >
                                                <Typography fontSize={'12px'} color={theme === 'light' ? "#1C2B34AD" : 'white'}>
                                                    {item.Device}
                                                </Typography>
                                                <Typography fontSize={'12px'} color={theme === 'light' ? 'black' : 'white'}>
                                                    mounted on
                                                </Typography>
                                                <Tooltip title={item.Mountpoint}    >
                                                    <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'10px'} p="0.25rem">
                                                        <Typography fontSize={'12px'} color="#0C3472">{getTruncateString(item.Mountpoint)}</Typography>
                                                    </Box>
                                                </Tooltip>

                                                <Typography fontSize={'12px'} color={theme === 'light' ? '#3c444d' : '#f5f5f5'}>{item.Total_Space}</Typography>
                                            </Box>
                                        )
                                    })}
                                </>
                            ) : (<>
                            </>)
                            }
                        </>
                    )
                },

            ];
            setDataCollapse(items)
        }

    }, [dataTable, theme])



    return (
        <>
            <ConfigProvider
                theme={{
                    components: {
                        Collapse: {
                            headerBg: theme === 'light' ? 'rgb(238, 238, 238)' : 'rgb(48, 44, 52)',
                            colorTextHeading: theme === 'light' ? 'black' : 'white'
                        },
                    },
                }}
            >
                {!isLoading.value && dataTable && dataTable.length ? (
                    <Collapse items={dataCollapse} bordered={false} />
                ) : (<Loader />)}
            </ConfigProvider>
        </>
    )
}

export default HostDiskComponent