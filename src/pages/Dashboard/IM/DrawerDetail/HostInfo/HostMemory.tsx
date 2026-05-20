// Libraries
import React from 'react'

// Design Components
import { Box, Typography } from '@mui/material';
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

// Types
import { HostMemory } from '../type';


type Props = {}



const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['HostMemory']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        hostMemory: tables['HostMemory'],
        loadingState: loading,
        theme: theme
    })
);

const HostMemoryComponent = (props: Props) => {
    const { hostMemory, loadingState, theme } = useSelector(selectData)

    const [dataTable, setDataTable] = React.useState<HostMemory[]>([]);
    const isLoading = signal(false)
    const [dataCollapse, setDataCollapse] = React.useState([])

    React.useEffect(() => {
        isLoading.value = true
        if (hostMemory && hostMemory.fields.length > 0) {
            const datar = hostMemory.columns[0].map((_, index) => {
                const record: IListing = {};
                hostMemory.fields.forEach((key, i) => {
                    record[key] = hostMemory.columns[i][index];
                });
                return record;
            });
            setDataTable(datar)
            isLoading.value = false
        }
        else {
            setDataTable([{
                swap_total: '',
                memory_total: ''
            }])
            isLoading.value = false

        }

    }, [hostMemory])


    React.useEffect(() => {
        if (dataTable && dataTable.length) {
            let items: CollapseProps['items'] = [
                {
                    key: '1',
                    label: (<Typography color={theme === 'light' ? 'black' : 'white'}>MEMORY</Typography>),
                    children: <Box display={'flex'} flexDirection={'column'} gap='0.5rem' >
                        <Box display={'flex'} gap="2rem" alignItems={'center'} justifyContent={'space-between'}>
                            <Box>
                                <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'} fontSize={'12px'}>Memory Total</Typography>

                            </Box>
                            <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'10px'} p="0.25rem">
                                <Typography fontSize={'12px'} color="#0C3472">{dataTable[0].memory_total}</Typography>
                            </Box>
                        </Box>


                        <Box display={'flex'} gap="2rem" alignItems={'center'} justifyContent={'space-between'}>
                            <Box>
                                <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'} fontSize={'12px'}>Swap Total</Typography>

                            </Box>
                            <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'10px'} p="0.25rem">
                                <Typography fontSize={'12px'} color="#0C3472">{dataTable[0].swap_total}</Typography>
                            </Box>
                        </Box>



                    </Box>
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

export default HostMemoryComponent