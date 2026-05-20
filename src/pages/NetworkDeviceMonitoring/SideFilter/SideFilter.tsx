import { Collapse, CollapseProps, ConfigProvider, Spin } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import { DeviceData } from "../type";
import FilterInterface from "./FilterInterface";
import FilterHostName from "./FilterHostName";
import { LoadingOutlined } from "@ant-design/icons";
import {
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_6,
  THEME_COLOR_WHITE_0,
} from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

interface Props {
  dataFilter?: DeviceData[];
  isLoading?: boolean;
  setCheckDeviceName?: (deviceName: string[]) => void;
  setCheckInterface?: (interfaceName: string[]) => void;
}

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const SideFilter: React.FC<Props> = ({
  dataFilter,
  isLoading,
  setCheckDeviceName,
  setCheckInterface,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  //useState
  const [interfaceKey, setInterfaceKey] = useState<string[]>([]);
  const [hostNameKey, setHostNameKey] = useState<string[]>([]);

  const handleHostNameOption = (data: DeviceData[]) => {
    const filterDuplicate: DeviceData[] = [];
    for (let i = 0; i < data.length; i++) {
      const check = filterDuplicate.findIndex(
        (t) => t.snmp_host === data[i].snmp_host
      );
      if (check === -1) {
        filterDuplicate.push(data[i]);
      }
    }
    const hostNameOption = filterDuplicate?.map((item) => {
      return item.snmp_host;
    });
    return hostNameOption;
  };

  const items: CollapseProps["items"] = [
    {
      key: "interface",
      label: "INTERFACE",
      children: (
        <FilterInterface
          options={interfaceKey}
          setCheckInterface={setCheckInterface}
        />
      ),
    },
    {
      key: "hostName",
      label: "HOST NAME",
      children: (
        <FilterHostName
          options={hostNameKey}
          setCheckDeviceName={setCheckDeviceName}
        />
      ),
    },
  ];

  //useEffect
  useEffect(() => {
    if (dataFilter) {
      setInterfaceKey(dataFilter.map((item) => item.interface));
      setHostNameKey(handleHostNameOption(dataFilter));
    }
  }, [dataFilter]);
  return (
    <div
      style={{
        border: "1px solid",
        borderColor: theme === "dark" ? "#bebebe" : "#045900",
        borderRadius: 9,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontSize: "1.5rem",
          fontWeight: 600,

          backgroundColor: THEME_COLOR_GREEN_6,
          color: THEME_COLOR_WHITE_0,
          padding: "9px 3px",
        }}
      >
        Facets
      </div>
      {isLoading ? (
        <Spin
          indicator={<LoadingOutlined spin />}
          style={{
            color: THEME_COLOR_GREEN_1,
            height: "90vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          size="large"
        />
      ) : (
        <ConfigProvider
          wave={{ disabled: true }}
          theme={{
            components: {
              Collapse: {
                contentPadding: 0,
                headerPadding: 3,
                colorBgContainer: theme === "dark" && "#000000e1",
                headerBg: theme === "dark" ? "#222222" : "#f0f0f0",
                colorTextHeading: theme === "dark" ? "#ffffff" : "#000000",
              },
            },
          }}
        >
          <Collapse
            items={items}
            defaultActiveKey={["interface", "hostName"]}
            style={{
              border: "unset",
              height: "100%",
              padding: 3,
              borderRadius: 6,
            }}
            bordered
          />
        </ConfigProvider>
      )}
    </div>
  );
};

export default SideFilter;
