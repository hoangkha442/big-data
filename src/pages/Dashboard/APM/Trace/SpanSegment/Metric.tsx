import { ButtonBase } from "@mui/material";
import { Radio, Typography } from "antd";
import React, { useEffect, useState } from "react";
import StackedBarChartIcon from "@mui/icons-material/StackedBarChart";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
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
  DataZoomInsideComponent,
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

echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LineChart,
  CanvasRenderer,
  DatasetComponent,
]);
type Props = {};
interface MetricData {
  _span: number;
  _spandays: number;
  _time: Date;
  "system.cpu.user": number;
  "system.cpu.system": number;
  "system.load.1": number;
  "system.load.15": number;
  "system.load.5": number;
}

const timeRange = (state: rootState) => state.time.time;
const selectData = createSelector([timeRange], (time) => ({ time }));

const Metric = (props: Props) => {
  const { time } = useSelector(selectData);
  const fetchData = useAuth();
  const [metricData, SetMetricData] = useState<MetricData[]>([]);
  const [loadingChart, setLoadingChart] = useState<boolean>(true);
  const [sizeChart, setSizeChart] = useState<string>("md");

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/metrics/observe-multi-metric",
        host: "k8s-worker1",
        time: `30d`,
        metric:
          "system.cpu.idle system.cpu.iowait system.cpu.system system.cpu.user system.load.1 system.load.15 system.load.5 system.swap.free system.swap.used",
      })
      .then((data: any) => {
        // Assuming data is a string, set it to the state
        SetMetricData(data.result);
        setLoadingChart(false);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
        // Handle error here
      });
  }, []);

  const perior = metricData.map((item) => dayjs(item._time).format("DD/MM/YY"));

  const cpuUser = metricData.map((item) =>
    Number(item["system.cpu.user"]).toFixed(2)
  );
  const cpuSystem = metricData.map((item) =>
    Number(item["system.cpu.system"]).toFixed(2)
  );
  const systemLoad1 = metricData.map((item) =>
    Number(item["system.load.1"]).toFixed(2)
  );
  const systemLoad15 = metricData.map((item) =>
    Number(item["system.load.15"]).toFixed(2)
  );
  const systemLoad5 = metricData.map((item) =>
    Number(item["system.load.5"]).toFixed(2)
  );

  const optionCpu: EChartsOption = {
    title: {
      text: "CPU usage",
      left: "1%",
    },

    dataZoom: [
      {
        type: "inside",
        start: 0,
        end: 100,
      },
      {
        type: "inside",
        xAxisIndex: [0],
        start: 0,
        end: 100,
      },
    ],

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#283b56",
        },
      },
      valueFormatter(value, dataIndex) {
        return `${value} ms`;
      },
    },
    axisPointer: {
      link: [{ xAxisIndex: "all" }, { yAxisIndex: "all" }],
    },
    xAxis: {
      type: "category",
      data: perior,
      boundaryGap: false,
      axisLine: {
        lineStyle: {
          color: "black",
        },
      },
    },
    yAxis: {
      type: "value",
      axisLine: {
        lineStyle: {
          color: "black",
          type: "dashed",
        },
      },
    },
    series: [
      {
        data: cpuUser,
        type: "bar",

        name: "Usage",
      },
      {
        data: cpuSystem,
        type: "bar",

        name: "user",
      },
    ],
    connect: "1",
  };
  const optionLoad: EChartsOption = {
    title: {
      text: "Load",
      left: "1%",
    },
    dataZoom: [
      {
        type: "inside",
        start: 0,
        end: 100,
      },
      {
        type: "inside",
        xAxisIndex: [0],
        start: 0,
        end: 100,
      },
    ],

    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#283b56",
        },
      },
    },
    axisPointer: {
      link: [{ xAxisIndex: "all" }, { yAxisIndex: "all" }],
    },
    xAxis: {
      type: "category",
      data: perior,
      boundaryGap: false,
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        data: systemLoad1,
        type: "bar",
        name: "Load 1",
      },
      {
        data: systemLoad15,
        type: "bar",
        name: "Load 15",
      },
      {
        data: systemLoad5,
        type: "bar",
        name: "Load 5",
      },
    ],
    connect: "1",
  };
  return (
    <div
      style={{
        backgroundColor: "#fff",
        padding: "12px",
        borderRadius: "12px",
        height: "100%",
        margin: "3px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Typography
          style={{ marginRight: "12px", fontSize: "1rem", fontWeight: 500 }}
        >
          Python Runtime Metrics
        </Typography>
        <ButtonBase
          sx={{
            color: "#0082d4",
            padding: "6px",
            borderRadius: "6px",
            "&:hover": {
              background: "#0082d4",
              color: "#fff",
            },
          }}
        >
          <StackedBarChartIcon />
          Integration DashBoard
        </ButtonBase>
      </div>
      <div
        style={{
          margin: "12px 0",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Typography style={{ fontSize: "1rem", margin: "0 9px" }}>
          Size:
        </Typography>
        <Radio.Group
          value={sizeChart}
          onChange={(e) => setSizeChart(e.target.value)}
        >
          <Radio.Button value="lg">LG</Radio.Button>
          <Radio.Button value="md">MD</Radio.Button>
          <Radio.Button value="sm">SM</Radio.Button>
        </Radio.Group>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          alignItems: "center",
          padding: "0 12px",
          width: "100%",
          gap: "30px",
        }}
      >
        <ReactEChartsCore
          echarts={echarts}
          option={optionCpu}
          showLoading={loadingChart}
          notMerge={true}
          lazyUpdate={true}
          opts={{ renderer: "svg" }}
          onChartReady={(instance) => {
            instance.group = "group1";
            connect("group1");
          }}
          style={{
            width:
              sizeChart === "sm" ? "30%" : sizeChart === "md" ? "45%" : "90%",
          }}
        />
        <ReactEChartsCore
          echarts={echarts}
          option={optionLoad}
          showLoading={loadingChart}
          notMerge={true}
          lazyUpdate={true}
          opts={{ renderer: "svg" }}
          onChartReady={(instance) => {
            instance.group = "group1";
            connect("group1");
          }}
          style={{
            width:
              sizeChart === "sm" ? "30%" : sizeChart === "md" ? "45%" : "90%",
          }}
        />
      </div>
    </div>
  );
};

export default Metric;
