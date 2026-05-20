import { InfoCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { TEXT_COLOR_BLACK, TEXT_COLOR_WHITE } from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { Input, Tag, Tooltip } from "antd";
import React from "react";
import { useSelector } from "react-redux";

type Props = {};
const theme = (state: rootState) => state.theme.theme;
const selectData = createSelector([theme], (theme) => ({ theme }));
const Tags = (props: Props) => {
  const { theme } = useSelector(selectData);
  return (
    <div >
      <div>Tags:</div>
      <Input
        placeholder="Enter your username"
        prefix={<SearchOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
        suffix={
          <Tooltip title="Extra information">
            <InfoCircleOutlined style={{ color: "rgba(0,0,0,.45)" }} />
          </Tooltip>
        }
        style={{marginBottom:9}}
      />
      <div> PigData</div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "5px",
          marginBottom:9
        }}
      >
        <Tag>env:none</Tag>
        <Tag>host:ubuntu</Tag>
        <Tag>support:richard.le</Tag>
        <Tag>assignmentgroup:support</Tag>
        <Tag>visual:none</Tag>
      </div>
      <div> User</div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <Tag>env:none</Tag>
      </div>
    </div>
  );
};

export default Tags;
