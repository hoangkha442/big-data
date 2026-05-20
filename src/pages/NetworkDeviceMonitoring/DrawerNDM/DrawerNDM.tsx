import { Divider, Drawer } from "antd";
import React from "react";
import TableDeviceDetails from "./TableDeviceDetails";

import InfoDeviceDetails from "./InfoDeviceDetails";
import TagsDeviceDetails from "./TagsDeviceDetails";
import ChartDeviceDetails from "./ChartDeviceDetails";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import {
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_2,
} from "@pigdata/constants/ThemeConstant";

interface Props {
  openDrawer?: boolean;
  onClose?: () => void;
  deviceDetail?: string;
}

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const DrawerNDM: React.FC<Props> = ({
  openDrawer,
  onClose,
  deviceDetail,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  return (
    <Drawer
      onClose={onClose}
      open={openDrawer}
      closable={false}
      closeIcon={null}
      width={1440}
      styles={{
        body: {
          padding: 0,
          backgroundColor: theme === "dark" && "#302c34",
        },
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", padding: "18px 9px" }}
      >
        <span
          style={{
            textTransform: "uppercase",
            fontWeight: 700,
            marginRight: 9,
            color: theme === "dark" && THEME_COLOR_GREEN_7,
          }}
        >
          device:
        </span>{" "}
        <p style={{ color: theme === "dark" && THEME_COLOR_WHITE_2 }}>
          {deviceDetail}
        </p>
      </div>
      <Divider style={{ margin: 0 }} />
      <InfoDeviceDetails deviceDetail={deviceDetail} />
      <Divider style={{ margin: 0 }} />
      <TagsDeviceDetails />
      <Divider />
      <ChartDeviceDetails deviceDetail={deviceDetail} />
      <Divider style={{ margin: 0 }} />
      <TableDeviceDetails deviceDetail={deviceDetail} />
    </Drawer>
  );
};

export default DrawerNDM;
