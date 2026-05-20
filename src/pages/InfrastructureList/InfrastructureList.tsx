import React, { useEffect, useState } from "react";
import HeaderComponent from "./HeaderComponent";
import { InfraData } from "./type";

import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";

import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import TableInfraList from "./TableInfraList";
import Loader from "../Loading";
import { DARKMODE_BG_COLOR } from "@pigdata/constants/ThemeConstant";

const timeStore = (state: rootState) => state.time.time;
const themeStore = (state: rootState) => state.theme.theme;

const selectData = createSelector([themeStore, timeStore], (theme, time) => ({
  theme,
  time,
}));

const InfrastructureList = () => {
  const { theme, time } = useSelector(selectData);
  const fetchData = useAuth();
  const [infraData, setInfraData] = useState<InfraData[]>([]);
  console.log('infraData', infraData)
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    fetchData
      .fetchData({
        path: "/api/v1/collector/host-info/host-list",
        host: "*",
        time: "10d",
      })
      .then((data: any) => {
        if (data.result) {
          const fetchedData = data.result.map((item, index) => {
            return {
              key: `${item.host_name}-${index}`,
              avg_iowait: item.avg_iowait,
              host_name: item.host_name,
              latest_load_15: item.latest_load_15,
              total_avg: item.total_avg,
            };
          });

          setInfraData(fetchedData);
        }
        setIsLoading(false);
      })
      .catch((err: any) => {
        console.log(err);
      });
  }, [time]);

  return (
    <div style={{backgroundColor:theme === "dark" && DARKMODE_BG_COLOR, minHeight:"93vh"}}>
      {isLoading ? (
        <div style={{ height: "93vh" }}>
          <Loader />
        </div>
      ) : (
        <div>
          <HeaderComponent />
          <div style={{ padding: 9 }}>
            <TableInfraList
              data={infraData}
              loading={isLoading}
              theme={theme}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default InfrastructureList;
