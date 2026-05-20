import { ConfigProvider, Spin, Table } from "antd";
import React from "react";
import { DeviceData } from "../type";
import { LoadingOutlined } from "@ant-design/icons";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_4,
} from "@pigdata/constants/ThemeConstant";
import NoData from "@pigdata/components/NoData";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import customStyle from "./TableNDM.module.scss";

interface Props {
  renderData?: DeviceData[];
  isLoading?: boolean;
  setOpenDrawer?: (open: boolean) => void;
  setDeviceDetail?: (deviceName: string) => void;
}

const { Column, ColumnGroup } = Table;
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const TableNDM: React.FC<Props> = ({
  renderData,
  isLoading,
  setOpenDrawer,
  setDeviceDetail,
}): JSX.Element => {
  //useSelector
  const { theme } = useSelector(selectData);

  return (
    <ConfigProvider
      wave={{ disabled: true }}
      theme={{
        components: {
          Pagination: {
            colorPrimary: "#6e6e6e",
            colorPrimaryHover: "#6e6e6e",
            colorBgTextHover: "unset",
            colorBgTextActive: "#6e6e6e",
            colorText: "#6e6e6e",
            itemActiveBg: "#dbdbdb",
          },
          Table: {
            borderColor: "#6e6e6e",
            padding: renderData.length === 0 ? 0 : 9,
            colorIcon: "#000000",
            colorIconHover: "#ffffff",
            bodySortBg: theme === "dark" && "#333d39",
          },
        },
      }}
    >
      <Table
        dataSource={renderData}
        bordered
        loading={{
          spinning: isLoading,
          indicator: (
            <Spin
              indicator={<LoadingOutlined spin />}
              style={{ color: theme === "dark" ? THEME_COLOR_GREEN_4 : THEME_COLOR_GREEN_1 }}
              size="large"
            />
          ),
        }}
        pagination={{ pageSize: 9 }}
        locale={{
          emptyText() {
            return (
              <NoData
                style={{
                  minHeight: 360,
                  backgroundColor: theme === "dark" ? "#000000" : "transparent",
                  color: theme === "dark" ? TEXT_COLOR_WHITE : TEXT_COLOR_BLACK,
                  fontSize: "1.2rem",
                  fontWeight: 500,
                }}
              />
            );
          },
        }}
        className={
          theme === "dark"
            ? customStyle.customTableDark
            : customStyle.customTable
        }
        style={{ width: "100%" }}
        onRow={(record) => ({
          onClick: () => {
            setOpenDrawer(true), setDeviceDetail(record.snmp_host);
          },
        })}
      >
        <ColumnGroup
          className={
            theme === "dark"
              ? customStyle.headerCellGroupDark
              : customStyle.headerCellGroup
          }
        >
          <Column
            title="DEVICE NAME"
            dataIndex="snmp_host"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            width={180}
          />
          <Column
            title="INTERFACE"
            dataIndex="interface"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            width={180}
          />
          <Column
            title="INTERFACE STATUS"
            dataIndex=""
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            width={180}
          />
          <Column
            title="TAGS"
            dataIndex=""
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
          />
        </ColumnGroup>
        <ColumnGroup
          title="THROUGHPUT"
          className={
            theme === "dark"
              ? customStyle.headerCellGroupDark
              : customStyle.headerCellGroup
          }
        >
          <Column
            title="INBOUND"
            dataIndex="snmp.ifBandwidthInUsage32.rate"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            sorter={(a: DeviceData, b: DeviceData) => {
              return (
                a["snmp.ifBandwidthInUsage32.rate"] -
                b["snmp.ifBandwidthInUsage32.rate"]
              );
            }}
            render={(value, record, index) => {
              return (
                <div>
                  {record["snmp.ifBandwidthInUsage32.rate"] > 999
                    ? `${Number(
                        record["snmp.ifBandwidthInUsage32.rate"] * 0.001
                      ).toFixed(2)} MB/s`
                    : `${record["snmp.ifBandwidthInUsage32.rate"]} KB/s`}
                </div>
              );
            }}
            width={180}
          />
          <Column
            title="OUTBOUND"
            dataIndex="snmp.ifBandwidthOutUsage32.rate"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            sorter={(a: DeviceData, b: DeviceData) => {
              return (
                a["snmp.ifBandwidthOutUsage32.rate"] -
                b["snmp.ifBandwidthOutUsage32.rate"]
              );
            }}
            render={(value, record, index) => {
              return (
                <div>
                  {record["snmp.ifBandwidthOutUsage32.rate"] > 999
                    ? `${Number(
                        record["snmp.ifBandwidthOutUsage32.rate"] * 0.001
                      ).toFixed(2)} MB/s`
                    : `${record["snmp.ifBandwidthOutUsage32.rate"]} KB/s`}
                </div>
              );
            }}
            width={180}
          />
        </ColumnGroup>
      </Table>
    </ConfigProvider>
  );
};

export default TableNDM;
