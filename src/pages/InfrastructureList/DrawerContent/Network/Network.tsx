import React, { useEffect, useState } from "react";

import TableNetwork from "@pigdata/components/TableNetwork";
import NetworkChart from "@pigdata/components/NetworkChart";
import {
  ConfigProvider,
  Dropdown,
  Input,
  MenuProps,
  Select,
  Typography,
} from "antd";
import customStyle from "./Network.module.scss";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
} from "@pigdata/constants/ThemeConstant";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import ShowFullScreen from "@pigdata/components/ShowFullScreen";

const theme = (state: rootState) => state.theme.theme;
const hostname = (state: rootState) => state.hostname;
const selectData = createSelector([theme, hostname], (theme, hostname) => ({
  theme,
  hostname,
}));

const Network: React.FC = (): JSX.Element => {
  const { theme, hostname } = useSelector(selectData);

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
    <div>
      <div className={customStyle.topNetwork} style={{ padding: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginLeft: "30px",
          }}
          className={customStyle.networkSearch}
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
              className={customStyle.networkGroup}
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
      <div style={{ padding: "27px 9px 18px 18px" }}>
        <TableNetwork />
      </div>
      <ShowFullScreen open={showFull} setOpen={setShowFull}>
        <NetworkChart defaultType={contentShowFull} />
      </ShowFullScreen>
    </div>
  );
};

export default Network;
