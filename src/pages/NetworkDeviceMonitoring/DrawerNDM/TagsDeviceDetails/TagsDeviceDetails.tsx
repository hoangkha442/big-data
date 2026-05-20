import { THEME_COLOR_GREEN_7 } from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { Typography } from "antd";
import React from "react";
import { useSelector } from "react-redux";


const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));


const TagsDeviceDetails:React.FC = ():JSX.Element => {
  const {theme, time} = useSelector(selectData)
  return (
    <div style={{ padding: 9 }}>
      <Typography
        style={{
          fontSize: "1rem",
          textTransform: "uppercase",
          fontWeight: 600,
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : "#27272790",
        }}
      >
        tag:
      </Typography>
    </div>
  );
};

export default TagsDeviceDetails;
