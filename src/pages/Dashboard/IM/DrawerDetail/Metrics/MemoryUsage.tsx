// Libraries
import React from 'react'

// Echarts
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

// Design Components
import { Box } from '@mui/material';
import { Loader } from 'rsuite';

// Type
import { Memory_Data_Render, Memory_Usage } from './type';


type Props = {}


const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['MemoryUsage']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
    [selectTables, isLoadingTable, themeState],
    (tables, loading, theme) => ({
        memoryUsage: tables['MemoryUsage'],
        loadingState: loading,
        theme: theme
    })
);


const MemoryUsage = (props: Props) => {
    const { memoryUsage, loadingState, theme } = useSelector(selectData)

    const [data, setData] = React.useState<Memory_Usage[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [dataRender, setDataRender] = React.useState<Memory_Data_Render[]>([])
    const [options, setOptions] = React.useState<any>();
    const [sum, setSum] = React.useState<number>(0);


    React.useEffect(() => {
        if (memoryUsage && memoryUsage.fields.length > 0) {
            let sum = 0;
            for (let i = 0; i < memoryUsage.columns[1].length; i++) {
                sum = sum + parseFloat(memoryUsage.columns[1][i])
            }
            setSum(sum)
            const datar = memoryUsage.columns[0].map((_, index) => {
                const record: IListing = {};
                memoryUsage.fields.forEach((key, i) => {
                    record[key] = memoryUsage.columns[i][index];
                });
                return record;
            });


            const datarRender = datar.map((item) => {
                return {
                    name: item.name,
                    size: Math.round(parseFloat(item.avg_memory_usage) / Math.pow(2, 30) * 1000) / 1000,
                    value: Math.round(parseFloat(item.avg_memory_usage) / Math.pow(2, 30) * 1000) / 1000
                }
            })

            if (!isEqual(datar, data)) {

                setData(datar)
            }

            if (!isEqual(dataRender, datarRender)) {
                setDataRender(datarRender)
            }
            setIsLoading(false)
        }

    }, [memoryUsage])

    React.useEffect(() => {

    }, [])

    React.useEffect(() => {

        if (sum > 0) {
            const dataOption = {
                "name": "memory_usage",
                "size": sum,
                "value": sum,
                "children": dataRender
            }

            const sortedData = dataOption.children.sort((a, b) => b.value - a.value);
            const top10Data = sortedData.slice(0, 9);
            const otherCategory = {
                "name": `...`,
                "size": sortedData[9].size,
                "value": sortedData[9].value
            };
            const treemapOption: echarts.EChartsOption = {
                tooltip: {
                    position: 'right',
                    formatter: function (params) {
                        if (params.name === `...`) {
                            return `${dataOption.children.length - 9} others`;
                        }
                        return `${params.name}: ${params.value} GB`;
                    },
                },
                series: [
                    {
                        type: 'treemap',
                        id: 'echarts-package-size',
                        animationDurationUpdate: 1000,
                        roam: false,
                        nodeClick: undefined,
                        data: [...top10Data, otherCategory],
                        universalTransition: true,
                        label: {
                            show: true,
                            formatter: function (params) {
                                if (params.name === '...') {
                                    return `${params.name}`
                                }
                                return `${params.name}\n${params.value}GB`;
                            },
                            fontSize: '16px'
                        },
                        breadcrumb: {
                            show: false
                        },

                        width: '100%',
                        height: '100%'
                    }
                ]
            };

            const sunburstOption: echarts.EChartsOption = {
                series: [
                    {
                        type: 'sunburst',
                        id: 'echarts-package-size',
                        radius: ['20%', '90%'],
                        animationDurationUpdate: 1000,
                        nodeClick: undefined,
                        data: dataOption.children,
                        universalTransition: true,
                        itemStyle: {
                            borderWidth: 1,
                            borderColor: 'rgba(255,255,255,.5)'
                        },
                        label: {
                            show: false
                        }
                    }
                ]
            };
            let currentOption = treemapOption;
            // setInterval(function () {
            //     currentOption =
            //         currentOption === treemapOption ? sunburstOption : treemapOption;
            //     setOptions(currentOption)
            // }, 3000);
            setOptions(treemapOption)
        }


    }, [dataRender, sum])






    return (

        <Box pt="0.5rem" borderTop={'1px solid #CCCCCC'} style={{ width: '100%', height: '200px' }} >
            {options && memoryUsage.columns.length && !isLoading ? (
                <ReactECharts option={options} />

            ) : (<Loader />)}
        </Box>

    )
}

export default MemoryUsage