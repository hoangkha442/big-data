import React, { useEffect } from "react";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { ConfigProvider, Segmented } from "antd";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_5,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_GREEN_7,
} from "@pigdata/constants/ThemeConstant";
import Infor from "./SpanSegment/Infor";
import Infrastructure from "./SpanSegment/Infrastructure";
import Logs from "./SpanSegment/Logs";
import Metric from "./SpanSegment/Metric";
import Network from "./SpanSegment/Network";

import {
  FlamechartDetailView,
  FlamechartDetailViewProps,
} from "@pigdata/components/Chart/FlameChartDetailView";
import { FlamechartFrame } from "@pigdata/components/Chart/lib/flamechart";
import Processes from "./SpanSegment/Processes";
import { SegmentedOptions } from "antd/lib/segmented";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { time } from "echarts";

interface FlameChartProps extends FlamechartDetailViewProps {
  ext?: FlamechartFrame;
}

type SpanDetails = {
  additionalData?: FlameChartProps;
};

const segmentOption = [
  "Info",
  "Infrastructure",
  // "Metrics",
  // "Logs",
  "Network",
  "Processses",
  "StackTrace",
] as const;
type SegmentType = (typeof segmentOption)[number];
const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;

const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme: theme,
  time,
}));

const SpanDetails = ({ additionalData }: SpanDetails) => {
  const { theme, time } = useSelector(selectData);

  const fetchData = useAuth();
  const [segmentSelect, setSegmentSelect] = React.useState<SegmentType>("Info");
  const [logCount, setLogCount] = React.useState<number>(0);

  const SegmentDetail = (segmentOption: SegmentType) => {
    switch (segmentOption) {
      case "Info":
        return <Infor />;
      case "Infrastructure":
        return <Infrastructure />;
      // case "Logs":
      //   return <Logs />;
      // case "Metrics":
      //   return <Metric />;
      case "Network":
        return <Network />;
      case "Processses":
        return <Processes />;
      case "StackTrace":
        return (
          <>
            {additionalData && additionalData.selectedFrame && (
              <FlamechartDetailView
                flamechart={additionalData.flamechart}
                theme={additionalData.theme}
                selectedFrame={additionalData.selectedFrame}
                onSelectFrame={additionalData.onSelectFrame}
                onHoverFrame={additionalData.onHoverFrame}
                onOpenFile={additionalData.onOpenFile}
                // ext={props.ext}
                hoverFrame={additionalData.hoverFrame}
              />
            )}
          </>
        );
      // default: return <Logs />
    }
  };

  const UpdateSpan: SegmentedOptions = segmentOption.map((item) => {
    // if (item === "Logs") {
    //   return {
    //     label: (
    //       <div
    //         style={{
    //           display: "flex",
    //           justifyContent: "flex-start",
    //           alignItems: "center",
    //         }}
    //       >
    //         <div style={{ marginRight: "9px" }}>{item}</div>
    //         <div
    //           style={{
    //             width: 24,
    //             borderRadius: 3,
    //             background: "#FF000009",
    //             fontWeight: 600,
    //           }}
    //         >
    //           {logCount}
    //         </div>
    //       </div>
    //     ),
    //     value: item,
    //   };
    // }
    return {
      label: item,
      value: item,
    };
  });

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/logs/log-summary",
        host: "*",
        time: "30d",
      })
      .then((res) => {
        setLogCount(res.result.length);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, []);
  return (
    <div
      className='span-container' style={{
        height: "100%",
        position: "relative",
        backgroundColor: theme === "dark" ? "#302c34" : "#f0ecec",
        width: "100%",
        overflow: 'auto',
        '--text-color': theme === 'dark' ? '#3b3b3b' : '#d8d8d8',
        '--thumb-color': theme === 'dark' ? '#6a6a6a' : '#b8b8b8',
        '--thumb-color-hover': theme === 'dark' ? '#828181' : '#949494',
      } as React.CSSProperties}
     
    >
      <div
        style={{
          paddingLeft: "10px",
          paddingTop: "5px",
          gap: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            color: theme === "light" ? THEME_COLOR_GREEN_1 : TEXT_COLOR_WHITE,
          }}
        >
          Span:
        </div>
        <ConfigProvider
          theme={{
            components: {
              Segmented: {
                itemSelectedBg:
                  theme === "light"
                    ? THEME_COLOR_GREEN_7
                    : THEME_COLOR_GREEN_5,
                itemSelectedColor:
                  theme === "light" ? TEXT_COLOR_BLACK : TEXT_COLOR_WHITE,
                colorBgLayout: theme === "light" ? "#f5f5f5" : "#595959",
                colorText:
                  theme === "light" ? TEXT_COLOR_BLACK : TEXT_COLOR_WHITE,
                itemColor:
                  theme === "light"
                    ? THEME_COLOR_GREEN_5
                    : THEME_COLOR_GREEN_7,
              },
            },
          }}
        >
          <Segmented
            options={UpdateSpan}
            onChange={(value: SegmentType) => {
              setSegmentSelect(value);
            }}
          // defaultValue={'Logs'}
          />
        </ConfigProvider>
      </div>
      {SegmentDetail(segmentSelect)}
    </div>
  );
};

export default SpanDetails;
