import {
  Collapse,
  ConfigProvider,
  Divider,
  RadioChangeEvent,
  Tag,
  Typography,
  Radio,
} from "antd";
import React, { useEffect, useState } from "react";
import Tags from "./Tags/Tags";

import { ButtonBase } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { rootState } from "@pigdata/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";

import CustomCharts from "@pigdata/components/CustomCharts/CustomCharts";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_BLACK_1,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_6,
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import { ArrowDownOutlined, CaretRightOutlined } from "@ant-design/icons";

type Props = {};

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading["TraceChart"];
const themeState = (state: rootState) => state.theme.theme;
const spanState = (state: rootState) => state.span;
const languageState = (state: rootState) => state.language.selectedLanguage;
const time = (state: rootState) => state.time.time;
const selectData = createSelector(
  [selectTables, isloadingTable, themeState, spanState, languageState, time],
  (tables, loading, theme, span, language, time) => ({
    rawData: tables["TraceChart"],
    loadingState: loading,
    theme: theme,
    rawDataType: tables["TypeService"],
    span,
    language,
    time,
  })
);

interface CpuDataChartType {
  "system.cpu.idle": number;
  "system.cpu.iowait": number;
  "system.cpu.system": number;
  "system.cpu.user": number;
  _time: Date;
}

interface LoadDataChartType {
  "system.load.1": number;
  "system.load.5": number;
  "system.load.15": number;
  _time: Date;
}

interface SwapDataChartType {
  "system.swap.free": number;
  "system.swap.used": number;
  _time: Date;
}

interface MemoryBreakdownType {
  "system.mem.usable": number;
  "system.mem.total": number;
  _time: Date;
}

interface TrafficType {
  "system.net.bytes_rcvd": number;
  "system.net.bytes_sent": number;
  _time: Date;
}

interface DiskLatencyType {
  "system.io.await": number;
  _time: Date;
}
interface ObserverMultiMetricType {
  "system.cpu.idle": number;
  "system.cpu.iowait": number;
  "system.cpu.system": number;
  "system.cpu.user": number;
  "system.load.1": number;
  "system.load.5": number;
  "system.load.15": number;
  "system.swap.free": number;
  "system.swap.used": number;
  _time: Date;
}

interface ObserverLatestMetricType {
  "system.mem.usable": number;
  "system.mem.total": number;
  "system.net.bytes_rcvd": number;
  "system.net.bytes_sent": number;
  _time: Date;
}

