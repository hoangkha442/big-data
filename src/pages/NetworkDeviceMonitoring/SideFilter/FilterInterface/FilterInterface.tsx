import { Checkbox, CheckboxProps, ConfigProvider, GetProp } from "antd";
import React, { useEffect, useState } from "react";
import customStyle from "./FilterInterface.module.scss";
import {
  THEME_COLOR_GREEN_2,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_GREEN_5,
  THEME_COLOR_GREEN_6,
} from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

const CheckBoxGroup = Checkbox.Group;

interface Props {
  options?: string[];
  setCheckInterface?: (deviceName: string[]) => void;
}

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const FilterInterface: React.FC<Props> = ({
  options,
  setCheckInterface,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  //useState
  const [checkedList, setCheckedList] = useState<string[]>([]);

  //
  useEffect(() => {
    setCheckedList(options);
  }, [options]);

  //other
  const checkAll = options.length === checkedList.length;
  const indeterminate =
    checkedList.length > 0 && checkedList.length < options.length;

  //function
  const onChange: GetProp<typeof Checkbox.Group, "onChange"> = (
    checkedValues: string[]
  ) => {
    setCheckedList(checkedValues);
  };
  const onCheckAllChange: CheckboxProps["onChange"] = (e) => {
    setCheckedList(e.target.checked ? options.map((item) => item) : []);
  };

  //
  useEffect(() => {
    setCheckInterface(checkedList);
  }, [checkedList]);

  return (
    <div
      style={{
        padding: "15px 0px 18px 30px",
        overflowY: "scroll",
        maxHeight: 540,
      }}
    >
      <ConfigProvider
        theme={{
          components: {
            Checkbox: {
              colorPrimary: THEME_COLOR_GREEN_5,
              colorPrimaryHover: THEME_COLOR_GREEN_4,
            },
          },
        }}
      >
        <Checkbox
          className={customStyle.checkboxItem}
          indeterminate={indeterminate}
          onChange={onCheckAllChange}
          checked={checkAll}
          style={{ fontWeight: 600, color: theme === "dark" && "#b6b6b6" }}
        >
          Select All
        </Checkbox>
        <CheckBoxGroup value={checkedList} onChange={onChange}>
          {options.map((item, index) => {
            return (
              <div
                style={{ width: "100%" }}
                className={customStyle.checkboxItem}
                key={`${item}-${index}`}
              >
                <Checkbox
                  value={item}
                  style={{ color: theme === "dark" && "#b6b6b6" }}
                >
                  {item}
                </Checkbox>
              </div>
            );
          })}
        </CheckBoxGroup>
      </ConfigProvider>
    </div>
  );
};

export default FilterInterface;
