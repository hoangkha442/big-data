import Indicator, { StatusIndicator } from "./Indicator";

type DropdownIndicatorProps = {
  status: StatusIndicator;
  shortTitle: string;
  longTitle: string;
};

const DropdownIndicator = ({
  status,
  shortTitle,
  longTitle,
}: DropdownIndicatorProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      <Indicator status={status} title={shortTitle} />
      <div>Past {longTitle}</div>
    </div>
  );
};

export default DropdownIndicator;
