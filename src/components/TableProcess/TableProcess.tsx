import { ConfigProvider, Spin, Table, TableProps } from "antd";
import React, { useEffect, useState } from "react";
import NoData from "../NoData";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { useNavigate } from "react-router-dom";
import customStyle from "./TableProcess.module.scss";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_1,
} from "@pigdata/constants/ThemeConstant";
import GaugePercentage from "../GaugePercentage";
import MyLoading from "../MyLoading";
import { LoadingOutlined } from "@ant-design/icons";

const { Column, ColumnGroup } = Table;
const theme = (state: rootState) => state.theme.theme;
const time = (state: rootState) => state.time.time;
const selectData = createSelector([theme, time], (theme, time) => ({
  theme,
  time,
}));

interface DataProcess {
  create_ago: Date;
  full_command: String;
  pid: number;
  total_cpu: number;
  total_rss_memory: number;
}
interface Props {
  searchKey?: string;
}

const TableProcess: React.FC<Props> = ({ searchKey }): JSX.Element => {
  const { theme, time } = useSelector(selectData);
  const [spanProcess, setSpanProcess] = useState<DataProcess[]>([]);
  const [filteredData, setFilteredData] = useState<DataProcess[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchData = useAuth();

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/process/table-dashboard",
        host: "*",
        time: time,
      })
      .then((data: any) => {
        if (data.length) {
          const fetchedData = data.result.map((item, index) => {
            return {
              key: `${item.full_command}-${index}`,
              create_ago: item.create_ago,
              pid: item.pid,
              total_cpu: item.total_cpu,
              total_rss_memory: item.total_rss_memory,
            };
          });
          setSpanProcess(fetchedData);
        }
        setLoading(false);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
      });
  }, [time]);

  useEffect(() => {
    setTimeout(() => {
      const filtered = spanProcess.filter((process) =>
        process.full_command.toLowerCase().includes(searchKey?.toLowerCase())
      );
      setFilteredData(filtered);
    }, 900);
  }, [searchKey, spanProcess]);

  
  return (
    <div style={{ padding: 9 }}>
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
        wave={{ disabled: true }}
      >
        <Table
          dataSource={filteredData}
          bordered
          loading={{
            spinning: loading,
            indicator: (
              <Spin
                indicator={<LoadingOutlined spin />}
                style={{ color: THEME_COLOR_GREEN_1 }}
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
            title="Full Command"
            dataIndex="full_command"
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
          />
          <Column
            title="PID"
            dataIndex="pid"
            width={150}
            align="center"
            sorter={(a: DataProcess, b: DataProcess) => {
              return a.pid - b.pid;
            }}
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
          />
          <Column
            title="Total Cpu (%)"
            dataIndex="total_cpu"
            width={150}
            align="center"
            sorter={(a: DataProcess, b: DataProcess) =>
              a.total_cpu - b.total_cpu
            }
            render={(value, record, index) => {
              return (
                <div>
                  <GaugePercentage
                    percent={record.total_cpu}
                    colorFill="#b603ba"
                    content={
                      record.total_cpu < 1
                        ? "<1%"
                        : `${Number(record.total_cpu).toFixed(2)}%`
                    }
                    radius={"6px"}
                  />
                </div>
              );
            }}
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
          />
          <Column
            title="Total Rss Memory"
            dataIndex="total_rss_memory"
            width={150}
            align="center"
            sorter={(a: DataProcess, b: DataProcess) =>
              a.total_cpu - b.total_cpu
            }
            render={(value, record, index) => {
              return (
                <GaugePercentage
                  percent={record.total_rss_memory / 12000000000}
                  colorFill="#030eba"
                  content={`${Number(
                    record.total_rss_memory * 0.000001
                  ).toFixed()} MiB`}
                  radius={"6px"}
                />
              );
            }}
            onHeaderCell={() => ({
              className: `${
                theme === "dark"
                  ? customStyle.headerCellDark
                  : customStyle.headerCell
              }`,
            })}
          />
        </Table>
      </ConfigProvider>
    </div>
  );
};

export default TableProcess;
