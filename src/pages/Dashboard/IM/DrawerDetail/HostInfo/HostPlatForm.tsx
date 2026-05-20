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
import { HostPlatFormType } from '../type';

// Components
import HostTag from '@pigdata/components/IM/Tag';


type Props = {}



const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['HostPlatForm']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        hostPlatFormTable: tables['HostPlatForm'],
        loadingState: loading,
        theme: theme
    })
);

const HostPlatForm = (props: Props) => {
    const { hostPlatFormTable, loadingState, theme } = useSelector(selectData)
    console.log(theme);
    const [dataTable, setDataTable] = React.useState<HostPlatFormType[]>([]);
    const isLoading = signal(false)
    const [dataCollapse, setDataCollapse] = React.useState([])

    React.useEffect(() => {
        isLoading.value = true
        if (hostPlatFormTable && hostPlatFormTable.fields.length > 0) {
            const datar = hostPlatFormTable.columns[0].map((_, index) => {
                const record: IListing = {};
                hostPlatFormTable.fields.forEach((key, i) => {
                    record[key] = hostPlatFormTable.columns[i][index];
                });
                return record;
            });
            setDataTable(datar)
            isLoading.value = false
        }
        else {
            setDataTable([{
                hostname: '',
                os_name: '',
                kernel_name: '',
                processor: '',
                kernel_release: '',
                kernel_version: '',
                machine: '',
                hardware_platform: '',
            }])
            isLoading.value = false

        }

    }, [hostPlatFormTable])


    React.useEffect(() => {
        if (dataTable && dataTable.length) {
            let items: CollapseProps['items'] = [
                {
                    key: '1',
                    label: (<Typography color={theme === 'light' ? 'black' : 'white'}>PLATFORM</Typography>),
                    children: <Box display={'flex'} flexDirection={'column'} gap='0.5rem' >
                        <HostTag name="Host Name" value={dataTable[0].hostname} theme={theme} />
                        <HostTag name="OS" value={dataTable[0].os_name} theme={theme} />
                        <HostTag name="Kernel Name" value={dataTable[0].kernel_name} theme={theme} />
                        <HostTag name="Processor" value={dataTable[0].processor} theme={theme} />
                        <HostTag name="Kernel Release" value={dataTable[0].kernel_release} theme={theme} />
                        <HostTag name="Kernel Version" value={dataTable[0].kernel_version} theme={theme} />
                        <HostTag name="Machine" value={dataTable[0].machine} theme={theme} />
                        <HostTag name="Hardware Platform" value={dataTable[0].hardware_platform} theme={theme} />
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

export default HostPlatForm