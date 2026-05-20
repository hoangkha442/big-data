// Libraries
import React from 'react'

// Echarts
import type { EChartsOption } from "echarts";
import * as echarts from 'echarts';


// ChartVN
import ReactECharts from '@pigdata/components/Chart/ChartVN'

// Store
import { rootState } from '@pigdata/store/store';

// Redux
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

// Utils
import { IListing } from '@pigdata/util/ConvertType';

// Lodash
import { isEqual } from 'lodash';

// Design Component
import { Box } from '@mui/material';

// Type
import { CPU_USAGE } from './type';


type Props = {}

const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['CpuUsage']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        cpuUsage: tables['CpuUsage'],
        loadingState: loading,
        theme: theme
    })
);


const CpuUsage = (props: Props) => {
    const { cpuUsage, loadingState, theme } = useSelector(selectData)

    const [data, setData] = React.useState<CPU_USAGE[]>([])
    const [isLoading, setIsLoading] = React.useState(false)


    React.useEffect(() => {
        if (cpuUsage && cpuUsage.fields.length > 0) {
            const datar = cpuUsage.columns[0].map((_, index) => {
                const record: IListing = {};
                cpuUsage.fields.forEach((key, i) => {
                    record[key] = cpuUsage.columns[i][index];
                });
                return record;
            });

            if (!isEqual(datar, data)) {
                setData(datar)
            }
            setIsLoading(false)
        }

    }, [cpuUsage])

    const options: EChartsOption = {
        tooltip: {
            trigger: 'axis',
            formatter: '{c} %',
            position: function (pt) {
                return [pt[0], '10%'];
            }
        },
        grid: {
            top: '5%',
            bottom: '15%',
            left: '10%',
            right: '5%'
        },


        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: cpuUsage && cpuUsage.columns ? cpuUsage.columns[0].map((item) => {
                return item.split('T')[0]
            }) : ''
        },
        yAxis: {
            type: 'value',
            boundaryGap: [0, '100%'],
            interval: 25,
            max: 100,
            axisLabel: {
                formatter: '{value}'
            }
        },
        dataZoom: [
            {
                type: 'inside',
                start: 0,
                end: 100
            },
            {
                start: 0,
                end: 100,
                show: false
            }
        ],
        series: [

            {
                name: '',
                type: 'line',
                symbol: 'none',
                sampling: 'lttb',
                itemStyle: {
                    color: 'rgb(255, 70, 131)'
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        {
                            offset: 0,
                            color: 'rgb(255, 158, 68)'
                        },
                        {
                            offset: 1,
                            color: 'rgb(255, 70, 131)'
                        }
                    ])
                },
                data: cpuUsage && cpuUsage.columns ? cpuUsage.columns[1] : ''

            }
        ]
    }
    return (
        <Box pt="0.5rem" borderTop={'1px solid #CCCCCC'} style={{ width: '100%', height: '200px' }} >
            {options && (
                <ReactECharts option={options} />

            )}
        </Box>
    )
}
export default CpuUsage