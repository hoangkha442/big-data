/* eslint-disable @typescript-eslint/no-unused-vars */
// Libraries
import React from "react";

// Images
import apm from "./assets/images/menu/apm.png";
import im from "./assets/images/menu/im.png";
import network from "./assets/images/menu/network.png";
import asset from "./assets/images/menu/asset.png";
import alert from "./assets/images/menu/alert.png";
import { MenuItems } from "./components/Frame";
import { FaUserFriends } from "react-icons/fa";
import { FaServer } from "react-icons/fa";
import { VscServerProcess } from "react-icons/vsc";
import { FcMindMap } from "react-icons/fc";
import { PiListMagnifyingGlassLight } from "react-icons/pi";


export const sideMenu: MenuItems[] = [
  {
    key: "apm",
    label: "Application",
    icon: <img src={apm} style={{ height: 15 }} />,
    style: { alignItem: "center" },
    items: [{
      key: 'traces',
      label: 'Traces',
      icon: <PiListMagnifyingGlassLight color="white"/>,
      style: { alignItem: "center" },
      to: '/traces'
    }, {
      key: 'services',
      label: 'Services',
      icon: <FcMindMap color="white"/>,
      style: { alignItem: "center" },
      to: "/services",
    }]
  },
  {
    key: "infras",
    label: "Infrastructure",
    icon: <img src={im} style={{ height: 15 }} />,
    style: { alignItem: "center" },

    items: [{
      key: "im",
      label: "Infrastructure Monitoring",
      icon: <img src={im} style={{ height: 15 }} />,
      style: { alignItem: "center" },
      to: '/im'
    },
    {
      key: "network-device",
      label: "Network Device",
      icon: <img src={network} style={{ height: 15 }} />,
      style: { alignItem: "center" },
      to: "/ndm",
    }, {
      key: "Infrastructure-List",
      label: "InFrastructure List",
      icon: <FaServer style={{ height: 15 }} />,
      style: { alignItem: "center" },
      to: "/imf",
    }, {
      key: 'process',
      label: 'Process',
      icon: <VscServerProcess style={{ height: 15 }} />,
      style: { alignItem: 'center' },
      to: '/process'
    }, {
      key: "NetworkMap",
      label: "Network Map",
      icon: <img src={alert} style={{ height: 15 }} />,
      style: { alignItem: "center" },
      to: "/networkmap",
    },]
  },
  {
    key: "asset-management",
    label: "Asset Management",
    icon: <img src={asset} style={{ height: 15 }} />,
    style: { alignItem: "center" },
    to: "/am",
  },
  {
    key: "alert",
    label: "Alert Intelligence",
    icon: <img src={alert} style={{ height: 15 }} />,
    style: { alignItem: "center" },
  },
  {
    key: "real-user",
    label: "Real User Monitoring",
    icon: <FaUserFriends style={{ height: 15 }} />,
    style: { alignItem: "center" },
    to: "/real-user",
  },
  {
    key: "network-device-monitoring",
    label: "Network Device Monitoring",
    icon: <FaUserFriends style={{ height: 15 }} />,
    style: { alignItem: "center" },
    to: "/netowrkDM",
  },

];
