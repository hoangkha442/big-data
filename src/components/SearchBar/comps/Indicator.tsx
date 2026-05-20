import React, { useState } from "react";
import { ClockCircleFilled, ThunderboltFilled } from "@ant-design/icons";
import { DEFAULT_LIVE_BGCOLOR, THEME_COLOR_WHITE_0, DEFAULT_NORMAL_BGCOLOR, DEFAULT_NORMAL_TEXTCOLOR } from "../../../constants/ThemeConstant";

export type StatusIndicator = "live" | "normal";

type IndicatorProps = {
  title: string;
  status: StatusIndicator;
};
type BgColor = typeof DEFAULT_LIVE_BGCOLOR | typeof DEFAULT_NORMAL_BGCOLOR
type TextColor = typeof THEME_COLOR_WHITE_0 | typeof DEFAULT_NORMAL_TEXTCOLOR
const Indicator = ({ title, status }: IndicatorProps) => {
  const [DisplayElement, setDisplayElement] = React.useState<React.ReactNode>(
    <ThunderboltFilled color="white" />
  );
  const [bgColor, setBgColor] = useState<BgColor>(DEFAULT_LIVE_BGCOLOR);
  const [textColor, setTextColor] = useState<TextColor>(THEME_COLOR_WHITE_0);
  React.useEffect(() => {
    if (status === "normal") {
      setDisplayElement(<ClockCircleFilled color={THEME_COLOR_WHITE_0} />);
      setBgColor(DEFAULT_NORMAL_BGCOLOR);
      setTextColor(DEFAULT_NORMAL_TEXTCOLOR);
    } else {
      setDisplayElement(<ThunderboltFilled color={THEME_COLOR_WHITE_0} />);
      setBgColor(DEFAULT_LIVE_BGCOLOR);
      setTextColor(THEME_COLOR_WHITE_0);
    }
  }, [status]);
  return (
    <>
      <div
        style={{
          color: textColor,
          display: "flex",
          flexDirection: "row",
          backgroundColor: bgColor,
          borderRadius: 5,
          width: 55,
          height: 25,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 5,
        }}
      >
        {DisplayElement}

        <div style={{ marginLeft: 3 }}>{title}</div>
      </div>
    </>
  );
};

export default Indicator;
