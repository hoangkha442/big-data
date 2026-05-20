import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";

import CloseIcon from "@mui/icons-material/Close";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";

import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { HostInfoType } from "./HostInfoType";
import DisplayData from "./DisplayData";
import MyLoading from "@pigdata/components/MyLoading";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { ConfigProvider, Divider, Input, Spin, Typography } from "antd";
import { LoadingOutlined, SearchOutlined } from "@ant-design/icons";
import {
  DARKMODE_BG_COLOR_TAG,
  LIGHTMODE_BG_COLOR_TAG,
  TEXT_COLOR_BLACK,
  THEME_COLOR_GREEN_1,
  THEME_COLOR_GREEN_3,
  THEME_COLOR_WHITE_0,
  THEME_COLOR_WHITE_1,
} from "@pigdata/constants/ThemeConstant";
import SystemInfo from "./SystemInfo";
import CopyToClipBoard from "@pigdata/components/CopyToClipBoard";
import Loader from "@pigdata/pages/Loading";

const options = [{ label: "options1", value: "option1" }];
const theme = (state: rootState) => state.theme.theme;
const time = (state: rootState) => state.time.time;
const selectData = createSelector([theme, time], (theme, time) => ({
  theme,
  time,
}));

const HostInfo = () => {
  const { time, theme } = useSelector(selectData);
  const fetchData = useAuth();
  //useState
  const [addTag, setAddTag] = React.useState(false);
  const [input, setInput] = useState("");
  const [tagContainer, setTagContainer] = useState<string[]>([]);
  const [dataHostInfo, setDataHostInfo] = useState<HostInfoType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  //function
  const handleDeleteTag = (value: string) => {
    const filteredTags = tagContainer.filter((item) => item !== value);
    setTagContainer(filteredTags);
  };

  //useEffect
  useEffect(() => {
    fetchData
      .fetchData({
        path: "/api/v1/collector/host-info/host-info",
        host: "k8s-worker1",
        time: "10d",
      })
      .then((data: any) => {
    
        setDataHostInfo(data.result);
        setIsLoading(false);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
        // Handle error here
      });
  }, [time]);

  return (
    <div style={{ position: "relative" }}>
      {isLoading ? (
        <div style={{ width: "100%", height: "93vh" }}>
          <Loader />
        </div>
      ) : (
        <div>
          <div>
            <div>
              <Typography
                style={{
                  fontWeight: 500,
                  fontSize: "1rem",
                  textTransform: "uppercase",
                  color: "#939393",
                  marginBottom: 1.5,
                }}
              >
                system
              </Typography>
              <DisplayData
                data={dataHostInfo}
                dataKey="IP"
                loading={isLoading}
                title="IP Address:"
                keyUnique={"IP"}
              />
              <DisplayData
                data={dataHostInfo}
                dataKey="num_cores"
                loading={isLoading}
                title="CPU Cores:"
                keyUnique={"num_cores"}
              />
              <DisplayData
                data={dataHostInfo}
                dataKey="num_cores"
                loading={isLoading}
                title="Logical cores:"
              />
              <DisplayData
                data={dataHostInfo}
                dataKey="memory"
                loading={isLoading}
                title="Memory:"
                formatFn={(memory) =>
                  `${(memory * 0.00000000093132).toFixed(2)}G`
                }
                keyUnique={"memory"}
              />
            </div>
          </div>
          <Divider />
          <div>
            <div
              style={{
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <Typography
                style={{
                  marginRight: 3,
                  color: theme === "dark" ? "#ffffff90" : "#000000",
                }}
              >
                Tags:
              </Typography>
              <ConfigProvider
                theme={{
                  components: {
                    Input: {
                      borderRadius: 0,
                      addonBg: theme === "dark" ? "#95d2ce" : "",
                      colorBorder: "#95d2ce",
                      hoverBorderColor: "#95d2ce",
                      colorBorderSecondary: "unset",
                      colorInfoBorderHover: "unset",
                      colorBgContainer:
                        theme === "dark" ? "#272727" : "#ffffff",
                      activeBorderColor: "#95d2ce",
                      colorText:
                        theme === "dark" ? "#95d2ce" : TEXT_COLOR_BLACK,
                      activeBg: "#95d2ce30",
                    },
                  },
                }}
                wave={{ disabled: true }}
              >
                <Input
                  style={{ width: "81%", padding: "1px 3px" }}
                  prefix={<SearchOutlined style={{ color: "#939393" }} />}
                  allowClear
                />
              </ConfigProvider>
            </div>
            <div style={{ marginBottom: 12 }}>
              <Typography
                style={{
                  marginBottom: 0.9,
                  color: theme === "dark" ? "#ffffff90" : "#000000",
                }}
              >
                PigData:
              </Typography>
              {dataHostInfo ? (
                <Typography
                  style={{
                    display: "inline-block",
                    fontSize: "12px",
                    border: "1px solid transparent",
                    borderRadius: "3px",
                    cursor: "pointer",
                    transition: "0.3s",
                    marginLeft: 27,
                  }}
                >
                  <CopyToClipBoard
                    placement="right"
                    sx={{
                      cursor: "pointer",
                      padding: "3px 6px",
                      borderRadius: 1,
                      backgroundColor:
                        theme === "dark"
                          ? DARKMODE_BG_COLOR_TAG
                          : LIGHTMODE_BG_COLOR_TAG,
                      color:
                        theme === "dark"
                          ? THEME_COLOR_WHITE_1
                          : THEME_COLOR_GREEN_3,
                      "&:hover": {
                        backgroundColor: "#02464f",
                        color: "#ffffff",
                      },
                    }}
                    textCopy={`${dataHostInfo[0]?.host_name}`}
                  >
                    <span>{`Host:${dataHostInfo[0]?.host_name}`}</span>
                  </CopyToClipBoard>
                </Typography>
              ) : null}
            </div>
            <div>
              <div>
                <Typography
                  style={{ color: theme === "dark" ? "#ffffff90" : "#000000" }}
                >
                  USER:
                </Typography>
                <div className="tagsContainer" style={{ minHeight: 45 }}>
                  {tagContainer.map((item: string) => {
                    return (
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: "1px solid #004950aa",
                          borderRadius: 3,
                          marginRight: 3,
                        }}
                        key={item}
                      >
                        <span style={{ padding: "0 3px" }}>{item}</span>
                        <button
                          onClick={() => handleDeleteTag(item)}
                          style={{
                            borderLeft: "1px solid #004950aa",
                            transition: "0.3s ease",
                          }}
                          className="hover:bg-[#004950aa]"
                        >
                          <CloseIcon />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {addTag ? (
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                    }}
                  >
                    <ConfigProvider
                      theme={{
                        components: {
                          Input: {
                            borderRadius: 0,
                            addonBg: "#95d2ce",
                            colorBorder: "#95d2ce",
                            hoverBorderColor: "#95d2ce",
                            colorBorderSecondary: "unset",
                            colorInfoBorderHover: "unset",
                            colorBgContainer:
                              theme === "dark" ? "#272727" : "#ffffff",
                            activeBorderColor: "#95d2ce",
                            colorText:
                              theme === "dark" ? "#95d2ce" : TEXT_COLOR_BLACK,
                            activeBg: "#95d2ce30",
                          },
                        },
                      }}
                    >
                      <Input
                        style={{ width: 300, padding: "1.5px 6px" }}
                        value={input}
                        onChange={(e) => {
                          setInput(e.target.value);
                        }}
                      />
                    </ConfigProvider>
                    <button
                      type="submit"
                      style={{
                        border: "1px solid #004950aa",
                        transition: " 0.6s ease",
                        backgroundColor: "#004950aa",
                        color: "#ffffff",
                      }}
                      onClick={() => {
                        if (input.length !== 0) {
                          setTagContainer([...tagContainer, input]);
                          setInput("");
                        }
                      }}
                    >
                      <AddIcon />
                    </button>
                  </div>
                  <div style={{ marginTop: 9 }}>
                    {tagContainer.length > 0 ? (
                      <button
                        style={{
                          height: "30px",
                          marginRight: 9,
                          backgroundColor: "#004950aa",
                          border: "1px solid #004950aa",
                          padding: 3,
                          color: "#ffffff",
                          borderRadius: 3,
                        }}
                      >
                        Save Tags
                      </button>
                    ) : (
                      <button
                        style={{
                          height: "30px",
                          marginRight: 9,
                          border: "1px solid #004950aa",
                          padding: 3,
                          borderRadius: 3,
                        }}
                        disabled
                      >
                        Save Tags
                      </button>
                    )}
                    <button
                      style={{
                        width: "auto",
                        height: "30px",
                        border: "1px solid #00000072",
                        padding: "0 6px",
                        transition: " 0.6s ease",
                        backgroundColor: "#5c9dff",
                      }}
                      onClick={() => {
                        return (
                          setAddTag(false), setTagContainer([]), setInput("")
                        );
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAddTag(true)}
                  style={{
                    border: "1px solid",
                    borderColor: "divider",
                    color: theme === "dark" ? "#ffffff90" : "#000000",
                    padding: 3,
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <DriveFileRenameOutlineIcon
                    sx={{ color: theme === "dark" ? "#ffffff90" : "#00000060" }}
                  />{" "}
                  Add Tags
                </button>
              )}
            </div>
          </div>
          <Divider />

          <SystemInfo system={dataHostInfo} />
        </div>
      )}
    </div>
  );
};

export default HostInfo;
