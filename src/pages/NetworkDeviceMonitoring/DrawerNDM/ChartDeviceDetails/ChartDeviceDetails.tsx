import { LoadingOutlined } from "@ant-design/icons";
import CustomCharts from "@pigdata/components/CustomCharts";
import {
  THEME_COLOR_BLACK_1,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_GREEN_6,
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { Spin, Typography } from "antd";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface Props {
  deviceDetail?: string;
}

interface AvgBandwidthData {
  _span: number;
  _spandays: number;
  _time: Date;
  "snmp.ifBandwidthInUsage32.rate": number;
  "snmp.ifBandwidthOutUsage32.rate": number;
}

interface InterfaceErrorData {
  _span: number;
  _spandays: number;
  _time: Date;
  "avg(value)": number;
}

interface DiscardsData {
  _span: number;
  _spandays: number;
  _time: Date;
  "snmp.ifInDiscards": number;
  "snmp.ifOutDiscards": number;
}

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const ChartDeviceDetails: React.FC<Props> = ({ deviceDetail }): JSX.Element => {
  console.log("deviceDetail", deviceDetail);
  const fetchData = useAuth();
  const { theme, time } = useSelector(selectData);

  //useState
  const [avgBandwidth, setAvgBandwidth] = useState<AvgBandwidthData[]>([]);
  const [interfaceError, setInterfaceError] = useState<InterfaceErrorData[]>(
    []
  );
  const [discard, setDiscard] = useState<DiscardsData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  console.log("isLoading", isLoading);

  //other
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

  //useEffect
  useEffect(() => {
    setIsLoading(true);
    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/interface-error",
        Device: deviceDetail,
        time: "90d",
      })
      .then((data: any) => {
        console.log("data", data);
        if (data.result) {
          setInterfaceError(data.result);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/discard",
        Device: deviceDetail,
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          setDiscard(data.result);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/bandwidth-usage",
        Device: deviceDetail,
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          setAvgBandwidth(data.result);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      });
  }, [time, deviceDetail]);

  useEffect(() => {
    if (
      discard.length > 0 ||
      interfaceError.length > 0 ||
      avgBandwidth.length > 0
    ) {
      setIsLoading(false);
    }

    setTimeout(() => {
      setIsLoading(false);
    }, 9000);
  }, [discard, interfaceError, avgBandwidth]);
  return (
    <div style={{ padding: 9 }}>
      <Typography
        style={{
          fontSize: "1rem",
          textTransform: "uppercase",
          fontWeight: 600,
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : "#27272790",
          marginBottom:9
          
        }}
      >
        GRAPHS
      </Typography>

      {isLoading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Spin
            indicator={<LoadingOutlined spin />}
            style={{ color: theme === "dark" ? THEME_COLOR_GREEN_4 : THEME_COLOR_GREEN_1 }}
            size="large"
          />
        </div>
      ) : (
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: "33%",
              backgroundColor:
                theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
              borderRadius: "3px",
            }}
          >
            <CustomCharts
              linkChart={true}
              chartOption={{
                title: {
                  text: "Bandwidth Utillzation",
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
                    avgBandwidth?.length > 0
                      ? formatTime(avgBandwidth)
                      : createTimeSeries(3, 15).map((item) => {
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
                  min: avgBandwidth?.length > 0 ? null : 0,
                  max: avgBandwidth?.length > 0 ? null : 150,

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
                    name: "InBound",
                    type: "line",
                    data: avgBandwidth?.map((item) =>
                      Number(item["snmp.ifBandwidthInUsage32.rate"]).toFixed(2)
                    ),
                    stack: "Total",
                    areaStyle: {},
                    emphasis: {
                      focus: "series",
                    },
                  },
                  {
                    name: "OutBound",
                    type: "line",
                    data: avgBandwidth?.map((item) =>
                      Number(item["snmp.ifBandwidthOutUsage32.rate"]).toFixed(2)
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
              data={avgBandwidth}
            />
          </div>
          <div
            style={{
              width: "33%",
              backgroundColor:
                theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
              borderRadius: "3px",
            }}
          >
            <CustomCharts
              chartOption={{
                title: {
                  text: "Interface Error",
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
                    interfaceError?.length > 0
                      ? formatTime(interfaceError)
                      : createTimeSeries(3, 15).map((item) => {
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
                  min: interfaceError?.length > 0 ? null : 0,
                  max: interfaceError?.length > 0 ? null : 150,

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
                    name: "Errors",
                    type: "line",
                    data: interfaceError?.map((item) =>
                      Number(item["avg(value)"]).toFixed(2)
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
              data={interfaceError}
            />
          </div>
          <div
            style={{
              width: "33%",
              backgroundColor:
                theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
              borderRadius: "3px",
            }}
          >
            <CustomCharts
              chartOption={{
                title: {
                  text: "Discard",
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
                    discard?.length > 0
                      ? formatTime(discard)
                      : createTimeSeries(3, 15).map((item) => {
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
                  min: discard?.length > 0 ? null : 0,
                  max: discard?.length > 0 ? null : 150,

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
                    name: "Errors",
                    type: "line",
                    data: interfaceError?.map((item) =>
                      Number(item["avg(value)"]).toFixed(2)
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
              data={discard}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartDeviceDetails;
