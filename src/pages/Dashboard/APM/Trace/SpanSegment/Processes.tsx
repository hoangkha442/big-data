import { CaretDownOutlined } from "@ant-design/icons";
import { ButtonBase } from "@mui/material";

import { TEXT_COLOR_BLACK } from "@pigdata/constants/ThemeConstant";

import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { ConfigProvider, Input, Select } from "antd";

import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import TableProcess from "@pigdata/components/TableProcess";

type Props = {};

const timeRange = (state: rootState) => state.time.time;
const hostName = (state: rootState) => state.hostname;
const theme = (state: rootState) => state.theme.theme;
const selectData = createSelector(
  [timeRange, hostName, theme],
  (time, hostName, theme) => ({
    time,
    hostName,
    theme,
  })
);

const Processes = (props: Props) => {
  const { time, hostName, theme } = useSelector(selectData);

  const [selectSearch, setSelectSearch] = useState<string>("host");
  const [searchInput, setSearchInput] = useState<string>("");
  const navigate = useNavigate();

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          padding: "18px 9px",
        }}
      >
        <ConfigProvider
          theme={{
            components: {
              Select: {
                borderRadius: 0,
                colorBorder: "unset",
                colorBgContainer: "#95d2ce",
              },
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
              Button: {
                colorPrimaryHover: "unset",
              },
            },
          }}
        >
          <Select
            options={[
              { value: "host", label: "Host" },
              { value: "containerId", label: "Container_ID" },
            ]}
            defaultValue={selectSearch}
            style={{ width: "auto" }}
            onChange={(value) => setSelectSearch(value)}
            suffixIcon={<CaretDownOutlined />}
            popupMatchSelectWidth={false}
          />
          <Input.Search
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            addonBefore={
              selectSearch === "host" ? (
                <div
                  style={{
                    color: TEXT_COLOR_BLACK,
                  }}
                >
                  Host:
                </div>
              ) : (
                <div
                  style={{
                    color: TEXT_COLOR_BLACK,
                  }}
                >
                  Container:
                </div>
              )
            }
            enterButton={<div style={{ color: TEXT_COLOR_BLACK }}>Search</div>}
            allowClear
          />
        </ConfigProvider>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 9px",
        }}
      >
        <ButtonBase
          sx={{
            padding: "3px 6px",
            borderRadius: "3px",
            color: "#00a4a2",
            fontSize: "1rem",
            fontWeight: 500,
            transition: "all 0.3s",
            "&:hover": {
              background: "#95d2ce",
              color: "black",
            },
          }}
          onClick={() => navigate("/process")}
        >
          View Processes DashBoard
        </ButtonBase>
      </div>

      <TableProcess searchKey={searchInput} />
    </div>
  );
};

export default Processes;
