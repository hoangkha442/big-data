import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import customStyle from "./NetworkDeviceMonitoring.module.scss";
import { DeviceData } from "./type";
import TableNDM from "./TableNDM";
import SideFilter from "./SideFilter";


import { calc } from "antd/es/theme/internal";
import Loader from "../Loading";
import DrawerNDM from "./DrawerNDM";
import ChartNDM from "./ChartNDM";

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const NetworkDeviceMonitoring: React.FC = (): JSX.Element => {
  //useSelector
  const { theme, time } = useSelector(selectData);
  //hook
  const fetchData = useAuth();

  //useState
  const [rawData, setRawdata] = useState<DeviceData[]>([]);
  const [renderData, setRenderData] = useState<DeviceData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [checkInterface, setCheckInterface] = useState<string[]>([]);
  const [checkDeviceName, setCheckDeviceName] = useState<string[]>([]);
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [deviceDetail, setDeviceDetail] = useState<string>("")

  //function
  const onClose = () => {
    setOpenDrawer(false);
  };

  //useEffect
  useEffect(() => {
    setIsLoading(true);
    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/device-overview",
        time: "90d",
      })
      .then((data: any) => {
        if (data.result) {
          const firstData = data.result;
          const arrayed = Object.keys(firstData).map((item) => {
            return firstData[item];
          });

          const convertData = arrayed?.map((item, index) => {
            return {
              key: `${item.snmp_host}-${index}`,
              interface: item.interface,
              "snmp.ifBandwidthInUsage32.rate":
                item["snmp.ifBandwidthInUsage32.rate"],
              "snmp.ifBandwidthOutUsage32.rate":
                item["snmp.ifBandwidthOutUsage32.rate"],
              snmp_host: item.snmp_host,
              status: item.status,
            };
          });

          setRawdata(convertData);
        }
      })
      .catch((err: any) => {
        console.log("err", err);
      })
      .finally(() => {
        setIsLoading(false);
      });

    setTimeout(() => {
      if (renderData.length === 0) {
        setIsLoading(false);
      }
    }, 6000);
  }, [time]);

  useEffect(() => {
    const filtered = rawData.filter((item) => {
      const flag =
        checkInterface?.find((itemName) => itemName === item.interface) &&
        checkDeviceName?.find((itemName) => itemName === item.snmp_host);
      return flag !== undefined;
    });
    setRenderData(filtered);
  }, [rawData, checkDeviceName, checkInterface]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <div
            className={customStyle.ndmContainer}
            style={{ display: "flex", justifyContent: "flex-start" }}
          >
            <div
              style={{ padding: 9, width: 270 }}
              className={customStyle.ndmSideBar}
            >
              <SideFilter
                dataFilter={rawData}
                setCheckDeviceName={setCheckDeviceName}
                setCheckInterface={setCheckInterface}
                isLoading={isLoading}
              />
            </div>
            <div
              style={{
                padding: 9,
              }}
              className={customStyle.ndmContent}
            >
              <ChartNDM />
              <TableNDM
                renderData={renderData}
                isLoading={isLoading}
                setOpenDrawer={setOpenDrawer}
                setDeviceDetail={setDeviceDetail}
              />
            </div>
          </div>
          <DrawerNDM onClose={onClose} openDrawer={openDrawer} deviceDetail={deviceDetail} />
        </>
      )}
    </>
  );
};

export default NetworkDeviceMonitoring;
