import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import dayjs from "dayjs";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import ReactEChartsCore from "echarts-for-react/lib/core";
import { EChartsOption, EChartsType } from "echarts/types/dist/shared.js";
// Import the echarts core module, which provides the necessary interfaces for using echarts.
import * as echarts from "echarts/core";
// Import charts, all with Chart suffix
import {
  LineChart,
  // BarChart,
  // PieChart,
  // ScatterChart,
  // RadarChart,
  // MapChart,
  // TreeChart,
  // TreemapChart,
  // GraphChart,
  // GaugeChart,
  // FunnelChart,
  // ParallelChart,
  // SankeyChart,
  // BoxplotChart,
  // CandlestickChart,
  // EffectScatterChart,
  // LinesChart,
  // HeatmapChart,
  // PictorialBarChart,
  // ThemeRiverChart,
  // SunburstChart,
  // CustomChart,
} from "echarts/charts";
// import components, all suffixed with Component
import {
  // GridSimpleComponent,
  GridComponent,
  // PolarComponent,
  // RadarComponent,
  // GeoComponent,
  // SingleAxisComponent,
  // ParallelComponent,
  // CalendarComponent,
  // GraphicComponent,
  // ToolboxComponent,
  TooltipComponent,
  // AxisPointerComponent,
  // BrushComponent,
  TitleComponent,
  // TimelineComponent,
  // MarkPointComponent,
  // MarkLineComponent,
  // MarkAreaComponent,
  // LegendComponent,
  // LegendScrollComponent,
  // LegendPlainComponent,
  // DataZoomComponent,
  //   DataZoomInsideComponent,
  // DataZoomSliderComponent,
  // VisualMapComponent,
  // VisualMapContinuousComponent,
  // VisualMapPiecewiseComponent,
  // AriaComponent,
  // TransformComponent,
  DatasetComponent,
} from "echarts/components";
// Import renderer, note that introducing the CanvasRenderer or SVGRenderer is a required step
import {
  CanvasRenderer,
  // SVGRenderer,
} from "echarts/renderers";
import { connect } from "echarts/lib/echarts";
import { THEME_COLOR_GREEN_5, THEME_COLOR_WHITE_2 } from "@pigdata/constants/ThemeConstant";

echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LineChart,
  CanvasRenderer,
  DatasetComponent,
]);

interface DataChart {
  _time: Date;
  result: number;
}

interface Props {
  typeChart?: any;
}

const timeRange = (state: rootState) => state.time.time;
const theme = (state:rootState) => state.theme.theme;
const selectData = createSelector([timeRange, theme], (time, theme) => ({ time, theme }));

const Established = ({ typeChart }: Props) => {
  const { time, theme } = useSelector(selectData);


  //useState
  const fetchData = useAuth();
  const [dataChart, setDataChart] = useState<DataChart[]>([]);
  const [loading, setLoading] = useState<boolean>(true);


  //other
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

  const loadingOption = {
    text: 'Waiting for data',
    color: theme === 'dark' ? THEME_COLOR_WHITE_2 : THEME_COLOR_GREEN_5,
    textColor: theme === 'dark' ? THEME_COLOR_WHITE_2 : '#000',
    maskColor: theme === 'dark' ? 'rgba(15, 102, 99, 0.8)' : 'rgba(222,222,222,0.8)',
    zlevel: 0,

    // Font size. Available since `v4.8.0`.
    fontSize: 12,
    // Show an animated "spinner" or not. Available since `v4.8.0`.
    showSpinner: true,
    // Radius of the "spinner". Available since `v4.8.0`.
    spinnerRadius: 10,
    // Line width of the "spinner". Available since `v4.8.0`.
    lineWidth: 5,
    // Font thick weight. Available since `v5.0.1`.
    fontWeight: 'normal',
    // Font style. Available since `v5.0.1`.
    fontStyle: 'normal',
    // Font family. Available since `v5.0.1`.
    fontFamily: 'sans-serif'
  }


  //useEffect
  useEffect(() => {
    if (time) {
      setLoading(true);
    }
    fetchData
      .fetchData({
        path: "/api/v1/collector/network/established-connections",
        host: "*",
        time: time,
      })
      .then((res) => {
        setDataChart(res.result);
        setLoading(false);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, [time]);
  const options: EChartsOption = {
    backgroundColor: theme === "dark" && {
      type: "radial",
      x: 0.3,
      y: 0.6,
      r: 0.9,
      colorStops: [
        {
          offset: 0,
          color: "transparent",
        },
        {
          offset: 1,
          color: "transparent",
        },
      ],
    },
    dataZoom: [
      // Define dataZoom configuration
      {
        // Inside dataZoom component
        type: "inside", // Place the zoom slider inside the chart area
        start: 0, // Starting position of the zoom window (0% initially)
        end: 100, // Ending position of the zoom window (50% initially)
      },
      {
        // Slider dataZoom component for horizontal zooming
        type: "inside",

        xAxisIndex: [0], // Apply to the first x-axis
        start: 0, // Starting position (0% initially)
        end: 100, // Ending position (50% initially)
      },
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor:theme === "dark" && "red",
        },
      },
    },
    valueFormatter: (value: number) => {
      return `${value} connections/s`;
    },
    xAxis: {
      type: "category",
      data:
        dataChart.length > 0
          ? dataChart.map((item) => {
              return dayjs(item._time).format();
            })
          : timeSeries.map((item) => {
              return dayjs(item).format("HH:mm");
            }),
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? "#ff7070" : "#02464f",
        },
      },
    },
    yAxis: {
      type: "value",
      min: dataChart.length > 0 ? null : 0,
      max: dataChart.length > 0 ? null : 150,

      splitLine: {
        lineStyle: {
          color: "#272727", // Customize grid line color
        },
      },
      axisPointer: {
        lineStyle: {
          color: theme === "dark" ? "#ff7070" : "#02464f",
        },
      },
    },
    series: [
      {
        data: dataChart?.map((item) => Number(item.result).toFixed(2)),
        type: typeChart && typeChart !== "area" ? typeChart : "line",
        areaStyle: typeChart === "area" ? {} : undefined,
      },
    ],
  };
  return (
    <div style={{backgroundColor: theme === "dark" ? "#ededed" : "#ffffff93",}}>
      <ReactEChartsCore
        echarts={echarts}
        option={options}
        showLoading={loading}
        notMerge={true}
        lazyUpdate={true}
        opts={{ renderer: "svg" }}
        onChartReady={(instance) => {
          instance.group = "group1";
          connect("group1");
        }}
        loadingOption={loadingOption}
      />
    </div>
  );
};

export default Established;
