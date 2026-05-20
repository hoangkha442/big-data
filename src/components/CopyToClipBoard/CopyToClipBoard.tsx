import {
  Box,
  SxProps,
  Tooltip,
  TooltipClasses,
  TooltipProps,
} from "@mui/material";
import React, { ReactNode, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";

interface Props {
  textCopy?: string;
  tooltipClasses?: TooltipClasses;
  children?: ReactNode;
  placement?:
    | "bottom-end"
    | "bottom-start"
    | "bottom"
    | "left-end"
    | "left-start"
    | "left"
    | "right-end"
    | "right-start"
    | "right"
    | "top-end"
    | "top-start"
    | "top";
  sx?: SxProps;
  ClassName?: string;
}

const CopyToClipBoard = ({
  textCopy,
  ClassName,
  children,
  placement,
  sx,
}: Props) => {
  const [copied, setCopied] = useState<boolean>(false);
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2100);
  };
  return (
    <Tooltip
      title={copied ? "Copied" : "Click to Copy"}
      arrow
      placement={placement}
      sx={sx}
      className={ClassName}
    >
      <Box>
        <CopyToClipboard text={textCopy} onCopy={handleCopy}>
          {children}
        </CopyToClipboard>
      </Box>
    </Tooltip>
  );
};

export default CopyToClipBoard;
