import React from "react";
import { InfraData } from "../type";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import HostInfo from "./HostInfo";
import Processes from "./Processes";
import Network from "./Network";
import CopyToClipBoard from "@pigdata/components/CopyToClipBoard";
import { ConfigProvider, Drawer, Tabs, TabsProps, Typography } from "antd";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

interface DrawerProps {
  open: boolean;
  setOpen: (newOpem: boolean) => void;
  dataUser: InfraData;
}

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({ theme }));

const DrawerContent: React.FC<DrawerProps> = ({ open, setOpen, dataUser }) => {
  const { theme } = useSelector(selectData);

  const onChange = (key: string) => {

  };
  const closeDrawer = () => {
    setOpen(false);
  };

  const items: TabsProps["items"] = [
    {
      key: "hostInfo",
      label: "Host Info",
      children: <HostInfo />,
    },
    {
      key: "process",
      label: "Process",
      children: <Processes />,
    },
    {
      key: "Network",
      label: "Network",
      children: <Network />,
    },
  ];

  return (
    <ConfigProvider
      theme={{
        components: {
          Drawer: {
            padding: 0,
          },
        },
      }}
    >
      <Drawer
        open={open}
        onClose={closeDrawer}
        closable={false}
        closeIcon={null}
        width={"78vw"}
        styles={{
          body: {
            padding: 0,
            backgroundColor: theme === "dark" && "#302c34",
          },
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <Typography
              style={{
                fontSize: "1.25rem",
                color: theme === "dark" ? "#ffffff90" : "#000000",
                padding: "0 9px"
              }}
            >
              {`Host Name: ${dataUser?.host_name}`}
            </Typography>

            <CopyToClipBoard
              textCopy={dataUser?.host_name}
              placement="right"
            >
              <button>
                <ContentCopyIcon sx={{ color: theme === "dark" ? "#ffffff90" : "#00000060", }} />
              </button>
            </CopyToClipBoard>
          </div>
        </div>
        <div>
          <ConfigProvider
            theme={{
              components: {
                Tabs: {
                  itemSelectedColor: "#017480",
                  itemActiveColor: "#017480",
                  inkBarColor: "#017480",
                  itemHoverColor: "#017480",
                  itemColor: theme === "dark" ? "#ffffff90" : "#000000",
                  titleFontSize: 18,
                },
              },
            }}
          >
            <Tabs
              defaultActiveKey="hostInfo"
              items={items}
              onChange={onChange}
              style={{ padding: "0 9px", fontWeight: 600 }}
            />
          </ConfigProvider>
        </div>
      </Drawer>
    </ConfigProvider>
  );
};

export default DrawerContent;
