// Libraries
import React from "react";

// Components
import ProcessesTable from "./ProcessesTable";

// Store
import { rootState } from "@pigdata/store/store";

// Redux
import { createSelector } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

// Design Components
import { Box, Typography } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";

type Props = {};
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector([themeState], (theme) => ({
  theme,
}));

const Processes = (props: Props) => {
  const { theme } = useSelector(selectData);
  return (
    <Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"flex-end"}
        gap="0.5rem"
      >
        <Box display={"flex"} alignItems={"center"} justifyContent={"center"}>
          <Box
            p="0.25rem"
            borderRadius={"8px 0px 0px 8px"}
            border={"1px solid #CCCCCC"}
          >
            <Typography
              color={theme === "light" ? "#1C2B34AD" : "white"}
              fontSize="12px"
            >
              Download as CSV
            </Typography>
          </Box>
          <Box
            p="0.25rem"
            borderRadius={"0px 8px 8px 0px"}
            border={"1px solid #CCCCCC"}
          >
            <Typography
              color={theme === "light" ? "#1C2B34AD" : "white"}
              fontSize="12px"
            >
              More
            </Typography>
          </Box>
        </Box>
        <Box
          alignItems={"center"}
          justifyContent={"center"}
          border={"1px solid #CCCCCC"}
          borderRadius={"8px"}
          p="0.25rem"
          display={"flex"}
          gap="0.25rem"
        >
          <SettingsIcon
            sx={{
              fontSize: "16px",
            }}
          />
          <Typography
            color={theme === "light" ? "#1C2B34AD" : "white"}
            fontSize="12px"
          >
            Options
          </Typography>
        </Box>
      </Box>
      <Box>
        <ProcessesTable />
      </Box>
    </Box>
  );
};

export default Processes;
