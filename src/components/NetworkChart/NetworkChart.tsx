import {
  Button,
  ConfigProvider,
  Popover,
  Radio,
  RadioChangeEvent,
  Select,

  SelectProps,

  Tooltip,
} from "antd";
import { useState } from "react";
import TcpRetransmitPercent from "./TcpRetransmitPercent";
import Established from "./Established";
import TcpJitter from "./TcpJitter";
import {
  EditOutlined,
  EyeInvisibleOutlined,
  FullscreenOutlined,
} from "@ant-design/icons";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import {
  TEXT_COLOR_BLACK,
  TEXT_COLOR_WHITE,
  THEME_COLOR_DARK,
  THEME_COLOR_GREEN_2,
} from "@pigdata/constants/ThemeConstant";

interface Props {
  defaultType?: string;
  delChart?: (index: number) => void;
  indexChart?: number;
  showFullScreen?: (content: string) => void;
}

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const NetworkChart: React.FC<Props> = ({
  defaultType,
  delChart,
  indexChart,
  showFullScreen,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  const options: SelectProps[] = [
    { value: "TCP retransmit (%)" },
    { value: "Established" },
    { value: "TCP Jitter" },
  ];

  //useState
  const [desChart, setDesChart] = useState<string>(defaultType);
  const [typeChart, setTypeChart] = useState<string>("line");
  const [open, setOpen] = useState<boolean>(false);

  //function
  const handleChange = (value: string) => {
    setDesChart(value);
  };
  
  const handleTypeChart = (e: RadioChangeEvent) => {
    setTypeChart(e.target.value);
  };
 
  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  return (
    <div style={{ padding: 6 }}>
      <div
        style={{
          borderBottom: "1px solid",
          borderColor: "#272727",
          paddingBottom: "9px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <ConfigProvider
          wave={{ disabled: true }}
          theme={{
            components: {
              Select: {
                selectorBg: theme === "dark" && "#017480",
                colorText: theme === "dark" && TEXT_COLOR_WHITE,
                optionSelectedBg: theme === "dark" && "#004950aa",
                colorTextDisabled: theme === "dark" && TEXT_COLOR_WHITE,
                optionActiveBg: theme === "dark" && "#004950aa",
                colorPrimaryBorderHover:"red"
              },
            },
          }}
        >
          <Select
            size={"middle"}
            defaultValue={desChart}
            onChange={handleChange}
            
            options={options}
            variant="outlined"
            suffixIcon={false}
            dropdownStyle={{
              borderRadius: "0px",
              width: "auto",
              backgroundColor: theme === "dark" && "#95d2ce",
            }}
          />
        </ConfigProvider>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Tooltip placement="top" title="Delete Chart">
            <EyeInvisibleOutlined
              onClick={() => delChart(indexChart)}
              style={{
                fontSize: "1.2rem",
                color: theme === "dark" ? "#ffffff90" : "#00000090",
                marginRight: 9,
              }}
            />
          </Tooltip>
          <Popover
            content={
              <Radio.Group value={typeChart} onChange={handleTypeChart}>
                <Radio.Button value="line" style={{ borderRadius: 0 }}>
                  Line
                </Radio.Button>
                <Radio.Button value="bar" style={{ borderRadius: 0 }}>
                  Bar
                </Radio.Button>
                <Radio.Button value="area" style={{ borderRadius: 0 }}>
                  Area
                </Radio.Button>
              </Radio.Group>
            }
            trigger={"click"}
            open={open}
            onOpenChange={handleOpenChange}
          >
            <Tooltip placement="top" title="Edit Chart">
              <EditOutlined
                style={{
                  fontSize: "1.2rem",
                  color: theme === "dark" ? "#ffffff90" : "#00000090",
                  marginRight: 9,
                }}
              />
            </Tooltip>
          </Popover>
          <Tooltip placement="top" title="Full Screen">
            <FullscreenOutlined
              onClick={() => showFullScreen(desChart)}
              style={{
                fontSize: "1.2rem",
                color: theme === "dark" ? "#ffffff90" : "#00000090",
                marginRight: 9,
              }}
            />
          </Tooltip>
        </div>
      </div>
      <div style={{ width: "100%", height: "auto" }}>
        {desChart === "TCP retransmit (%)" ? (
          <TcpRetransmitPercent typeChart={typeChart} />
        ) : desChart === "Established" ? (
          <Established typeChart={typeChart} />
        ) : (
          <TcpJitter typeChart={typeChart} />
        )}
      </div>
    </div>
  );
};

export default NetworkChart;
