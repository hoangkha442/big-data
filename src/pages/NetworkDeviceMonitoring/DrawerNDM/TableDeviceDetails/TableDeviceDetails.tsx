import { DeviceDetailData } from "@pigdata/pages/NetworkDeviceMonitoring/type";
import { ConfigProvider, Spin, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import customStyle from "./TableNDM.module.scss";
import { LoadingOutlined } from "@ant-design/icons";
import {
  DARKMODE_BG_COLOR,
  DARKMODE_BG_COLOR_TAG,
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_2,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_GREEN_5,
  THEME_COLOR_GREEN_7,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import NoData from "@pigdata/components/NoData";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { indexOf } from "lodash";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
const { Column, ColumnGroup } = Table;

interface Props {
  deviceDetail?: string;
}

const theme = (state: rootState) => state.theme.theme;
const time = (state: rootState) => state.time.time;
const selectData = createSelector([theme, time], (theme, time) => ({
  theme,
  time,
}));

const TableDeviceDetails: React.FC<Props> = ({ deviceDetail }): JSX.Element => {
  //useSelector
  const { theme, time } = useSelector(selectData);
  //hook
  const fetchData = useAuth();

  //useState
  const [dataRender, setDataRender] = useState<DeviceDetailData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  //useEffect
  useEffect(() => {
    setIsLoading(true);
    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/interface",
        Device: deviceDetail,
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          const firstData = data.result;
          const arrayed = Object.keys(firstData).map((item) => {
            return firstData[item];
          });

          const convertData = arrayed.map((item, index) => {
            return {
              key: `${item.snmp_host}-${index}`,
              interface: item.interface,
              "snmp.ifInErrors": item["snmp.ifInErrors"],
              "snmp.ifInOctets": item["snmp.ifInOctets"],
              "snmp.ifOutErrors": item["snmp.ifOutErrors"],
              "snmp.ifOutOctets": item["snmp.ifOutOctets"],
              snmp_host: item.snmp_host,
              status: item.status,
              indexItem: index,
            };
          });

          setDataRender(convertData);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      })
      .finally(() => {
        setIsLoading(false);
        setTimeout(() => {
          setIsLoading(false);
        }, 9000);
      });
  }, [time, deviceDetail]);

  return (
    <div style={{ padding: 9 }}>
      <Typography
        style={{
          fontSize: "1rem",
          textTransform: "uppercase",
          fontWeight: 600,
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : "#27272790",
          marginBottom: 9,
        }}
      >
        interfaces
      </Typography>
      <ConfigProvider
        theme={{
          components: {
            Table: {
              padding: 0,
              fontSize: 12,
              rowHoverBg: theme === "dark" && THEME_COLOR_DARK,
              borderColor: "#6e6e6e",
              colorIcon: "#000000",
              colorIconHover: "#ffffff",
              bodySortBg: theme === "dark" && "#333d39",
            },
            Pagination: {
              colorPrimary: "#6e6e6e",
              colorPrimaryHover: "#6e6e6e",
              colorBgTextHover: "unset",
              colorBgTextActive: "#6e6e6e",
              colorText: "#6e6e6e",
              itemActiveBg: "#dbdbdb",
            },
          },
        }}
        wave={{ disabled: true }}
      >
        <Table
          dataSource={isLoading === true ? [] : dataRender}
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
          pagination={{ pageSize: 6 }}
          locale={{
            emptyText() {
              return (
                <NoData
                  style={{
                    minHeight: 390,
                    backgroundColor:
                      theme === "dark" ? "#000000" : "transparent",
                    color:
                      theme === "dark" ? TEXT_COLOR_WHITE : TEXT_COLOR_BLACK,
                    fontSize: "1.2rem",
                    fontWeight: 500,
                  }}
                />
              );
            },
          }}
          className={`${
            theme === "dark"
              ? customStyle.customTableDark
              : customStyle.customTable
          }`}
        >
          <Column
            dataIndex={"status"}
            title="STATUS"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            render={(value, record: DeviceDetailData, index) => {
              return (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 3,
                  }}
                >
                  <span
                    style={{
                      color: TEXT_COLOR_WHITE,
                      backgroundColor:
                        record.status.toLowerCase() === "up" ? "green" : "grey",
                      fontWeight: 600,
                      width: 45,
                    }}
                  >
                    {record.status}
                  </span>
                </div>
              );
            }}
            width={90}
            align="center"
          />
          <Column
            title="INDEX"
            dataIndex={"indexItem"}
            render={(value, record, index) => {
              return <div>{record.indexItem + 1}</div>;
            }}
            sorter={{
              compare: (a: DeviceDetailData, b: DeviceDetailData) =>
                a.indexItem - b.indexItem,
            }}
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
            align="right"
            width={120}
          />
          <Column
            dataIndex={"snmp_host"}
            title="NAME"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
          />
          <Column
            dataIndex={"snmp.ifInOctets"}
            title="OCTETS IN"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
            render={(value, record: DeviceDetailData, index) => {
              return <div>{Number(record["snmp.ifInOctets"]).toFixed()}</div>;
            }}
            width={150}
          />
          <Column
            dataIndex={"snmp.ifOutOctets"}
            title="OCTETS OUT"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
            render={(value, record: DeviceDetailData, index) => {
              return <div>{Number(record["snmp.ifOutOctets"]).toFixed()}</div>;
            }}
            width={150}
          />
          <Column
            dataIndex={"snmp.ifInErrors"}
            title="INBOUND ERRORS"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
            render={(value, record: DeviceDetailData, index) => {
              return <div>{Number(record["snmp.ifInErrors"]).toFixed()}</div>;
            }}
            width={150}
          />
          <Column
            dataIndex={"snmp.ifOutErrors"}
            title="OUTBOUND ERRORS"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
            onCell={() => ({
              style: {
                padding: 6,
              },
            })}
            render={(value, record: DeviceDetailData, index) => {
              return <div>{Number(record["snmp.ifOutErrors"]).toFixed()}</div>;
            }}
            width={150}
          />
        </Table>
      </ConfigProvider>
    </div>
  );
};

export default TableDeviceDetails;
