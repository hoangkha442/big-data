import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import dayjs from "dayjs";

import React, { CSSProperties, useEffect, useState } from "react";
import { useSelector } from "react-redux";

import ReactEChartsCore from "echarts-for-react/lib/core";
import { EChartsOption } from "echarts/types/dist/shared.js";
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
import { EChartOption } from "echarts";
import {
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_5,
  THEME_COLOR_GREEN_6,
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_2,
} from "@pigdata/constants/ThemeConstant";
import MyLoading from "../MyLoading";
import { EChartsInstance } from "echarts-for-react/lib/types";

echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LineChart,
  CanvasRenderer,
  DatasetComponent,
]);

interface Props<T> {
  data?: T[];
  chartOption?: EChartsOption;
  style?: CSSProperties;
  linkChart?: boolean;
}

const theme = (state: rootState) => state.theme.theme;
const selectData = createSelector([theme], (theme) => ({ theme }));

const CustomCharts: React.FC<Props<any>> = ({
  chartOption,
  data,
  style,
  linkChart,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLink, setIsLink] = useState<boolean>(true);

  const options: EChartsOption = {
    backgroundColor: theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "#ffffff93",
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
          backgroundColor:
            theme === "dark" ? THEME_COLOR_GREEN_7 : THEME_COLOR_GREEN_3,
        },
      },
    },
    
    ...chartOption,
  };

  useEffect(() => {
    setLoading(true);
    if (data?.length > 0) {
      setLoading(false);
    }
    setTimeout(() => {
      setLoading(false);
    }, 6000);
  }, [data]);

  const loadingOption = {
    text: "Waiting for data",
    color: theme === "dark" ? THEME_COLOR_WHITE_2 : THEME_COLOR_GREEN_5,
    textColor: theme === "dark" ? THEME_COLOR_WHITE_2 : "#000",
    maskColor:
      theme === "dark" ? "rgba(15, 102, 99, 0.8)" : "rgba(222,222,222,0.8)",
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
    fontWeight: "normal",
    // Font style. Available since `v5.0.1`.
    fontStyle: "normal",
    // Font family. Available since `v5.0.1`.
    fontFamily: "sans-serif",
  };

  return (
    <ReactEChartsCore
      className="chart-container"
      echarts={echarts}
      option={options}
      showLoading={loading}
      notMerge={true}
      lazyUpdate={true}
      opts={{ renderer: "canvas" }}
      onChartReady={(instance) => {
        if (linkChart) {
          instance.group = "group1";
          connect("group1");
        }
      }}
      style={style}
      loadingOption={loadingOption}
    />
  );
};

export default CustomCharts;
