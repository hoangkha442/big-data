import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import React from "react";
import { useSelector } from "react-redux";

type Props = {
  title?: string;
  data?: any[];
  dataKey?: string;
  loading?: boolean;
  formatFn?: (data: any) => any;
  keyUnique?: any;
};

const theme = (state: rootState) => state.theme.theme;
const selectData = createSelector([theme], (theme) => ({ theme }));

const DisplayData: React.FC<Props> = ({
  title,
  data,
  dataKey,
  formatFn,
  keyUnique,
}): JSX.Element => {
  const { theme } = useSelector(selectData);
  return (
    <div>
      <span style={{ color: theme === "dark" ? "#ffffff90" : "#000000", fontWeight:400 }}>
        {title}
      </span>
      {data?.map((item, index) => (
        <span
          style={{
            display: "inline-block",

            marginLeft: "9px",
            color: theme === "dark" ? "#ffffff90" : "#000000",
          }}
          key={keyUnique ? keyUnique : index}
        >
          {formatFn ? formatFn(item[dataKey]) : item[dataKey]}
        </span>
      ))}
    </div>
  );
};

export default DisplayData;
