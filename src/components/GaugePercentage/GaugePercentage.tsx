import CustomStyle from "./GaugeStyle.module.scss";
import { CSSProperties } from "react";
interface Props {
  percent?: number;
  colorFill?: string;
  colorBase?: string;
  content?: number | string;
  radius?: number | string;
  style?: CSSProperties;
}

const GaugePercentage: React.FC<Props> = (props): JSX.Element => {
  const { percent, colorFill, colorBase, content, radius, style } = props;

  return (
    <div className={CustomStyle.gaugeContainer} style={style}>
      <div
        className={CustomStyle.gauge}
        style={
          {
            "--Radius": radius,
            "--colorFill": colorFill,
            "--colorBase": colorBase,
            "--percent": `${percent}%`,
          } as CSSProperties
        }
      >
        <p className={CustomStyle.gaugePercent}>{content}</p>
      </div>
    </div>
  );
};

export default GaugePercentage;
