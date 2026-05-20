import React from "react";
import { HostInfoType } from "../HostInfoType";
import { Collapse, CollapseProps, ConfigProvider, Typography } from "antd";
import CopyToClipBoard from "@pigdata/components/CopyToClipBoard";
import { CaretRightOutlined } from "@ant-design/icons";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import {
  DARKMODE_BG_COLOR_TAG,
  LIGHTMODE_BG_COLOR_TAG,
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";

interface Props {
  system?: HostInfoType[];
}

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const SystemInfo: React.FC<Props> = ({ system }): JSX.Element => {
  const { theme } = useSelector(selectData);

  const items: CollapseProps["items"] = [
    {
      key: "platform",
      label: (
        <Typography style={{ color: "#939393", fontSize: "0.9rem" }}>
          PLATFORM
        </Typography>
      ),
      children: (
        <div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography
              style={{
                width: 180,
                fontWeight: 500,
                color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK,
              }}
            >
              Host Name:
            </Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.host_name}`}
            >
              <span>{system[0]?.host_name}</span>
            </CopyToClipBoard>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>OS:</Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.os_platform}`}
            >
              <span>{system[0]?.os_platform}</span>
            </CopyToClipBoard>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>
              OS version:
            </Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.os_version}`}
            >
              <span>{system[0]?.os_version}</span>
            </CopyToClipBoard>
          </div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>
              Kernel Release:
            </Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.kernel_release}`}
            >
              <span>{system[0]?.kernel_release}</span>
            </CopyToClipBoard>
          </div>
        </div>
      ),
    },
    {
      key: "cpu",
      label: (
        <Typography style={{ color: "#939393", fontSize: "0.9rem" }}>
          CPU
        </Typography>
      ),
      children: (
        <div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>
              CPU cores:
            </Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.num_cores}`}
            >
              <span>{system[0]?.num_cores}</span>
            </CopyToClipBoard>
          </div>
        </div>
      ),
    },
    {
      key: "network",
      label: (
        <Typography style={{ color: "#939393", fontSize: "0.9rem" }}>
          NETWORK
        </Typography>
      ),
      children: (
        <div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>IP:</Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${system[0]?.IP}`}
            >
              <span>{system[0]?.IP}</span>
            </CopyToClipBoard>
          </div>
        </div>
      ),
    },
    {
      key: "memory",
      label: (
        <Typography style={{ color: "#939393", fontSize: "0.9rem" }}>
          MEMORY
        </Typography>
      ),
      children: (
        <div>
          <div
            style={{ display: "flex", alignItems: "center", padding: "3px 0" }}
          >
            <Typography style={{ width: 180, fontWeight: 500, color:
                  theme === "dark" ?  THEME_COLOR_GREEN_4 : TEXT_COLOR_BLACK, }}>
              Total:
            </Typography>
            <CopyToClipBoard
              placement="right"
              sx={{
                cursor: "pointer",
                padding: "3px 6px",
                borderRadius: 1,
                backgroundColor: theme === "dark" ? DARKMODE_BG_COLOR_TAG : LIGHTMODE_BG_COLOR_TAG,
                color: theme === "dark" ? THEME_COLOR_WHITE_1 : THEME_COLOR_GREEN_3,
                "&:hover": {
                  backgroundColor: "#02464f",
                  color: "#ffffff",
                },
              }}
              textCopy={`${Number(system[0]?.memory * 0.000000001)}`}
            >
              <span>
                {Number(system[0]?.memory * 0.000000001).toFixed(2)} GB
              </span>
            </CopyToClipBoard>
          </div>
        </div>
      ),
    },
  ];
  return (
    <ConfigProvider
      theme={{
        components: {
          Collapse: {
            headerPadding: 0,
            contentPadding: "0px 27px",
            controlPaddingHorizontal: 0,
          },
        },
      }}
    >
      <Typography style={{ color: "#939393", fontSize: "1rem" }}>
        SYSTEM INFORMATION
      </Typography>
      <Collapse
        items={items}
        bordered={false}
        style={{ background: "transparent" }}
        ghost
        defaultActiveKey={["platform", "cpu", "network", "memory"]}
        expandIcon={({ isActive }) => (
          <CaretRightOutlined
            rotate={isActive ? 90 : 0}
            style={{ color: "#939393" }}
          />
        )}
      />
    </ConfigProvider>
  );
};

export default SystemInfo;
