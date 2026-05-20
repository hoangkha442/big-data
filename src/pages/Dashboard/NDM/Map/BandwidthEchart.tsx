import React, { useEffect } from 'react';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { EChartsOption } from 'echarts';
import ReactECharts from '@pigdata/components/Chart/ChartVN';
import { Loader } from 'rsuite';
import { ITable } from '@pigdata/util/Search';
import { formatDate } from '@pigdata/util/CountFieldType';
import { signal, effect } from '@preact/signals-react';

type Props = {}

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['BandwidthEchart'];
const themeState = (state: rootState) => state.theme.theme;

const selectData = createSelector(
    [selectTables, isloadingTable, themeState],
    (tables, loading, theme) => ({
        rawData: tables['BandwidthEchart'],
        loadingState: loading,
        theme: theme,
    })
);

const isLoading = signal(false)
const option = signal<EChartsOption>(null);
const originalData = signal<ITable>(null)

const BandwidthEchart = (props: Props) => {
    const { rawData, loadingState, theme } = useSelector(selectData);

    effect(() => {
        if (loadingState === true && !isLoading) {
            isLoading.value = true
        }
    });

    effect(() => {
        if (rawData !== originalData && rawData && rawData.columns.length > 0) {
            const timeAxis = rawData.columns[0].map(dateTime => dateTime.slice(0, 10))
            const bandWidthInUsage = rawData.columns[1].map(number => {
                const parsedNumber = parseFloat(number);
                return parsedNumber.toFixed(2)
            });
            const bandWidthOutUsage = rawData.columns[2].map(number => {
                const parsedNumber = parseFloat(number);
                return parsedNumber.toFixed(2)
            });

            const currentOption: EChartsOption = {
                color: ['#37A2FF', '#80FFA5'],
                tooltip: {
                    trigger: 'axis'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                toolbox: {
                    feature: {
                        saveAsImage: { show: true },
                    }
                },
                legend: {
                    data: ['InUsage', 'OutUsage'],
                    lineStyle: {
                        width: 0
                    },
                    top: '8%',
                    itemHeight: 10,
                    itemWidth: 10
                },
                dataZoom: [
                    {
                        type: 'inside',
                    },
                ],
                xAxis: {
                    type: 'category',
                    data: timeAxis,
                    axisLabel: {
                        color: theme === 'dark' ? '#FFFFFF' : '#000000',
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        color: theme === 'dark' ? '#FFFFFF' : '#000000',
                    }
                },
                series: [
                    {
                        name: 'InUsage',
                        type: 'line',
                        stack: 'Total',
                        data: bandWidthInUsage,
                        smooth: true,
                        emphasis: {
                            focus: 'series'
                        },
                    },
                    {
                        name: 'OutUsage',
                        type: 'line',
                        stack: 'Total',
                        data: bandWidthOutUsage,
                        smooth: true,
                        emphasis: {
                            focus: 'series'
                        },
                    },

                ]
            }
            option.value = currentOption;
            isLoading.value = false;
        } else {
            isLoading.value = false;
        }

    })



    return (
        <div>
            <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Bandwidth Utilization</div>

            {option.value && !isLoading.value ? (
                <div style={{ height: '40vh', width: '100%' }}>
                    <ReactECharts option={option.value} trans={true} />
                </div>
            ) : (
                <Loader content="Waiting for data" />
            )}
        </div>
    )
}

export default BandwidthEchart