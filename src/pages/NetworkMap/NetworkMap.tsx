import React, { useState } from "react";
import style from "./NetworkMap.module.scss";
import {
  Button,
  ConfigProvider,
  Divider,
  Dropdown,
  Input,
  Select,
  Tooltip,
  Typography,
} from "antd";
import {
  AreaChartOutlined,
  EyeInvisibleOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { FaMagic } from "react-icons/fa";
import NetworkChart from "@pigdata/components/NetworkChart";
import { MenuProps } from "antd/lib";
import TableNetwork from "@pigdata/components/TableNetwork";
const NetworkMap = () => {
  const [toggleChart, setToggleChart] = useState<boolean>(true);
  console.log("toggleChart", toggleChart);
  const [totalChart, setTotalChart] = useState<string[]>([
    "TCP retransmit (%)",
    "Established",
    "TCP Jitter",
  ]);

  //
  const allTypeChart = ["TCP retransmit (%)", "Established", "TCP Jitter"];
  const items: MenuProps["items"] = allTypeChart.map((item) => {
    return {
      label: <div onClick={() => handleAddChart(item)}>{item}</div>,
      key: item,
    };
  });

  const handleDelChart = (index: number) => {
    const newTotalChart = totalChart.filter((_, i) => i !== index);
    setTotalChart(newTotalChart);
  };
  const handleAddChart = (value: string) => {
    setTotalChart([...totalChart, value]);
  };

  //
  const [showFull, setShowFull] = useState<boolean>(false);
  const [contentShowFull, setContentShowFull] = useState<string>("");

  const handleShowFull = (content: string) => {
    setShowFull(true);
    setContentShowFull(content);
  };
  return (
    <div style={{ padding: "12px" }}>
      <div className={style.networkRecommended}>
        <div className={style.btnContainer}>
          <Button className={style.hideBtn}>
            <EyeInvisibleOutlined /> Hide
          </Button>
        </div>
        <div className={style.recommendedContent}>
          <div className={style.recommendedLeft}>
            <p>Recommended</p>
            <span>Queries</span>
          </div>
          <div className={style.recommendedRight}>
            <Tooltip
              color="yellow"
              title={<span>hello</span>}
              arrow={true}
              placement="bottom"
            >
              <div className={style.recommendedRightItem}>
                <div className={style.itemContentContainer}>
                  <FaMagic
                    style={{ fontSize: "1.3rem", color: "rgb(151, 71, 255)" }}
                  />
                  <div className={style.itemContent}>
                    <p>Find dependencies of</p>
                    <span>host:</span>
                  </div>
                </div>
                <div className={style.itemBtnContainer}>
                  <Button>
                    <SearchOutlined /> Run Query
                  </Button>
                </div>
              </div>
            </Tooltip>
            <Tooltip
              color="yellow"
              title={<span>hello</span>}
              arrow={true}
              placement="bottom"
            >
              <div className={style.recommendedRightItem}>
                <div className={style.itemContentContainer}>
                  <FaMagic
                    style={{ fontSize: "1.3rem", color: "rgb(151, 71, 255)" }}
                  />
                  <div className={style.itemContent}>
                    <p>Inspect network health for</p>
                    <span>short_image:</span>
                  </div>
                </div>
                <div className={style.itemBtnContainer}>
                  <Button>
                    <SearchOutlined /> Run Query
                  </Button>
                </div>
              </div>
            </Tooltip>
          </div>
        </div>
      </div>
      <div className={style.NetworkTool} style={{ padding: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
          className={style.networkSearch}
        >
          <ConfigProvider
            theme={{
              components: {
                Select: {
                  borderRadius: 0,
                  optionPadding: 0,
                },
                Input: {
                  borderRadius: 0,
                },
              },
            }}
          >
            <Typography
              style={{
                border: "1px solid #27272712",
                padding: "4px",
                background: "#e2e5ed",
              }}
            >
              Search For
            </Typography>

            <Input prefix={<SearchOutlined />} style={{ width: "81%" }} />
          </ConfigProvider>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            marginTop: "12px",
            marginLeft: "30px",
          }}
        >
          <ConfigProvider
            theme={{
              components: {
                Select: {
                  borderRadius: 0,
                },
              },
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              className={style.networkSelect}
            >
              <Typography
                style={{
                  border: "1px solid #27272712",
                  padding: "4px",
                  background: "#e2e5ed",
                }}
              >
                View clients as
              </Typography>
              <Select style={{ width: 150 }} />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              className={style.networkSelect}
            >
              <Typography
                style={{
                  border: "1px solid #27272712",
                  padding: "4px",
                  background: "#e2e5ed",
                }}
              >
                View clients as
              </Typography>
              <Select style={{ width: 150 }} />
            </div>
          </ConfigProvider>
        </div>
      </div>

      <Divider plain />

      <div className={style.networkChartContainer}>
        <button
          className={style.showChartBtn}
          onClick={() => setToggleChart(!toggleChart)}
        >
          <RightOutlined
            style={{
              transform: toggleChart ? "rotate(90deg)" : "rotate(0)",
              transition: "all 0.3s",
              marginRight: 6,
            }}
          />
          <AreaChartOutlined style={{ marginRight: 6 }} />
          Summary Graphs
        </button>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            height: toggleChart ? "100%" : "0",
            overflow: "hidden",
            transition: "all 0.05s",
          }}
        >
          {totalChart?.map((chart, index) => {
            return (
              <div
                style={{
                  width:
                    totalChart.length === 3
                      ? "33%"
                      : totalChart.length === 2
                      ? "45%"
                      : "96%",
                }}
                key={chart}
              >
                <NetworkChart
                  defaultType={chart}
                  key={chart}
                  delChart={handleDelChart}
                  indexChart={index}
                  showFullScreen={handleShowFull}
                />
              </div>
            );
          })}
          {totalChart.length < 3 ? (
            <div style={{ textAlign: "center", padding: 9 }}>
              <Dropdown
                menu={{ items }}
                placement="bottomCenter"
                trigger={["click"]}
              >
                <PlusOutlined
                  style={{
                    color: "#004950",
                    border: "1px solid #004950",
                    width: 45,
                    height: 90,
                    justifyContent: "center",
                    borderRadius: 9,
                    background: "#00495012",
                  }}
                />
              </Dropdown>
            </div>
          ) : null}
        </div>
      </div>

      <div>
        <div className={style.toolTable}></div>
        <TableNetwork />
      </div>
    </div>
  );
};

export default NetworkMap;
