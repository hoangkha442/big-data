import React, { CSSProperties, useEffect, useState } from "react";
import { InfraData } from "../type";
import { ConfigProvider, Spin, Table, TableProps } from "antd";

import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_4,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import customStyle from "./TableInfraList.module.scss";
import DrawerContent from "../DrawerContent";
import { LoadingOutlined } from "@ant-design/icons";
import GaugePercentage from "@pigdata/components/GaugePercentage";
import NoData from "@pigdata/components/NoData";
import { FaChartArea } from "react-icons/fa";
import { RiVolumeMuteFill } from "react-icons/ri";
import { ThemeMode } from "@pigdata/store/themeSlice";
import MyLoading from "@pigdata/components/MyLoading";

const { Column } = Table;
interface Props {
  data: InfraData[];
  loading: boolean;
  theme: ThemeMode;
}

const TableInfraList: React.FC<Props> = ({ data, loading, theme }) => {
  //useState
  const [open, setOpen] = useState<boolean>(false);
  const [userData, setUserData] = useState<InfraData>();

  const onChange: TableProps<InfraData>["onChange"] = (
    pagination,
    filters,
    sorter,
    extra
  ) => {
    console.log("params", pagination, filters, sorter, extra);
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            colorIcon: "#000000",
            colorIconHover: "#ffffff",
            headerBg: theme === "dark" ? "#99a6a3" : "#bdded9",
            rowHoverBg: theme === "dark" ? "#3d3d3d" : "#ebfbfc",
            padding: 0,
            colorBorderSecondary: "unset",
            colorBgContainer: "#27272709",
            borderColor: theme === "dark" && "#ffffff30",
            colorBorderBg: theme === "dark" && "#ffffff",
            colorText: theme === "dark" && "#e3e3e3",
          },
          Pagination: {
            colorPrimary: "#6e6e6e",
            colorPrimaryHover: "#6e6e6e",
            colorBgTextHover: "unset",
            colorBgTextActive: "#6e6e6e",
            colorText: "#6e6e6e",
            itemActiveBg: "#dbdbdb",
            itemSize: 24,
            colorIcon:
              theme === "dark" ? THEME_COLOR_WHITE_1 : TEXT_COLOR_BLACK,
            colorIconHover: THEME_COLOR_GREEN_4,
          },
        },
      }}
    >
      <Table
        dataSource={data}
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
        locale={{
          emptyText() {
            return (
              <div key={"nodata"}>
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
              </div>
            );
          },
        }}
        className={customStyle.infraTable}
        rowClassName={`${customStyle.itemRow}`}
        onChange={onChange}
      >
        <Column
          title="Host Name"
          dataIndex="host_name"
          onCell={(record: InfraData) => ({
            className: `${customStyle.itemCell}`,
            onClick: () => {
              return (
                setOpen(true),
                setUserData(
                  data.find((item) => item.host_name === record.host_name)
                )
              );
            },
            style: { padding: "0 6px" },
          })}
          onHeaderCell={() => ({ className: `${customStyle.itemHeaderCell}` })}
          key="host_name"
        />
        <Column
          title="IO Wait"
          dataIndex="avg_iowait"
          render={(value, record: InfraData, index) => {
            return (
              <GaugePercentage
                key={`iowait-${index}`}
                content={`${Number(record.avg_iowait).toFixed(2)}%`}
                percent={record.avg_iowait}
                colorFill={theme === "dark" ? "#0e7d2b" : "#00c6c9"}
                radius={"6px"}
              />
            );
          }}
          width={120}
          onCell={(record: InfraData) => ({
            className: `${customStyle.itemCell}`,
            onClick: () => {
              return (
                setOpen(true),
                setUserData(
                  data.find((item) => item.avg_iowait === record.avg_iowait)
                )
              );
            },
            style: { padding: "0 6px" },
          })}
          onHeaderCell={() => ({
            className: `${customStyle.itemHeaderCell}`,
          })}
          align="center"
          key="avg_iowait"
        />
        <Column
          title="Load"
          dataIndex="latest_load_15"
          key="latest_load_15"
          render={(value, record: InfraData, index) => {
            return (
              <GaugePercentage
                key={`load_15-${index}`}
                content={`${Number(record.latest_load_15).toFixed(2)}%`}
                percent={record.latest_load_15}
                colorFill={theme === "dark" ? "#1bcf2d" : "#00c6c9"}
                radius={"6px"}
              />
            );
          }}
          width={120}
          onCell={(record: InfraData) => ({
            className: `${customStyle.itemCell}`,
            onClick: () => {
              return (
                setOpen(true),
                setUserData(
                  data.find(
                    (item) => item.latest_load_15 === record.latest_load_15
                  )
                )
              );
            },
            style: { padding: "0 6px" },
          })}
          onHeaderCell={() => ({ className: `${customStyle.itemHeaderCell}` })}
          align="center"
        />
        <Column
          title="CPU"
          dataIndex="total_avg"
          key="total_avg"
          render={(value, record: InfraData, index) => {
            return (
              <GaugePercentage
                key={`cpu-${index}`}
                content={`${Number(record.total_avg).toFixed(2)}%`}
                percent={record.total_avg}
                colorFill={theme === "dark" ? "#1bcf2d" : "#00c6c9"}
                radius={"6px"}
              />
            );
          }}
          onCell={(record: InfraData) => ({
            className: `${customStyle.itemCell}`,
            onClick: () => {
              return (
                setOpen(true),
                setUserData(
                  data.find((item) => item.total_avg === record.total_avg)
                )
              );
            },
            style: { padding: "0 6px" },
          })}
          onHeaderCell={() => ({ className: `${customStyle.itemHeaderCell}` })}
          width={120}
          align="center"
        />
        <Column
          key="actionBtn"
          render={(value, record, index) => {
            return (
              <div
                className={customStyle.actionBtnContainer}
                key={`actionBtn-${index}`}
              >
                <button style={{ color: theme === "dark" && "#000000" }}>
                  <RiVolumeMuteFill />
                </button>
                <button style={{ color: theme === "dark" && "#000000" }}>
                  <FaChartArea />
                </button>
              </div>
            );
          }}
          onCell={() => ({ className: `${customStyle.itemCell}` })}
          onHeaderCell={() => ({ className: `${customStyle.itemHeaderCell}` })}
          width={72}
          align="right"
        />
      </Table>
      <DrawerContent
        open={open}
        setOpen={setOpen}
        dataUser={userData}   
      />
    </ConfigProvider>
  );
};

export default TableInfraList;
