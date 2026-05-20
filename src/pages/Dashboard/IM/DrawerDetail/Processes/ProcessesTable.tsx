// Libraries
import React, { useEffect } from "react";

// Material React Table
import { MaterialReactTable, type MRT_ColumnDef } from "material-react-table";

// Design Components
import { Box, Container, Typography } from "@mui/material";

// Types

import { useAuth } from "@pigdata/hooks/Authorization/AuthProvider";
import GaugePercentage from "@pigdata/components/GaugePercentage";

interface ProcesseData {
  full_command: string;
  pid: number;
  total_cpu: number;
  total_rss_memory: number;
}

const ProcessesTable = () => {
  const [dataTable, setDataTable] = React.useState<ProcesseData[]>([]);
  const [dataHostInfo, setDataHostInfo] = React.useState<any[]>([]);
  console.log("dataHostInfo[0]", dataHostInfo[0]?.memory);
  const [isLoading, setIsLoading] = React.useState(true);
  const fetch = useAuth();

  useEffect(() => {
    fetch
      .fetchData({
        path: "/api/v1/collector/process/table-dashboard",
        time: "10day",
        host: "*",
      })
      .then((data: any) => {
        setDataTable(data.result);
        setIsLoading(false);
        console.log("data", data);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
      });
  }, [dataTable, isLoading]);
  useEffect(() => {
    fetch
      .fetchData({
        path: "/api/v1/collector/host-info/host-info",
        time: "10day",
        host: "*",
      })
      .then((data: any) => {
        setDataHostInfo(data.result);

        console.log("data", data);
      })
      .catch((error: any) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  const columns = React.useMemo<MRT_ColumnDef<ProcesseData>[]>(
    () => [
      {
        accessorKey: "full_command",
        header: "Processes",
        enableColumnActions: false,
        flex: 1,
        maxSize: 900,
        size: 720,
      },
      {
        accessorKey: "pid",
        header: "PID",
        maxSize: 60,
        enableResizing: true,
        enableColumnActions: false,
        muiTableBodyCellProps: {
          align: "center",
        },
        muiTableHeadCellProps: {
          align: "center",
        },
      },
      {
        accessorKey: "total_cpu",
        header: "Total CPU %",
        maxSize: 60,
        enableResizing: true,
        enableColumnActions: false,
        Cell: ({ row }) => {
          return (
            <GaugePercentage
              percent={row.original.total_cpu < 1 ? 1 : row.original.total_cpu}
              color="blue"
              content={
                row.original.total_cpu < 1
                  ? "<1%"
                  : `${row.original.total_cpu}%`
              }
            />
          );
        },
        muiTableHeadCellProps: {
          align: "right",
        },
      },
      {
        accessorKey: "total_rss_memory",
        header: "RSS Memory",
        maxSize: 60,
        enableResizing: true,
        enableColumnActions: false,
        Cell: ({ row }) => {
          return (
            <GaugePercentage
              percent={
                row.original.total_rss_memory /
                  Number(dataHostInfo[0]?.memory) <
                1
                  ? 1
                  : row.original.total_rss_memory /
                    Number(dataHostInfo[0]?.memory)
              }
              color="blue"
              content={`${Number(
                row.original.total_rss_memory * 0.0000095367
              ).toFixed()}Mib`}
            />
          );
        },
        muiTableHeadCellProps: {
          align: "right",
        },
      },
    ],
    []
  );

  return (
    <Box p={3}>
      <MaterialReactTable
        state={{
          isLoading: isLoading,
        }}
        initialState={{
          pagination: {
            pageSize: 15,
            pageIndex: 0,
          },
        }}
        data={dataTable}
        columns={columns}
      />
    </Box>
  );
};

export default ProcessesTable;
