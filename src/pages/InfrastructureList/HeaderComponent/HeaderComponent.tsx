import {
  TEXT_COLOR_BLACK,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { Typography } from "antd";
import React from "react";
import { TbTriangleSquareCircleFilled } from "react-icons/tb";
import { useSelector } from "react-redux";

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const HeaderComponent = () => {
  const { theme } = useSelector(selectData);
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "9px",
          borderBottom: "3px solid",
          borderColor:
            theme === "dark" ? THEME_COLOR_WHITE_1 : TEXT_COLOR_BLACK,
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{ display: "flex", alignItems: "center", padding: "0 3px" }}
          >
            <TbTriangleSquareCircleFilled
              style={{
                fontSize: "1.2rem",
                marginRight: "3px",
                color:
                  theme === "dark" ? THEME_COLOR_WHITE_1 : TEXT_COLOR_BLACK,
              }}
            />
            <Typography
              style={{
                fontSize: "1.2rem",
                fontWeight: 600,
                color:
                  theme === "dark" ? THEME_COLOR_WHITE_1 : TEXT_COLOR_BLACK,
              }}
            >
              Infrastructure List
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;
