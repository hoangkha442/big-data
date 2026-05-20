import { CaretDownOutlined } from "@ant-design/icons";
import MyLoading from "@pigdata/components/MyLoading";
import TableProcess from "@pigdata/components/TableProcess";
import { TEXT_COLOR_BLACK } from "@pigdata/constants/ThemeConstant";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { ConfigProvider, Input, Select } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const Processes: React.FC = (): JSX.Element => {
  const { theme } = useSelector(selectData);

  //useState
  const [pageLoading, setPageLoading] = useState<boolean>(true);
  const [selectSearch, setSelectSearch] = useState<string>("host");
  const [searchInput, setSearchInput] = useState<string>("");




  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          padding: "18px 9px",
        }}
      >
        <ConfigProvider
          theme={{
            components: {
              Select: {
                borderRadius: 0,
                colorBorder: "unset",
                colorBgContainer: "#95d2ce",
              },
              Input: {
                borderRadius: 0,
                addonBg: "#95d2ce",
                colorBorder: "#95d2ce",
                hoverBorderColor: "#95d2ce",
                colorBorderSecondary: "unset",
                colorInfoBorderHover: "unset",
                colorBgContainer: theme === "dark" ? "#272727" : "#ffffff",
                activeBorderColor: "#95d2ce",
                colorText: theme === "dark" ? "#95d2ce" : TEXT_COLOR_BLACK,
              },
              Button: {
                colorPrimaryHover: "unset",
              },
            },
          }}
        >
          <Select
            options={[
              { value: "host", label: "Host" },
              { value: "containerId", label: "Container_ID" },
            ]}
            defaultValue={selectSearch}
            style={{ width: "auto"}}
            onChange={(value) => setSelectSearch(value)}
            suffixIcon={<CaretDownOutlined />}
            popupMatchSelectWidth={false}
          />
          <Input.Search
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            addonBefore={
              selectSearch === "host" ? (
                <div
                  style={{
                    color: TEXT_COLOR_BLACK,
                  }}
                >
                  Host:
                </div>
              ) : (
                <div
                  style={{
                    color: TEXT_COLOR_BLACK,
                  }}
                >
                  Container:
                </div>
              )
            }
            enterButton={<div style={{ color: TEXT_COLOR_BLACK }}>Search</div>}
            allowClear
          />
        </ConfigProvider>
      </div>
      <TableProcess searchKey={searchInput}  />
    </div>
  );
};

export default Processes;
