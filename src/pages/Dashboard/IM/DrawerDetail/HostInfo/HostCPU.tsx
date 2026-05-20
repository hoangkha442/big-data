// Libraries
import React from 'react'

//Design Component
import type { CollapseProps } from 'antd';
import { ConfigProvider, Collapse } from 'antd';
import { Box, Typography } from '@mui/material';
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


// Components
import HostTag from '@pigdata/components/IM/Tag';

//Types
import { HostCPUType } from '../type';

type Props = {}

const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['HostCPU']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        hostCPU: tables['HostCPU'],
        loadingState: loading,
        theme: theme
    })
);

const HostCPU = (props: Props) => {
    const { hostCPU, loadingState, theme } = useSelector(selectData)
    const [dataTable, setDataTable] = React.useState<HostCPUType[]>([]);
    const isLoading = signal(false)
    const [dataCollapse, setDataCollapse] = React.useState([])

    React.useEffect(() => {
        isLoading.value = true
        if (hostCPU && hostCPU.fields.length > 0) {
            const datar = hostCPU.columns[0].map((_, index) => {
                const record: IListing = {};
                hostCPU.fields.forEach((key, i) => {
                    record[key] = hostCPU.columns[i][index];
                });
                return record;
            });
            setDataTable(datar)
            isLoading.value = false
        }
        else {
            setDataTable([{
                Vendor_ID: '',
                hostname: '',
                CPU_Cores: '',
                CPU_Frequency: '',
                CPU_Logical_Processors: '',
                Cache_Size: '',
                Family: '',
                Model: '',
                Model_Name: '',
                Stepping: '',
            }])
            isLoading.value = false

        }

    }, [hostCPU])

    React.useEffect(() => {
        if (dataTable && dataTable.length) {
            let items: CollapseProps['items'] = [
                {
                    key: '1',
                    label: (<Typography color={theme === 'light' ? 'black' : 'white'}>CPU</Typography>),
                    children: <Box display={'flex'} flexDirection={'column'} gap='0.5rem' >
                        <HostTag name="Vendor ID" value={dataTable[0].Vendor_ID} theme={theme} />
                        <HostTag name="Hostname" value={dataTable[0].hostname} theme={theme} />
                        <HostTag name="CPU Cores" value={dataTable[0].CPU_Cores} theme={theme} />
                        <HostTag name="CPU Frequency" value={dataTable[0].CPU_Frequency} theme={theme} />
                        <HostTag name="CPU Logical Processors" value={dataTable[0].CPU_Logical_Processors} theme={theme} />
                        <HostTag name="Cache Size" value={dataTable[0].Cache_Size} theme={theme} />
                        <HostTag name="Family" value={dataTable[0].Family} theme={theme} />
                        <HostTag name="Model" value={dataTable[0].Model} theme={theme} />
                        <HostTag name="Model Name" value={dataTable[0].Model_Name} theme={theme} />
                        <HostTag name="Stepping" value={dataTable[0].Stepping} theme={theme} />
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

export default HostCPU