const options = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
];
const Infrastructure = (props: Props) => {
  const { rawData, loadingState, theme, rawDataType, span, language, time } =
    useSelector(selectData);
  const navigate = useNavigate();
  // useState
  const fetchData = useAuth();
  const [cpuChart, setCpuChart] = useState<CpuDataChartType[]>();
  const [loadChart, setLoadChart] = useState<LoadDataChartType[]>();
  const [swapChart, setSwapChart] = useState<SwapDataChartType[]>();

  const [memoryBreakdownChart, setMemoryBreakdownChart] =
    useState<MemoryBreakdownType[]>();
  const [trafficChart, setTrafficChart] = useState<TrafficType[]>();

  const [diskUsageChart, setDiskUsageChart] = useState<any[]>();

  const [diskLatencyChart, setDiskLatencyChart] = useState<[]>();

  const [size, setSize] = useState<string>("md");

  // function

  const handleChangeSize = ({ target: { value } }: RadioChangeEvent) => {
    setSize(value);
  };

  if (diskUsageChart?.length > 0) {
    const last = new Date(
      diskUsageChart[diskUsageChart?.length - 1]._time
    ).getTime();
    const first = new Date(diskUsageChart[0]?._time).getTime();
  }

  const formatTime = (data: any[]) => {
    const formattedTime: string[] = [];
    if (data?.length > 0) {
      const last = new Date(data[data?.length - 1]._time).getTime();
      const first = new Date(data[0]?._time).getTime();
      const period = last - first;
      {
        period < 86400000
          ? data?.map((item) =>
              formattedTime.push(dayjs(item._time).format("hh:mm"))
            )
          : period < 259200000
          ? data?.map((item) =>
              formattedTime.push(dayjs(item._time).format("dd-hh:mm"))
            )
          : data?.map((item) =>
              formattedTime.push(dayjs(item._time).format("DD/MM"))
            );
      }
    }
    return formattedTime;
  };

  //

  const createTimeSeries = (
    intervalMinutes: number,
    durationMinutes: number
  ): string[] => {
    const now = dayjs();
    const startTime = now.subtract(durationMinutes, "minute");
    const timeSeries: string[] = [];

    for (
      let time = startTime;
      time.isBefore(now);
      time = time.add(intervalMinutes, "minute")
    ) {
      timeSeries.push(time.format());
    }

    return timeSeries;
  };
  const timeSeries = createTimeSeries(3, 15);

  // useEffect

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/metrics/observe-multi-metric",
        host: "*",
        time: time,
        metric:
          "system.cpu.idle system.cpu.iowait system.cpu.system system.cpu.user system.load.1 system.load.15 system.load.5 system.swap.free system.swap.used",
      })
      .then((res: any) => {
        const cpu = res?.result.map((item: ObserverMultiMetricType) => ({
          "system.cpu.idle": item["system.cpu.idle"],
          "system.cpu.iowait": item["system.cpu.iowait"],
          "system.cpu.system": item["system.cpu.system"],
          "system.cpu.user": item["system.cpu.user"],
          _time: item._time,
        }));
        const load = res?.result.map((item: ObserverMultiMetricType) => ({
          "system.load.1": item["system.load.1"],
          "system.load.5": item["system.load.5"],
          "system.load.15": item["system.load.15"],
          _time: item._time,
        }));
        const swap = res?.result.map((item: ObserverMultiMetricType) => ({
          "system.swap.free": item["system.swap.free"],
          "system.swap.used": item["system.swap.used"],
          _time: item._time,
        }));
        setCpuChart(cpu);
        setLoadChart(load);
        setSwapChart(swap);
      })
      .catch((err) => {
        console.log("err", err);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/metrics/observe-latest-metric",
        host: "*",
        time: time,
        metric:
          "system.mem.usable system.mem.total system.net.bytes_rcvd system.net.bytes_sent",
      })
      .then((res: any) => {
        const memBreakdown = res?.result.map(
          (item: ObserverLatestMetricType) => ({
            "system.mem.usable": item["system.mem.usable"],
            "system.mem.total": item["system.mem.total"],
            _time: item._time,
          })
        );
        const traffic = res?.result.map((item: ObserverLatestMetricType) => ({
          "system.net.bytes_rcvd": item["system.net.bytes_rcvd"],
          "system.net.bytes_sent": item["system.net.bytes_sent"],
          _time: item._time,
        }));
        setMemoryBreakdownChart(memBreakdown);
        setTrafficChart(traffic);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/metrics/observe-max-metric",
        host: "*",
        time: time,
        metric: "system.disk.in_use",
      })
      .then((res: any) => {
        const diskUsage = res?.result;
        setDiskUsageChart(diskUsage);
      })
      .catch((err) => {
        console.log("err", err);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/metrics/observe-max-metric",
        host: "*",
        time: time,
        metric: "system.io.await",
      })
      .then((res: any) => {
        const diskLatency = res?.result;
        setDiskLatencyChart(diskLatency);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, [time]);

  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            marginLG: 10,
          },
        }}
      >
        <Divider />
      </ConfigProvider>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "93px",
          marginLeft: "20px",
        }}
      >
        <div
          style={{
            color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
          }}
        >
          Host:
        </div>
        <Tag
          style={{
            backgroundColor: theme === "dark" && "#6a6e6e",
            color: theme === "dark" && "#95d2ce",
          }}
        >
          {" "}
          ubuntu
        </Tag>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "50px",
          marginLeft: "20px",
          color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
        }}
      >
        <div>System info:</div>
        <div>
          Platform: GNU/Linux - CPU: Intel(R) Xeon(R) CPU E5-2680 v4 @ 2.40GHz -
          Memory: 12.55G
        </div>
      </div>
      <ConfigProvider
        theme={{
          token: {
            marginLG: 10,
          },
          components: {
            Collapse: {
              contentBg: theme === "dark" ? "#00000099" : "#ffffff",
              colorText: theme === "dark" ? "#ffffff90" : "#000000",
            },
          },
        }}
      >
        <Divider />
        <div
          style={{
            width: "100%",
          }}
        >
          <Collapse
            items={[
              {
                key: "1",
                label: (
                  <div
                    style={{
                      color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
                    }}
                  >
                    Host Tag:
                  </div>
                ),
                children: <Tags />,
              },
            ]}
            expandIcon={({ isActive }) => (
              <CaretRightOutlined
                rotate={isActive ? 90 : 0}
                style={{
                  color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
                }}
              />
            )}
            style={{ backgroundColor: theme === "dark" && THEME_COLOR_GREEN_3 }}
          />
        </div>
      </ConfigProvider>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          marginTop: 18,
        }}
      >
        <Typography
          style={{
            marginRight: "21px",
            fontSize: "1rem",
            fontWeight: 500,
            color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
          }}
        >
          Host Metrics:
        </Typography>{" "}
        <ButtonBase
          sx={{
            padding: "3px 6px",
            borderRadius: "3px",
            color: "#00a4a2",
            fontSize: "0.9rem",
            fontWeight: 500,
            transition: "all 0.3s",
            "&:hover": {
              background: "#95d2ce",
              color: "black",
            },
          }}
          onClick={() => navigate("/imf")}
        >
          View Infrastructure List DashBoard
        </ButtonBase>
      </div>
      <div
        style={{
          marginBottom: 12,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          fontSize: 12,
        }}
      >
        <Typography
          style={{
            marginRight: 12,
            fontSize: 15,
            fontWeight: 600,
            color: theme === "dark" ? "#ffffff90" : TEXT_COLOR_BLACK,
          }}
        >
          Graph Size:
        </Typography>
        <ConfigProvider
          theme={{
            components: {
              Radio: {
                buttonSolidCheckedBg: "#95d2ce",
                buttonSolidCheckedActiveBg: "#95d2ce",
                buttonSolidCheckedColor: "#000000",
                buttonSolidCheckedHoverBg: "#95d2ce",
                colorPrimaryBorder: "#000000",
                colorBgTextHover: "#000000",
                fontSize: 15,
                colorPrimaryHover: "#95d2ce",
                colorPrimaryActive: "#000000",
                colorPrimary: "#95d2ce",
                colorBgContainer: theme === "dark" ? "#6a6e6e" : "#ffffff",
                colorText: theme === "dark" && "#ffffff",
              },
            },
          }}
          wave={{ disabled: true }}
        >
          <Radio.Group
            options={options}
            onChange={handleChangeSize}
            value={size}
            optionType="button"
            buttonStyle="solid"
            size="small"
            style={{ border: "unset" }}
          />
        </ConfigProvider>
      </div>
      <div
        style={{
          height: "auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: size === "lg" ? "center" : "flex-start",
          gap: 9,
        }}
      >
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={cpuChart}
            chartOption={{
              title: {
                text: "CPU Usage (%)",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",
                data:
                  cpuChart?.length > 0
                    ? cpuChart?.map((item) => {
                        return dayjs(item._time).format();
                      })
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: [
                {
                  name: "system.cpu.idle",
                  type: "line",
                  data: cpuChart?.map((item) =>
                    Number(item["system.cpu.idle"]).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                },
                {
                  name: "system.cpu.iowait",
                  type: "line",
                  data: cpuChart?.map((item) =>
                    Number(item["system.cpu.iowait"]).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                },
                {
                  name: "system.cpu.system",
                  type: "line",
                  data: cpuChart?.map((item) =>
                    Number(item["system.cpu.system"]).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                },
                {
                  name: "system.cpu.user",
                  type: "line",
                  data: cpuChart?.map((item) =>
                    Number(item["system.cpu.user"]).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                },
              ],
              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                valueFormatter: (value: number) => `${value} %`,

                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
              },
            }}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={loadChart}
            chartOption={{
              title: {
                text: "Load Averages 1-5-15",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  loadChart?.length > 0
                    ? formatTime(loadChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: [
                {
                  name: "system.load.1",
                  type: "line",
                  data: loadChart?.map((item) =>
                    Number(item["system.load.1"]).toFixed(2)
                  ),
                  showSymbol: false,
                },
                {
                  name: "system.load.5",
                  type: "line",
                  data: loadChart?.map((item) =>
                    Number(item["system.load.5"]).toFixed(2)
                  ),
                  showSymbol: false,
                },
                {
                  name: "system.load.15",
                  type: "line",
                  data: loadChart?.map((item) =>
                    Number(item["system.load.15"]).toFixed(2)
                  ),
                  showSymbol: false,
                },
              ],
              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
              },
            }}
            style={{width:"100%"}}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={swapChart}
            chartOption={{
              title: {
                text: "Available Swap",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  swapChart?.length > 0
                    ? formatTime(swapChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: [
                {
                  name: "system.swap.free",
                  type: "line",
                  data: swapChart?.map((item) =>
                    Number(item["system.swap.free"]).toFixed(2)
                  ),
                  showSymbol: false,
                },
                {
                  name: "system.swap.used",
                  type: "line",
                  data: swapChart?.map((item) =>
                    Number(item["system.swap.used"]).toFixed(2)
                  ),
                  showSymbol: false,
                },
              ],
              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
              },
            }}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={memoryBreakdownChart}
            chartOption={{
              title: {
                text: "Memory breakdown",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  memoryBreakdownChart?.length > 0
                    ? formatTime(memoryBreakdownChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: [
                {
                  name: "system.mem.usable",
                  type: "line",
                  data: memoryBreakdownChart?.map((item) =>
                    Number(item["system.mem.usable"] * 0.001).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                  showSymbol: false,
                },
                {
                  name: "system.mem.total",
                  type: "line",
                  data: memoryBreakdownChart?.map((item) =>
                    Number(item["system.mem.total"] * 0.001).toFixed(2)
                  ),
                  stack: "Total",
                  areaStyle: {},
                  emphasis: {
                    focus: "series",
                  },
                  showSymbol: false,
                },
              ],

              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                valueFormatter: (value: number) => `${value} KiB`,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
              },
            }}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={trafficChart}
            chartOption={{
              title: {
                text: "Network traffic",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  trafficChart?.length > 0
                    ? formatTime(trafficChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: [
                {
                  name: "system.net.bytes_rcvd",
                  type: "line",
                  data: trafficChart?.map((item) =>
                    Number(item["system.net.bytes_rcvd"] * 0.001).toFixed(2)
                  ),
                  showSymbol: false,
                },
                {
                  name: "system.net.bytes_sent",
                  type: "line",
                  data: trafficChart?.map((item) =>
                    Number(item["system.net.bytes_sent"] * 0.001).toFixed(2)
                  ),
                  showSymbol: false,
                },
              ],

              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                valueFormatter: (value: number) => `${value} KiB/s`,
              },
            }}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={diskUsageChart}
            chartOption={{
              title: {
                text: "Disk usage by device (%)",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  diskUsageChart?.length > 0
                    ? formatTime(diskUsageChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: diskUsageChart?.length > 0 ? null : 0,
                max: diskUsageChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: diskUsageChart?.flatMap((item) => {
                const checkKey = Object.keys(item).filter(
                  (key) =>
                    key !== "_time" && key !== "_span" && key !== "_spandays"
                );

                if (checkKey?.length > 0) {
                  return checkKey.map((key) => ({
                    name: key,
                    type: "line",
                    data: diskUsageChart?.map((item) => item[key] * 100),
                  }));
                }
              }),
              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                valueFormatter: (value: number) => `${value}%`,
              },
            }}
          />
        </div>
        <div
          style={{
            width: size === "sm" ? "24.3%" : size === "md" ? "48%" : "99%",
            backgroundColor:
              theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
            borderRadius: "3px",
          }}
        >
          <CustomCharts
            data={diskLatencyChart}
            chartOption={{
              title: {
                text: "Disk latency (by device)",
                top: 15,
                left: 10,
                textStyle: {
                  fontSize: 12,
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
              },
              xAxis: {
                type: "category",

                data:
                  diskLatencyChart?.length > 0
                    ? formatTime(diskLatencyChart)
                    : timeSeries.map((item) => {
                        return dayjs(item).format("HH:mm");
                      }),
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_GREEN_6,
                },
                axisLine: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_WHITE_1
                        : THEME_COLOR_GREEN_6,
                  },
                },
              },
              yAxis: {
                type: "value",
                min: cpuChart?.length > 0 ? null : 0,
                max: cpuChart?.length > 0 ? null : 150,

                splitLine: {
                  lineStyle: {
                    color: THEME_COLOR_WHITE_1, // Customize grid line color
                  },
                },
                axisPointer: {
                  lineStyle: {
                    color:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                axisLabel: {
                  color:
                    theme === "dark"
                      ? THEME_COLOR_WHITE_1
                      : THEME_COLOR_BLACK_1,
                },
              },
              series: diskLatencyChart?.flatMap((item) => {
                const checkKey = Object.keys(item).filter(
                  (key) =>
                    key !== "_time" && key !== "_span" && key !== "_spandays"
                );

                if (checkKey?.length > 0) {
                  return checkKey.map((key) => ({
                    name: key,
                    type: "line",
                    data: diskLatencyChart?.map((item) => item[key]),
                    showSymbol: false,
                  }));
                }
              }),
              tooltip: {
                textStyle: {
                  fontSize: 12,
                },
                show: true,
                renderMode: "auto",
                trigger: "axis",
                padding: 3,
                axisPointer: {
                  type: "cross",
                  label: {
                    backgroundColor:
                      theme === "dark"
                        ? THEME_COLOR_GREEN_7
                        : THEME_COLOR_GREEN_3,
                  },
                },
                valueFormatter: (value: number) => `${value} ms`,
              },
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Infrastructure;
