import {
  CaretDownOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import {
  Button,
  ConfigProvider,
  Dropdown,
  Input,
  MenuProps,
  Select,
  Typography,
} from "antd";
import React, { ReactNode, useState } from "react";
import styledComponet from "styled-components";
import style from "./SpanSegment.module.scss";

import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import ShowFullScreen from "@pigdata/components/ShowFullScreen";
import NetworkChart from "@pigdata/components/NetworkChart";
import TableNetwork from "@pigdata/components/TableNetwork";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
} from "@pigdata/constants/ThemeConstant";

const StyledGridOverlay = styledComponet("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
}));

const themeState = (state: rootState) => state.theme.theme;
const hostName = (state: rootState) => state.hostname;
const selectData = createSelector(
  [hostName, themeState],
  (hostname, theme) => ({
    hostname,
    theme,
  })
);

const Network: React.FC = (): JSX.Element => {
  const { hostname, theme } = useSelector(selectData);

  const allTypeChart = ["TCP retransmit (%)", "Established", "TCP Jitter"];
  const [selectSearch, setSelectSearch] = useState<string>("option1");

  const items: MenuProps["items"] = allTypeChart.map((item) => {
    return {
      label: <div onClick={() => handleAddChart(item)}>{item}</div>,
      key: item,
    };
  });
  //useState
  const [totalChart, setTotalChart] = useState<string[]>([
    "TCP retransmit (%)",
    "Established",
    "TCP Jitter",
  ]);
  const [showFull, setShowFull] = useState<boolean>(false);
  const [contentShowFull, setContentShowFull] = useState<string>("");

  //function

  const handleDelChart = (index: number) => {
    const newTotalChart = totalChart.filter((_, i) => i !== index);
    setTotalChart(newTotalChart);
  };
  const handleAddChart = (value: string) => {
    setTotalChart([...totalChart, value]);
  };

  const handleShowFull = (content: string) => {
    setShowFull(true);
    setContentShowFull(content);
  };

  const onChange = (value: string) => {
    setSelectSearch(value);
  };
  return (
    <div
      style={{
        paddingTop: "18px",

        margin: "3px",
      }}
    >
      <div className={style.topNetwork} style={{ padding: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginLeft: "30px",
          }}
          className={style.networkSearch}
        >
          <ConfigProvider
            theme={{
              components: {
                Input: {
                  borderRadius: 0,
                  addonBg: "#95d2ce",
                  colorBorder: "#95d2ce",
                  hoverBorderColor: "#95d2ce",
                  colorBorderSecondary: "unset",
                  colorInfoBorderHover: "unset",
                  colorBgContainer: theme === "dark" ? "#272727" : "#ffffff",
                  activeBorderColor: "#95d2ce",
                  colorText: theme === "dark" ? "#95d2ce" : TEXT_COLOR_BLACK,
                },
              },
            }}
          >
            <Typography
              style={{
                border: "1px solid #27272712",
                padding: "4px",
                backgroundColor: "#95d2ce",
                fontWeight: 400,
              }}
            >
              Search For
            </Typography>
            <Typography
              style={{
                border: "1px solid #27272712",
                padding: "4px",
                backgroundColor: "#95d2ce",
                fontWeight: 400,
              }}
            >
              {hostname.type === "host"
                ? `Host: ${hostname.name}`
                : `Container: ${hostname.name}`}
            </Typography>
            <Input addonBefore={<SearchOutlined />} style={{ width: "84%" }} />
          </ConfigProvider>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginTop: "12px",
            marginLeft: "60px",
          }}
        >
          <ConfigProvider
            theme={{
              components: {
                Select: {
                  borderRadius: 0,
                  colorPrimaryBorder: "red",
                  colorPrimaryHover: "#95d2ce",
                  colorPrimary: "#95d2ce",
                  colorBgContainer: theme === "dark" ? "#272727" : "#ffffff",
                  colorText:
                    theme === "dark" ? TEXT_COLOR_WHITE : TEXT_COLOR_BLACK,
                  optionSelectedBg: "transparent",
                  colorTextDisabled: theme === "dark" && TEXT_COLOR_WHITE,
                  optionActiveBg: theme === "dark" && "#004950aa",
                  colorBorder: "#95d2ce",
                  colorIcon:
                    theme === "dark" ? TEXT_COLOR_WHITE : TEXT_COLOR_BLACK,
                },
              },
            }}
          >
            <Typography
              style={{
                border: "1px solid #27272712",
                padding: "4px",
                background: "#95d2ce",
                fontWeight: 400,
              }}
              className={style.networkGroup}
            >
              Group By
            </Typography>
            <Select
              style={{ width: 180 }}
              options={[
                { label: "option 1", value: "option1" },
                { label: "option 2", value: "option2" },
              ]}
              defaultValue={selectSearch}
              onChange={(value) => onChange(value)}
              dropdownStyle={{
                borderRadius: "0px",
                width: "auto",
                backgroundColor: theme === "dark" && "#95d2ce",
              }}
              suffixIcon={""}
              popupMatchSelectWidth={false}
            />
          </ConfigProvider>
        </div>
      </div>

      {totalChart ? (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            marginTop: "12px",
          }}
        >
          {totalChart.map((chart, index) => {
            return (
              <div
                style={{
                  width:
                    totalChart.length === 3
                      ? "33%"
                      : totalChart.length === 2
                      ? "45%"
                      : "96%",
                }}
                key={chart}
              >
                <NetworkChart
                  defaultType={chart}
                  key={chart}
                  delChart={handleDelChart}
                  indexChart={index}
                  showFullScreen={handleShowFull}
                />
              </div>
            );
          })}
          {totalChart.length < 3 ? (
            <div style={{ textAlign: "center", padding: 9 }}>
              <Dropdown
                menu={{ items }}
                placement="bottomCenter"
                trigger={["click"]}
              >
                <PlusOutlined
                  style={{
                    color: "#004950",
                    border: "1px solid #004950",
                    width: 45,
                    height: 90,
                    justifyContent: "center",
                    borderRadius: 9,
                    background: "#00495012",
                  }}
                />
              </Dropdown>
            </div>
          ) : null}
        </div>
      ) : (
        <div>
          <StyledGridOverlay>
            <svg
              width="180"
              height="180"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              fillRule="evenodd"
            >
              <defs>
                <linearGradient id="lg1" x1="0" x2="0" y1="-1" y2="1">
                  <stop offset="0%" stopColor="#004950" />
                  <stop offset="100%" stopColor="#64a5a5" />
                </linearGradient>
                <linearGradient id="lg2" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#004950" />
                  <stop offset="100%" stopColor="#64a5a5" />
                </linearGradient>
              </defs>
              <rect
                width="7"
                height="5"
                rx="0.6"
                transform="matrix(0 -1 -1 0 22 21)"
                strokeWidth="1.5"
                stroke="url(#lg1)"
              ></rect>
              <rect
                width="7"
                height="5"
                rx="0.6"
                transform="matrix(0 -1 -1 0 7 15.5)"
                strokeWidth="1.5"
                stroke="url(#lg1)"
              ></rect>
              <rect
                width="7"
                height="5"
                rx="0.6"
                transform="matrix(0 -1 -1 0 22 10)"
                strokeWidth="1.5"
                stroke="url(#lg1)"
              ></rect>
              <path
                d="M17 17.5H13.5C12.3954 17.5 11.5 16.6046 11.5 15.5V8.5C11.5 7.39543 12.3954 6.5 13.5 6.5H17"
                strokeWidth="1.5"
                stroke="url(#lg2)"
              ></path>
            </svg>

            <Typography
              style={{
                color: "#272727",
                fontSize: "1.5rem",
                width: "39%",
                textAlign: "center",
              }}
            >
              No network data available for this span
            </Typography>
          </StyledGridOverlay>
        </div>
      )}
      <TableNetwork style={{ marginTop: 18 }} />
      <ShowFullScreen open={showFull} setOpen={setShowFull}>
        <NetworkChart defaultType={contentShowFull} />
      </ShowFullScreen>
    </div>
  );
};

export default Network;
