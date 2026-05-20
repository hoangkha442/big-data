import React, { useState } from "react";
import { data } from "../../data/DemoDataRealUser";

import style from "./RealUserStyle.module.scss";

import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import { Avatar, Box, Button, Typography } from "@mui/material";
import dayjs from "dayjs";
import CircleIcon from "@mui/icons-material/Circle";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

export interface Props {}

const RealUserMonitor = (props: Props) => {
  const rows = data;
  const columns: GridColDef<(typeof rows)[number]>[] = [
    {
      field: "user",
      headerName: "User",
      flex: 1,
      renderCell(params) {
        return (
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              height: "100%",
              fontSize: "1.25rem",
            }}
          >
            <Avatar sx={{ marginRight: 1 }} />
            <Typography>
              <a href="">{params.row.userId}</a>
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "dateTime",
      headerName: "Time",
      flex: 1,
      renderCell(params) {
        const date = new Date(params.row.startTs);
        const duration = new Date(params.row.duration);
        return (
          <Box sx={{ height: "100%", margin: "auto" }}>
            <Typography>{dayjs(date).format("MMM D, H:mm A")}</Typography>
            <Typography
              sx={{ color: "#00000060", fontSize: "15px", fontWeight: 500 }}
            >
              {params.row.eventsCount > 1
                ? `${params.row.eventsCount} Events`
                : `${params.row.eventsCount} Event`}{" "}
              <CircleIcon sx={{ fontSize: "0.27rem", marginX: 1.2 }} />{" "}
              {duration.getMinutes() ? `${duration.getMinutes()}m` : null}
              {duration.getSeconds() ? `${duration.getSeconds()}s` : null}
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "location",
      headerName: "Location",
      flex: 1,
      renderCell(params) {
        return (
          <Box>
            {params.row.userCountry === "VN" ? (
              <Typography
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <span
                  className="fi fi-vn"
                  style={{
                    border: "1px solid transparent",
                    borderRadius: 6,
                    overflow: "hidden",
                    fontSize: "18px",
                  }}
                ></span>
                Việt Nam
              </Typography>
            ) : (
              params.row.userCountry
            )}
            <Typography
              sx={{ color: "#00000060", fontSize: "15px", fontWeight: 500 }}
            >
              {params.row.userBrowser}
            </Typography>
          </Box>
        );
      },
    },
    {
      field: "action",
      headerName: "Action",
      headerAlign: "right",
      cellClassName: "actionBtn",
      disableColumnMenu: true,
      sortable: false,
      renderCell() {
        return (
          <Button>
            <PlayCircleIcon />
          </Button>
        );
      },
    },
  ];
  return (
    <Box
      p={3}
      height={"81vh"}
      sx={{
        "& .MuiDataGrid-root": {
          border: "none",
        },

        "& .MuiDataGrid-topContainer": {
          marginBottom: 3,
          "& .MuiDataGrid-columnHeader": {
            background: `#274c77 `,
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "#fff",
          },
        },

        "& .MuiDataGrid-footerContainer": {
          borderTop: "none",
          background: `#274c77`,
          color: "#fff",
        },
        "& .actionBtn": {
          "& button": {
            "& svg": {
              color: "#000 !important",
            },
          },
        },
        "& .MuiDataGrid-sortIcon": {
          color: "#fff ",
        },
        "& .MuiDataGrid-menuIcon": {
          "& button": {
            color: "#fff",
          },
        },
        "& .MuiTablePagination-root": {
          color: "#fff",
          "& .MuiSvgIcon-root": {
            color: "#fff",
          },
        },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(row) => row.userUuid}
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 12,
            },
          },
        }}
        pageSizeOptions={[12, 18, 24]}
        sx={{
          "& .MuiDataGrid-cell:hover": {
            width: "30%",
          },
        }}
        slots={{
          toolbar: GridToolbar,
        }}
      />
    </Box>
  );
};

export default RealUserMonitor;
