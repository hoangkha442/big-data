import React, { CSSProperties } from "react";
import customStyle from "./MyLoading.module.scss";

interface Props {
  ring1Color?: string;
  ring2Color?: string;
  dotColor?: string;
  style?: CSSProperties;
}

const MyLoading: React.FC<Props> = ({
  dotColor,
  ring1Color,
  ring2Color,
  style,
}): JSX.Element => {
  return (
    <div className={customStyle.loadingContainer} style={style}>
      <div className={customStyle.overlay}></div>
      <div className={customStyle.fancySpinner} style={style}>
        <div
          className={customStyle.ring}
          style={
            {
              "--ring1": ring1Color,
            } as CSSProperties
          }
        />
        <div
          className={customStyle.ring}
          style={{ "--ring2": ring2Color } as CSSProperties}
        />
        <div
          className={customStyle.dot}
          style={{ "--dot": dotColor } as CSSProperties}
        />
      </div>
    </div>
  );
};

export default MyLoading;
