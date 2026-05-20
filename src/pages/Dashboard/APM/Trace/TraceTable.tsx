import React, { CSSProperties, useEffect, useMemo, useState } from "react";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { ITable } from "@pigdata/util/Search";
import { MaterialReactTable, type MRT_ColumnDef } from "material-react-table";
import {
  Box,
  ThemeProvider,
  Tooltip,
  Typography,
  createTheme,
} from "@mui/material";
// import { CustomProvider, Drawer, Loader } from 'rsuite';
import { ConfigProvider, Drawer, Tabs, TabsProps, Checkbox } from "antd";
import { IListing } from "@pigdata/util/ConvertType";
import { setIpState } from "@pigdata/store/ipModel";
import TraceChart from "./TraceChart";
import { FaDatabase, FaLayerGroup, FaGlobe, FaGofore } from "react-icons/fa";
import { PiWebhooksLogoBold, PiStack } from "react-icons/pi";
import {
  BarChartOutlined,
  CloseOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import SpanList from "./SpanList";
import { AiOutlineCaretRight } from "react-icons/ai";
import { HiServer } from "react-icons/hi";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { setSpanState } from "@pigdata/store/spanModel";
import {
  BACKEND_COLOR,
  CACHE_COLOR,
  DATABASE_COLOR,
  DEFAULT_COLOR,
  QUEUE_COLOR,
  WEB_COLOR,
} from "@pigdata/constants/ServiceGraphConstant";
import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import { ServiceState } from "@pigdata/store/serviceModel";
import FlameChart from "./AnotherTrace";
import { ServiceType } from "../Map/TransformData";
import { setHostnameState } from "../../../../store/hostnameModel";
import {
  THEME_COLOR_GREEN_3,
  THEME_COLOR_GREEN_2,
  THEME_COLOR_GREEN_5,
} from "@pigdata/constants/ThemeConstant";

type DataType = {
  span_id: string;
  name: string;
  startTime: Date;
  duration: string;
  status: string;
  trace_id: string;
  serviceName: string;
  type: string;
  span: number;
  span_status: string;
};

const selectTable = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading["ServiceTrace"];
const languageState = (state: rootState) => state.language.selectedLanguage;
const themeState = (state: rootState) => state.theme.theme;
const timeRange = (state: rootState) => state.time.time;
const selectService = (state: rootState) => state.service;
const refreshState = (state: rootState) => state.refresh.refreshSwap

const selectData = createSelector([selectTable, isLoadingTable, themeState, languageState, timeRange, selectService, refreshState], (tables, loading, theme, language, time, service: ServiceState, refresh: boolean) => ({
  traceTable: tables['ServiceTrace'],
  loadingState: loading,
  theme,
  language,
  time,
  service,
  refresh
}));

type Props = {
  type: string;
  checkedKey: string[];
  checkedTypeKey: string[];
};

const TraceTable = ({ type, checkedKey, checkedTypeKey }: Props) => {
  const { theme, language, time, service, refresh } = useSelector(selectData);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingService, setIsLoadingService] = useState(false);
  const [isLoadingTraceTable, setIsLoadingTraceTable] = useState(false);
  const [isLoadingSpan, setIsLoadingSpan] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);

  const [openTrace, setOpenTrace] = React.useState(false);
  const [traceData, setTraceData] = React.useState("");
  const [traceName, setTraceName] = React.useState("");
  const [traceService, setTraceService] = React.useState("");
  const [isCheckOk, setIsCheckOk] = useState(true);
  const [isCheckError, setIsCheckError] = useState(true);
  const dispatch = useDispatch();
  const auth = useAuth();
  const [traceTable, setTraceTable] = useState<IListing[] | null>(null);

  const [traceDataSpan, setTraceDataSpan] = useState<any>(null);
  const [serviceType, setServiceType] = React.useState<ServiceType[] | null>(
    null
  );

  React.useEffect(() => {
    setIsLoadingService(true);
    auth
      .fetchData({
        path: "/api/v1/collector/apm/service-type",
        //   host: '*',
        limit: "100",
        time: time,
      })
      .then((data: any) => {
        // Assuming data is a string, set it to the state
        // setAmData(data);
        setServiceType(data.result);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
        // Handle error here
      })
      .finally(() => {
        setIsLoadingService(false);
      });
  }, [time, refresh]);

  useEffect(() => {
    if (traceData && traceData !== "") {
      setIsLoadingSpan(true);
      auth
        .fetchData({
          path: "/api/v1/collector/apm/trace-detail",
          //   host: '*',
          limit: "100",
          time: time,
          TraceId: traceData,
        })
        .then((data: any) => {
          // Assuming data is a string, set it to the state
          // setAmData(data);
          setTraceDataSpan(data.result);
        })
        .catch((error: any) => {
          console.error("Error fetching data:", error);
          // Handle error here
        })
        .finally(() => {
          setIsLoadingSpan(false);
        });
    } else {
      setIsLoadingSpan(true);
      auth
        .fetchData({
          path: "/api/v1/collector/apm/trace-detail",
          //   host: '*',
          limit: "100",
          time: time,
          TraceId: "*",
        })
        .then((data: any) => {
          // Assuming data is a string, set it to the state
          // setAmData(data);
          setTraceDataSpan(data.result);
        })
        .catch((error: any) => {
          console.error("Error fetching data:", error);
          // Handle error here
        })
        .finally(() => {
          setIsLoadingSpan(false);
        });
    }
  }, [traceData, time, refresh])

  useEffect(() => {
    setIsLoadingTraceTable(true);
    auth
      .fetchData({
        path: "/api/v1/collector/apm/trace-table",
        //   host: '*',
        limit: "100",
        time: time,
        Service: "*",
      })
      .then((data: any) => {
        // Assuming data is a string, set it to the state
        // setAmData(data);
        setTraceTable(data.result);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
        // Handle error here
      })
      .finally(() => {
        setIsLoadingTraceTable(false);
      });



  }, [time, service, refresh]);

  const convertTime = (time: string) => {
    if (parseFloat(time) < 1000) {
      return time + "μs";
    } else if (parseFloat(time) < 1000000) {
      return Math.round(parseFloat(time) / 10) / 100 + "ms";
    } else {
      return Math.round(parseFloat(time) / 10000) / 100 + "s";
    }
  };

  useEffect(() => {
    if (
      traceTable &&
      traceTable.length > 0 &&
      serviceType &&
      serviceType.length > 0
    ) {
      const filteredDatar = traceTable.filter(
        (record) => Object.keys(record).length > 0
      );
      const filterData: IListing[] = filteredDatar.map((data) => {
        return {
          ...data,
          duration: convertTime(data.duration),
        };
      });

      const typeService = {};

      serviceType.forEach((item) => {
        typeService[item.service_name] = item.type_service;
      });

      let newData = filterData.map((item) => {
        return {
          ...item,
          type: typeService[item.serviceName],
        };
      });
      console.log("newData", newData);
      setData(newData);
    }
  }, [traceTable, serviceType]);

  useEffect(() => {
    console.log("checked", checkedKey, checkedTypeKey);
    const newData = [];
    if (checkedKey) {
      data.forEach((item, index) => {
        if (
          checkedTypeKey.includes(item.type) &&
          checkedKey.includes(item.serviceName)
        ) {
          newData.push(item);
        }
      });
    }

    if (isCheckOk && isCheckError) {
      setFilterData(newData);
    } else if (isCheckOk && !isCheckError) {
      let currentData = newData.filter((item) => {
        if (item["span_status"] === "ok") {
          return item;
        }
      });
      setFilterData(currentData);
    } else if (!isCheckOk && isCheckError) {
      let currentData = newData.filter((item) => {
        if (item["span_status"] === "notok") {
          return item;
        }
      });
      setFilterData(currentData);
    } else {
      setFilterData([]);
    }
  }, [data, isCheckError, isCheckOk, checkedKey, checkedTypeKey]);

  useEffect(() => {
    if (!isLoadingService && !isLoadingTraceTable) {
      setIsLoading(false);
    } else setIsLoading(true);
  }, [isLoadingService, isLoadingTraceTable]);

  const lightTheme = createTheme({
    palette: {
      mode: "light",
      background: {
        default: "#fff",
      },
    },
  });
  const darkTheme = createTheme({
    palette: {
      mode: "dark",
      background: {
        default: "#000000",
      },
    },
  });

  const [isOk, setIsOk] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("Flame Graph");

  const handleClose = () => {
    dispatch(setSpanState({ service: "", span: "", type: "" }));
    setIsOk(false);
    setOpenTrace(false);
  };

  const handleAnimation = () => {
    if (openTrace && activeTab === "Flame Graph") {
      setIsOk(true);
    }
  };
  const handleTabChange = (activeKey: string) => {
    setActiveTab(activeKey);
    if (activeKey === "Flame Graph") {
      setTimeout(() => setIsOk(true), 50);
    } else {
      setIsOk(false);
    }
  };

  const handleChangeStatusOk = (e: CheckboxChangeEvent) => {
    setIsCheckOk(!isCheckOk);
  };

  const handleChangeStatusError = (e: CheckboxChangeEvent) => {
    setIsCheckError(!isCheckError);
  };

  const columns = useMemo<MRT_ColumnDef<DataType>[]>(
    () => [
      {
        accessorKey: "startTime",
        header: language === "EN" ? "Start Time" : "Thời điểm bắt đầu Truy vết",
        size: 230,
        Cell: ({ cell }) => {
          let cellValue = cell.getValue<string>();
          let [datePart, timePart] = cellValue.split(" ");
          let [year, month, day] = datePart.split("-");
          let date = new Date(
            parseInt(year),
            parseInt(month) - 1,
            parseInt(day)
          );
          let newMonth = date.toLocaleString("default", { month: "short" });
          let currentStatus = cell.row.original.span_status;
          return (
            <Box
              display="flex"
              gap="0.5rem"
              alignItems="center"
              borderRight={"0.75px solid #38363A"}
            >
              <Box
                width={"0.5rem"}
                height={"1.5rem"}
                borderRadius={"10px"}
                bgcolor={currentStatus === "ok" ? "#97DDA2" : "#E3554C"}
              ></Box>
              <Typography
                fontFamily={"Roboto Mono, Menlo"}
                color={theme === "dark" ? "#C4C6CA" : "black"}
                fontSize={"14px"}
                sx={{}}
              >
                {newMonth} {day} {timePart}
              </Typography>
            </Box>
          );
        },
      },
      {
        accessorKey: "serviceName",
        header: "Tên dịch vụ",
        size: 130,
        Cell: ({ cell }) => {
          let cellValue = cell.getValue<string>();
          if (cellValue.length > 15) {
            const firstThree = cellValue.slice(0, 15);
            cellValue = `${firstThree}...`;
          }
          return (
            <Tooltip title={cell.getValue<string>()}>
              <Box borderRight={"0.75px solid #38363A"}>
                <Typography
                  fontFamily={"Roboto Mono, Menlo"}
                  color={theme === "dark" ? "#C4C6CA" : "black"}
                  fontSize={"14px"}
                  sx={{}}
                >
                  {cellValue}
                </Typography>
              </Box>
            </Tooltip>
          );
        },
      },
      {
        accessorKey: "name",
        header: language === "EN" ? "Trace Name" : "Tên truy vết",
        size: 200,

        Cell: ({ cell }) => {
          let cellValue = cell.getValue<string>();
          if (cellValue.length > 25) {
            const firstThree = cellValue.slice(0, 25);
            cellValue = `${firstThree}...`;
          }

          return (
            <Box borderRight={"0.75px solid #38363A"}>
              <Tooltip title={cell.getValue<string>()}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  {cell.row.original.type === "Database" ? (
                    <div
                      style={{
                        backgroundColor: DATABASE_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <FaDatabase size={16} />
                    </div>
                  ) : cell.row.original.type === "Queue" ? (
                    <div
                      style={{
                        backgroundColor: QUEUE_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <FaLayerGroup size={16} />
                    </div>
                  ) : cell.row.original.type === "Web" ? (
                    <div
                      style={{
                        backgroundColor: WEB_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <FaGlobe size={16} />
                    </div>
                  ) : cell.row.original.type === "Backend" ? (
                    <div
                      style={{
                        backgroundColor: BACKEND_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <HiServer size={16} />
                    </div>
                  ) : cell.row.original.type === "Cache" ? (
                    <div
                      style={{
                        backgroundColor: CACHE_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <PiStack size={16} />
                    </div>
                  ) : (
                    <div
                      style={{
                        backgroundColor: DEFAULT_COLOR,
                        borderRadius: "20%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                        width: "22px",
                        height: "22px",
                        marginRight: "5px",
                      }}
                    >
                      <PiWebhooksLogoBold size={16} />
                    </div>
                  )}
                  <Typography
                    fontFamily={"Roboto Mono, Menlo"}
                    color={theme === "dark" ? "#C4C6CA" : "black"}
                    fontSize={"14px"}
                    sx={{}}
                  >
                    {cellValue}
                  </Typography>
                </div>
              </Tooltip>
            </Box>
          );
        },
      },

      {
        accessorKey: "duration",

        header: language === "EN" ? "Duration" : "Thời lượng",
        size: 100,
        Cell: ({ cell }) => {
          return (
            <Box borderRight={"0.75px solid #38363A"}>
              <Typography
                fontFamily={"Roboto Mono, Menlo"}
                color={theme === "dark" ? "#C4C6CA" : "black"}
                fontSize={"14px"}
                sx={{}}
              >
                {cell.getValue<string>()}
              </Typography>
            </Box>
          );
        },
      },
      {
        accessorKey: "status",
        header: "Trạng thái",
        size: 100,
        Cell: ({ cell }) => {
          let cellString = cell.getValue<string>();
          let cellValue = -1;

          if (!isNaN(parseFloat(cellString))) {
            cellValue = parseFloat(cellString);
          }
          return (
            <Box borderRight={"0.75px solid #38363A"}>
              {!isNaN(parseFloat(cellString)) ? (
                <Box
                  textAlign={"center"}
                  component="span"
                  sx={(theme) => ({
                    backgroundColor:
                      cellValue < 300
                        ? "#97DDA2"
                        : cellValue >= 300 && cellValue <= 400
                        ? "#ffcf21"
                        : "#E3554C",
                    borderRadius: "0.25rem",
                    color: "#333232",
                    maxWidth: "9ch",
                    fontWeight: 400,
                    p: "0.25rem",
                  })}
                >
                  {cellValue}
                </Box>
              ) : (
                <Box color="#1D1D1D"></Box>
              )}
            </Box>
          );
        },
        muiTableHeadCellProps: {
          sx: {
            textAlign: "center",
            fontFamily: "Roboto Mono, LMMono10",
            fontSize: "14px",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme === "light" ? "#EAF6FC" : "black",
          },
        },
        muiTableBodyCellProps: {
          sx: {
            fontFamily: "Roboto Mono, Menlo",
            paddingLeft: "2rem",
          },
        },
      },
      {
        accessorKey: "span",
        header: "Spans",
        size: 70,
        muiTableBodyCellProps: {
          sx: {
            fontFamily: "Roboto Mono, Menlo",
            textAlign: "right",
            paddingRight: "1.75rem",
          },
        },
      },
    ],
    [type, language, theme]
  );

  const items: TabsProps["items"] = [
    {
      key: "Flame Graph",
      label: (
        <span style={{ color: theme === "light" ? "#302c34" : "#eeeeee" }}>
          <BarChartOutlined />
          Flame Graph
        </span>
      ),
      children: (
        <div style={{ width: "100%", height: "100%" }}>
          <FlameChart
            traceData={traceDataSpan}
            dataType={serviceType}
            isLoading={isLoadingSpan}
          />
        </div>
      ),
    },
    {
      key: "Span List",
      label: (
        <span style={{ color: theme === "light" ? "#302c34" : "#eeeeee" }}>
          <UnorderedListOutlined />
          Span List
        </span>
      ),
      children: <SpanList dataSpan={traceDataSpan} dataType={serviceType} />,
    },
  ];

  const Icon = () => {
    switch (traceName) {
      case "Database":
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={DATABASE_COLOR}
          >
            <FaDatabase size={16} />
          </Box>
        );
      case "Queue":
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={QUEUE_COLOR}
          >
            <FaLayerGroup size={16} />
          </Box>
        );
      case "Web":
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={WEB_COLOR}
          >
            <FaGlobe size={16} />
          </Box>
        );
      case "Backend":
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={BACKEND_COLOR}
          >
            <HiServer size={16} />
          </Box>
        );
      case "Cache":
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={CACHE_COLOR}
          >
            <PiStack size={16} />
          </Box>
        );
      default:
        return (
          <Box
            sx={{
              borderRadius: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              width: "22px",
              height: "22px",
              marginRight: "5px",
            }}
            bgcolor={DEFAULT_COLOR}
          >
            <PiWebhooksLogoBold size={16} />
          </Box>
        );
    }
  };

  return (
    <>
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
        <div
          style={{
            boxShadow:
              theme === "light"
                ? "0 0 5px rgba(141, 76, 255, 0.5)"
                : "0 0 5px #8fffff",
          }}
        >
          <MaterialReactTable
            columns={columns}
            data={filterData}
            state={{
              isLoading: isLoading,
            }}
            initialState={{
              pagination: {
                pageSize: 15,
                pageIndex: 0,
              },
              density: "compact",
            }}
            enableColumnActions={false}
            enableColumnFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              onClick: () => {
                const traceId = row.original.trace_id;
                const name = row.original.type;
                const span_id = row.original.span_id;
                const type_span = row.original.type;
                const serviceName = row.original.serviceName;
                setTraceName(name);
                dispatch(
                  setSpanState({
                    span: span_id,
                    service: serviceName,
                    type: type_span,
                  })
                );
                setTraceService(row.original.serviceName);
                dispatch(setIpState(traceId));
                setTraceData(traceId);
                setOpenTrace(true);
              },
              hover: false,
              sx: {
                "&:hover": {
                  backgroundColor:
                    theme === "dark"
                      ? THEME_COLOR_GREEN_2
                      : THEME_COLOR_GREEN_3,
                  filter:
                    theme === "light" ? "brightness(0.8)" : "brightness(1.1)",
                  // mixBlendMode: 'color'
                },
                height: "6px",
              },
            })}
            muiPaginationProps={{
              sx: {
                "& .css-pdct74-MuiTablePagination-selectLabel": {
                  color: theme === "dark" ? "#FFFFFF" : "#242424",
                },
                "& .css-levciy-MuiTablePagination-displayedRows": {
                  color: theme === "dark" ? "#FFFFFF" : "#242424",
                },
              },
            }}
            muiTableHeadCellProps={{
              sx: {
                fontFamily: "Roboto Mono, LMMono10",
                fontSize: "14px",
                backgroundColor: theme === "light" ? "#EAF6FC" : "",
              },
            }}
            renderTopToolbarCustomActions={() => {
              return (
                <>
                  <Box
                    display="flex"
                    justifyContent={"center"}
                    alignItems={"center"}
                    gap="0.5rem"
                  >
                    <Checkbox
                      checked={isCheckOk}
                      onChange={handleChangeStatusOk}
                    />
                    <Box
                      mr="2rem"
                      display={"flex"}
                      gap="0.5rem"
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Box
                        width={"0.5rem"}
                        height={"1.25rem"}
                        borderRadius={"10px"}
                        bgcolor={"#97DDA2"}
                      ></Box>
                      <Typography
                        color={theme === "dark" ? "white" : "black"}
                        fontWeight={"bold"}
                        fontFamily={"Roboto Mono, Menlo"}
                        fontSize="12px"
                      >
                        Ok
                      </Typography>
                    </Box>

                    <Checkbox
                      checked={isCheckError}
                      onChange={handleChangeStatusError}
                    />
                    <Box
                      display={"flex"}
                      gap="0.5rem"
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Box
                        width={"0.5rem"}
                        height={"1.25rem"}
                        borderRadius={"10px"}
                        bgcolor={"#E3554C"}
                      ></Box>
                      <Typography
                        color={theme === "dark" ? "white" : "black"}
                        fontWeight={"bold"}
                        fontFamily={"Roboto Mono, Menlo"}
                        fontSize="12px"
                      >
                        Error
                      </Typography>
                    </Box>
                  </Box>
                </>
              );
            }}
          />
        </div>
      </ThemeProvider>
      <Drawer
        title={
          <div
            style={{
              color: theme === "light" ? "#302c34" : "#eeeeee",
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
            }}
          >
            <Icon /> {` Trace ID: ${traceData}`} <AiOutlineCaretRight />
            {language === "EN"
              ? ` Service name: ${traceService} `
              : ` Tên dịch vụ: ${traceService} `}{" "}
          </div>
        }
        width={1300}
        open={openTrace}
        onClose={() => handleClose()}
        style={{
          backgroundColor: theme === "dark" ? "#302c34" : "#eeeeee",
          color: theme === "light" ? "#302c34" : "#eeeeee",
        }}
        closable={true}
        closeIcon={
          <CloseOutlined
            style={{ color: theme === "light" ? "#302c34" : "#eeeeee" }}
          />
        }
        afterOpenChange={() => handleAnimation()}
      >
        <ConfigProvider
          theme={{
            components: {
              Tabs: {
                /* here is your component tokens */
                inkBarColor: "#14f1f5",
              },
            },
          }}
        >
          <Tabs defaultActiveKey="1" items={items} onChange={handleTabChange} />
        </ConfigProvider>
      </Drawer>
    </>
  );
};

export default TraceTable;
