import { LoadingOutlined } from "@ant-design/icons";
import { THEME_COLOR_GREEN_1, THEME_COLOR_GREEN_3, THEME_COLOR_GREEN_4, THEME_COLOR_GREEN_7, THEME_COLOR_WHITE_2 } from "@pigdata/constants/ThemeConstant";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { Spin, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface Props {
  deviceDetail?: string;
}

interface BandwidthData {
  name: string;
  value: number;
  title: string;
}

const themeState = (state: rootState) => state.theme.theme;
const timeState = (state: rootState) => state.time.time;
const selectData = createSelector([themeState, timeState], (theme, time) => ({
  theme,
  time,
}));

const InfoDeviceDetails: React.FC<Props> = ({ deviceDetail }): JSX.Element => {
  const fetchData = useAuth();
  const { theme, time } = useSelector(selectData);

  //useState
  const [bandwidthData, setBandwidthData] = useState<BandwidthData[]>([]);
  const [isLoading, setIsLoading] = useState<Boolean>(false);
  //useEffect
  useEffect(() => {
    setIsLoading(true);
    fetchData
      .fetchData({
        path: "/api/v1/collector/ndm/bandwidth-medium-usage",
        time: "90d",
        Device: deviceDetail,
      })
      .then((data: any) => {
        setIsLoading(true);
        if (data?.result) {
          const formattedData = data?.result.map(
            (item: { name: string; value: number }) => {
              return {
                name: item.name,
                value: item.value,
                title:
                  item.name === "snmp.ifBandwidthInUsage32.rate"
                    ? "InBound ThroughPut"
                    : "OutBound ThroughPut",
              };
            }
          );
          setBandwidthData(formattedData);
        }
      })
      .catch((err) => {
        console.log("err", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
      setTimeout(() => {
        setIsLoading(false);
      }, 9000);
  }, [time, deviceDetail]);

  //other

  return (
    <div style={{ padding: 9 }}>
      <Typography
        style={{
          fontSize: "1rem",
          textTransform: "uppercase",
          fontWeight: 600,
          color: theme === "dark" ? THEME_COLOR_GREEN_7 : "#27272790",
        }}
      >
        device information
      </Typography>
      <div>
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Spin
              indicator={<LoadingOutlined spin />}
              style={{ color: theme === "dark" ? THEME_COLOR_GREEN_4 : THEME_COLOR_GREEN_1 }}
              size="large"
            />
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center" }}>
            {bandwidthData?.map((item) => {
              return (
                <div
                  style={{ padding: "9px 0px", width: "24%" }}
                  key={item.name}
                >
                  <span style={{ fontWeight: 600, textTransform: "uppercase", color: theme === "dark" && THEME_COLOR_WHITE_2 }}>
                    {item.title}
                  </span>
                  <p style={{ color: theme === "dark" && THEME_COLOR_WHITE_2}}>{item.value}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoDeviceDetails;
