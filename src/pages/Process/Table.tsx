/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import dayjs from "dayjs";
import {
    Table,
    TableColumnsType,
    TableProps,
    Spin
} from "antd";
import { LoadingOutlined } from '@ant-design/icons';
import GaugePercentage from "@pigdata/components/GaugePercentage";
import { TEXT_COLOR_BLACK, TEXT_COLOR_WHITE, THEME_COLOR_GREEN_1 } from "@pigdata/constants/ThemeConstant";
import NoData from "@pigdata/components/NoData/NoData";
import { createSelector } from "@reduxjs/toolkit";
import { rootState } from "@pigdata/store/store";
import { useSelector } from "react-redux";

interface DataType {
    created_ago: Date;
    full_command: string;
    hostName: string;
    pid: number;
    total_cpu: number;
    total_rss_memory: number;
    user_name: string;
}

const time = (state: rootState) => state.time.time;
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([time, themeState], (time, theme) => ({
    time,
    theme,
}));

const ProcessTable = () => {
    const { time, theme } = useSelector(selectData);
    const auth = useAuth();
    const [loading, setLoading] = useState(true)
    const [data, setData] = useState([]);


    useEffect(() => {
        const fetchData = async () => {
            const fetchedData = await auth.fetchData({
                path: '/api/v1/collector/process/table-dashboard',
                host: '*',
                // limit: '100',
                time: "20d",
            })
            console.log('fetchedData', fetchedData.result)
            const keyData = fetchedData.result.map((item, index) => {
                return {
                    key: `${item.hostName}-${index}`,
                    created_ago: item.created_ago,
                    full_command: item.full_command,
                    hostName: item.hostName,
                    pid: item.pid,
                    total_cpu: item.total_cpu,
                    total_rss_memory: item.total_rss_memory,
                    'user.name': item['user.name']
                }
            })
            setData(keyData);
            setLoading(false);
        };
        fetchData();
    }, [])

    const columns: TableColumnsType<DataType> = [
        {
            title: "PROCESS",
            dataIndex: "full_command",
            align: "center",
        },
        {
            title: "USERNAME",
            dataIndex: "user.name",
            align: "center",
        },
        {
            title: "PID",
            dataIndex: "pid",
            width: "12%",
            align: "center",
            sorter: (a, b) => a.pid - b.pid,
        },
        {
            title: "TOTAL CPU %",
            dataIndex: "total_cpu",
            width: "12%",
            align: "center",
            sorter: (a, b) => a.total_cpu - b.total_cpu,
            render(value, record) {
                return (
                    <GaugePercentage percent={record.total_cpu}
                        radius={"6px"}
                        colorFill="#006dff"
                        content={`${Number(
                            record.total_cpu
                        ).toFixed()}`} />
                )
            },
        },
        {
            title: "RSS MEMORY",
            dataIndex: "total_rss_memory",
            width: "12%",
            align: "center",
            sorter: (a, b) => a.total_rss_memory - b.total_rss_memory,
            render(value, record) {
                return (
                    <GaugePercentage
                        percent={record.total_rss_memory / 12000000000}
                        colorFill="#006dff"
                        radius={"6px"}
                        content={`${Number(
                            record.total_rss_memory * 0.000001
                        ).toFixed()}MiB`}
                    />
                );
            },
        },
        {
            title: "STARTED(AGO)",
            dataIndex: "created_ago",
            align: "center",
            render(item) {
                return (
                    <div>
                        {dayjs(item).format('DD/MM/YYYY')}
                    </div>
                )
            }
        },
    ];

    const onChange: TableProps<DataType>["onChange"] = (
        pagination,
        filters,
        sorter,
        extra
    ) => {
        console.log("params", pagination, filters, sorter, extra);
    };

    return (
        <div className="w-full  p-4">
            <Table
                columns={columns}
                dataSource={data}
                onChange={onChange}
                pagination={{ pageSize: 9 }}
                size="middle"
                locale={{
                    emptyText() {
                        return (
                            <NoData
                                style={{
                                    backgroundColor:
                                        theme === "dark" ? "#000000" : "transparent",
                                    color:
                                        theme === "dark" ? TEXT_COLOR_WHITE : TEXT_COLOR_BLACK,
                                    fontSize: "1.2rem",
                                    fontWeight: 500,
                                }}
                            />
                        );
                    },
                }}
                loading={{
                    indicator: <Spin
                        indicator={<LoadingOutlined spin />}
                        style={{ color: THEME_COLOR_GREEN_1 }}
                        size="large"
                    />,
                    spinning: loading
                }}
            />
        </div>

    );
};

export default ProcessTable;
