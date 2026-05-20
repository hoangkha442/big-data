import { ScheduleFilled } from "@ant-design/icons";
import { DEFAULT_NORMAL_BGCOLOR, DEFAULT_NORMAL_TEXTCOLOR } from '../../../constants/ThemeConstant';

type Props = {

}

const DateRangeIndicator = (props: Props) => {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-start",
            }}
        >
            <div
                style={{
                    color: DEFAULT_NORMAL_TEXTCOLOR,
                    display: "flex",
                    flexDirection: "row",
                    backgroundColor: DEFAULT_NORMAL_BGCOLOR,
                    borderRadius: 5,
                    width: 55,
                    height: 25,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 5,
                }}
            >
                <ScheduleFilled />

            </div>
            <div>Select Time Range</div>
        </div >
    )
}
export default DateRangeIndicator