import { SearchOutlined } from "@ant-design/icons";
import NoData from "@pigdata/components/NoData";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { ConfigProvider, Input, Select, Table } from "antd";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

type Props = {};
interface LogDataType{
  date: Date;
  services: string;
  host:string;
}
const time = (state: rootState) => state.time.time;
const selectData = createSelector([time], (time) => ({ time }));
const Logs = () => {
  const { time } = useSelector(selectData);
  const fetchData = useAuth();
  const option = [
    { value: "traceId", label: "Trace ID" },
    { value: "host", label: "Host" },
  ];
  const { ip } = useSelector((state: rootState) => state.ip);
  const [selectSearch, setSelectSearch] = useState(option[0].value);
  const [logData, setLogData] = useState();
 
  const data = [];
  const columns = [];

  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/logs/table-dashboard",
        host: "ubuntu",
        time: "30d",
      })
      .then((data: any) => {
        setLogData(data);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, []);
  return (
    <div style={{ marginTop: "12px", padding: "12px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <ConfigProvider
          theme={{
            components: {
              Select: {
                borderRadius: 0,
              },
              Input: {
                borderRadius: 0,
              },
            },
          }}
        >
          <Select
            options={option}
            defaultValue={selectSearch}
            style={{ width: "9%" }}
            onChange={(value) => setSelectSearch(value)}
          />
          <Input
            addonBefore={selectSearch === "traceId" ? `Trace ID: ${ip}` : ""}
            addonAfter={<SearchOutlined />}
          />
        </ConfigProvider>
      </div>
      <Table
        dataSource={data}
        columns={columns}
        locale={{
          emptyText() {
            return (
              <div>
                <NoData />
              </div>
            );
          },
        }}
      ></Table>
    </div>
  );
};

export default Logs;
