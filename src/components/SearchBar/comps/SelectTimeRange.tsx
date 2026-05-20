import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import { MantineProvider } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { Signal } from "@preact/signals-react";

type SelectTimeRangeProps = {
    // setTimeValue: React.Dispatch<[Date | null, Date | null]>;
    timeValue: Signal
};
// export const timeValue = signal<[Date | null, Date | null]>([null, null])

const SelectTimeRange = ({
    //  setTimeValue 
    timeValue
}: SelectTimeRangeProps) => {

    return (
        <MantineProvider defaultColorScheme="light">
            <DatePicker

                size='md'
                type="range"
                // onChange={setTimeValue}
                onChange={(value) => timeValue.value = value}
                style={{ display: 'flex', justifyContent: 'space-around' }}
            />
        </MantineProvider>
    );
};

export default SelectTimeRange;
