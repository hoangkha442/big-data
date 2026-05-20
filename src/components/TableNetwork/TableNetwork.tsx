import { ArrowRightOutlined, LoadingOutlined } from "@ant-design/icons";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { ConfigProvider, Spin, Table } from "antd";
import React, { CSSProperties, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import NoData from "../NoData";
import customStyle from "./TableNetwork.module.scss";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_1,
} from "@pigdata/constants/ThemeConstant";
interface NetworkDataType {
  key: React.Key;
  client: string;
  server: string;
  sent: number;
  received: number;
  retransmits: number;
  latency: number;
  rtt: number;
  establishedConnections: number;
}

interface Props {
  style?: CSSProperties;
}

const time = (state: rootState) => state.time.time;
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([time, themeState], (time, theme) => ({
  time,
  theme,
}));
const { Column, ColumnGroup } = Table;

const TableNetwork: React.FC<Props> = ({ style }): JSX.Element => {
  const { time, theme } = useSelector(selectData);
  const fetchData = useAuth();

  //useState
  const [dashboardData, setDashboardData] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  //
  const dataSource: NetworkDataType[] = [];

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/network/network-timechart",
        host: "k8s-worker1",
        time: "30d",
      })
      .then((res) => {
        setDashboardData(res.result);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, [time]);

  return (
    <div style={style}>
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
      >
        <Table
          dataSource={dataSource}
          bordered
          style={{ padding: 6 }}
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
          loading={{
            indicator: (
              <Spin
                indicator={<LoadingOutlined spin />}
                style={{ color: THEME_COLOR_GREEN_1 }}
                size="large"
              />
            ),
            spinning: false,
          }}
          className={`${theme === "dark"
              ? customStyle.customTableDark
              : customStyle.customTable
            }`}
        >
          <ColumnGroup
            className={`${theme === "dark"
                ? customStyle.headerCellGroupDark
                : customStyle.headerCellGroup
              }`}
          >
            <Column
              title="CLIENT"
              dataIndex="client"
              key="client"
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
            <Column
              title="SERVER"
              dataIndex="server"
              key="server"
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
          </ColumnGroup>
          <ColumnGroup
            title={
              <div>
                CLIENT <ArrowRightOutlined /> SERVER
              </div>
            }
            align="center"
            className={`${theme === "dark"
                ? customStyle.headerCellGroupDark
                : customStyle.headerCellGroup
              }`}
          >
            <Column
              title="VOLUME"
              dataIndex="sent"
              key="sent"
              align="center"
              width={120}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
          </ColumnGroup>
          <ColumnGroup
            title={
              <div>
                SERVER <ArrowRightOutlined /> CLIENT
              </div>
            }
            align="center"
            className={`${theme === "dark"
                ? customStyle.headerCellGroupDark
                : customStyle.headerCellGroup
              }`}
          >
            <Column
              title="VOLUME"
              dataIndex="received"
              key="received"
              align="center"
              width={120}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
          </ColumnGroup>
          <ColumnGroup
            title="TCP"
            className={`${theme === "dark"
                ? customStyle.headerCellGroupDark
                : customStyle.headerCellGroup
              }`}
          >
            <Column
              title="RETRANSMITS"
              dataIndex="retransmits"
              key="retransmits"
              width={90}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
            <Column
              title="LATENCY"
              dataIndex="latency"
              key="latency"
              width={90}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
            <Column
              title="RTT"
              dataIndex="rtt"
              key="rtt"
              width={90}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
            <Column
              title="EST>CONNS./S"
              dataIndex="establishedConnections"
              key="establishedConnections"
              width={120}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
          </ColumnGroup>
          <ColumnGroup
            className={`${theme === "dark"
                ? customStyle.headerCellGroupDark
                : customStyle.headerCellGroup
              }`}
          >
            <Column
              width={21}
              className={`${theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
                }`}
            />
          </ColumnGroup>
        </Table>
      </ConfigProvider>
    </div>
  );
};

export default TableNetwork;
