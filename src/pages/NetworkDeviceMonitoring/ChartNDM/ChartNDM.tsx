import { CaretDownOutlined } from "@ant-design/icons";
import CustomCharts from "@pigdata/components/CustomCharts";
import {
  DEFAULT_TAG_COLOR,
  TEXT_COLOR_WHITE,
  THEME_COLOR_BLACK_1,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_GREEN_6,
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { ConfigProvider, Select, SelectProps } from "antd";
import dayjs from "dayjs";
import { connect } from "echarts";
import { EChartsOption } from "echarts/types/dist/shared.js";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

const timeState = (state: rootState) => state.time.time;
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([timeState, themeState], (time, theme) => ({
  time,
  theme,
}));

const options: SelectProps[] = [
  { value: "InBound Bandwidth" },
  { value: "OutBound Bandwidth" },
];
const ChartNDM = () => {
  const { time, theme } = useSelector(selectData);
  const fetchData = useAuth();

  //useState
  const [chartName, setChartName] = useState<string>("InBound Bandwidth");
  const [outBound, setOutBound] = useState<any[]>([]);
  const [inBound, setInBound] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  //function
  const handleChange = (value: string) => {
    setChartName(value);
  };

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
        path: "/api/v1/collector/ndm/bandwidth-out",
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          setOutBound(data.result);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      });

    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/bandwidth-in",
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          setInBound(data.result);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      });
  }, [time]);

  //other
  const optionInBound: EChartsOption = {
    xAxis: {
      type: "category",

      data:
        inBound?.length > 0
          ? formatTime(inBound)
          : createTimeSeries(3, 15).map((item) => {
              return dayjs(item).format("HH:mm");
            }),
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      axisLabel: {
        color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_6,
      },
      axisLine: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_6,
        },
      },
    },
    yAxis: {
      type: "value",
      min: inBound?.length > 0 ? null : 0,
      max: inBound?.length > 0 ? null : 150,

      splitLine: {
        lineStyle: {
          color: THEME_COLOR_WHITE_1, // Customize grid line color
        },
      },
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      axisLabel: {
        color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_BLACK_1,
      },
    },
    series: inBound?.flatMap((item) => {
      const checkKey = Object.keys(item).filter(
        (key) => key !== "_time" && key !== "_span" && key !== "_spandays"
      );

      if (checkKey?.length > 0) {
        return checkKey.map((key) => ({
          name: key,
          type: "line",
          data: inBound?.map((item) => item[key]),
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
            theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      valueFormatter: (value: number) => `${Number(value).toFixed(2)}`,
    },
  };

  const optionOutBound: EChartsOption = {
    xAxis: {
      type: "category",

      data:
        outBound?.length > 0
          ? formatTime(outBound)
          : createTimeSeries(3, 15).map((item) => {
              return dayjs(item).format("HH:mm");
            }),
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      axisLabel: {
        color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_6,
      },
      axisLine: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_6,
        },
      },
    },
    yAxis: {
      type: "value",
      min: outBound?.length > 0 ? null : 0,
      max: outBound?.length > 0 ? null : 150,

      splitLine: {
        lineStyle: {
          color: THEME_COLOR_WHITE_1, // Customize grid line color
        },
      },
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      axisLabel: {
        color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_BLACK_1,
      },
    },
    series: outBound?.flatMap((item) => {
      const checkKey = Object.keys(item).filter(
        (key) => key !== "_time" && key !== "_span" && key !== "_spandays"
      );

      if (checkKey?.length > 0) {
        return checkKey.map((key) => ({
          name: key,
          type: "line",
          data: outBound?.map((item) => item[key]),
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
            theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
      valueFormatter: (value: number) => `${Number(value).toFixed(2)}`,
    },
  };

  return (
    <div
      style={{
        marginBottom: 18,
        border: "1px solid #045900",
        borderRadius: 9,
        padding: 9,
        width: "100%",
      }}
    >
      <ConfigProvider
        wave={{ disabled: true }}
        theme={{
          components: {
            Select: {
              // selectorBg: theme === "dark" ? "#017480" : "red",
              colorText: theme === "dark" && TEXT_COLOR_WHITE,
              optionSelectedBg: theme === "dark" && DEFAULT_TAG_COLOR,
              colorTextDisabled: theme === "dark" && TEXT_COLOR_WHITE,
              optionActiveBg: theme === "dark" && DEFAULT_TAG_COLOR,
            },
          },
        }}
      >
        <Select
          defaultValue={chartName}
          onChange={handleChange}
          options={options}
          suffixIcon={<CaretDownOutlined />}
          dropdownStyle={{
            borderRadius: "0px",
            width: "auto",
            backgroundColor: theme === "dark" && "#95d2ce",
          }}
          style={{ backgroundColor: "unset", border: "unset" }}
          bordered={false}
        />
      </ConfigProvider>
      <CustomCharts
        data={chartName === "InBound Bandwidth" ? inBound : outBound}
        chartOption={
          chartName === "InBound Bandwidth" ? optionInBound : optionOutBound
        }
        style={{ minWidth: 1380 }}
        linkChart={false}
      />
    </div>
  );
};

export default ChartNDM;
