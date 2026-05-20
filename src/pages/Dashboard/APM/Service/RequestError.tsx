/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from 'react';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { EChartsOption } from 'echarts';
import ReactECharts from '@pigdata/components/Chart/ChartVN';
import { Spin } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { THEME_COLOR_GREEN_1 } from '@pigdata/constants/ThemeConstant';
import dayjs from 'dayjs';


type Props = {
    name: string;
};

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['RequestChart'];
const themeState = (state: rootState) => state.theme.theme;
const isSearchClicked = (state: rootState) => state.searchClick.searchClick;
const timeRange = (state: rootState) => state.time.time

const selectData = createSelector(
    [selectTables, isloadingTable, themeState, isSearchClicked, timeRange],
    (tables, loading, theme, searchClick: boolean, time) => ({
        rawData: tables['RequestChart'],
        loadingState: loading,
        theme: theme,
        searchClick,
        time
    })
);



const RequestError = ({ name }: Props) => {
    const { theme, time, searchClick, loadingState } = useSelector(selectData);
    const [data, setData] = useState([]) as any;

    const [loading, setLoading] = useState(false);
    const auth = useAuth();


    useEffect(() => {
        setLoading(true)
        auth.fetchData({
            path: '/api/v1/collector/apm/service-request-error',
            limit: '100',
            time: '7d',
            Service: name
        })
            .then((data) => {
                setData(data.result);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setLoading(false);
            });

    }, [name, time])


    const xAisData = data?.map(item => dayjs(item['_time']).format('DD/MM'));
    const ErrorData = data?.map(item => item['Error'])
    const HitData = data?.map(item => item['Hit'])

    const currentOption: EChartsOption = {
        title: {
            text: 'Total Requests',
            textStyle: {
                fontFamily: 'Roboto',
                fontSize: '14px',
                color: theme === 'dark' ? '#FFFFFF' : '#242424',
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        toolbox: {
            feature: {
                magicType: { show: true, type: ['line', 'bar'] },
                saveAsImage: { show: true }
            }
        },
        dataZoom: [
            {
                type: 'inside',
            },
        ],
        grid: {
            left: '1%',
            right: '7%',
            bottom: '3%',
            containLabel: true,
        },
        xAxis: {
            type: 'category',
            data: xAisData,
            axisLabel: {
                color: theme === 'dark' ? '#FFFFFF' : '#242424',

            },
            axisLine: {
                show: true,
                lineStyle: {
                    color: theme === 'dark' ? '#FFFFFF' : '#242424'
                }
            },
            nameTextStyle: {
                color: theme === 'dark' ? '#FFFFFF' : '#242424',
            },
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: theme === 'dark' ? '#FFFFFF' : '#242424',
            },
            axisLine: {
                show: true,
                lineStyle: {
                    color: theme === 'dark' ? '#FFFFFF' : '#242424'
                }
            },
            nameTextStyle: {
                color: theme === 'dark' ? '#FFFFFF' : '#242424',
            },
        },
        series: [
            {
                data: ErrorData,
                type: 'line',
                emphasis: {
                    focus: 'series',
                },
                color: '#fa6e64'

            }, {
                data: HitData,
                type: 'line',
                emphasis: {
                    focus: 'series',
                },
                color: '#16cc62'

            }
        ]
    }


    return (
        <div style={{ height: '40vh', width: '100%' }}>
            {loading ? (
                <Spin indicator={<LoadingOutlined spin />} style={{ display: 'flex', justifyContent: 'center', color: THEME_COLOR_GREEN_1 }} />
            ) : (
                <ReactECharts option={currentOption} trans={true} loading={loading} />
            )}
        </div>
    );
};

export default RequestError;
