import React from "react";
import { DropdownProps, Input, MenuProps } from "antd";
import { Dropdown } from "antd";
import Indicator, { StatusIndicator } from "./comps/Indicator";
import { CaretDownFilled } from "@ant-design/icons";
import DropdownIndicator from "./comps/DropdownIndicator";
import SelectTimeRange from "./comps/SelectTimeRange";
// import { signal } from "@preact/signals-react";
import DateRangeIndicator from "./comps/DateRangeIndicator";
import PresetPanel from "./comps/PresetPanel";
import { signal, useSignalEffect, } from "@preact/signals-react";
import { calculateTimePeriodFormatted, formatDate, generateTimes, parseDateString } from "./functions/searchCompFn";
import { useDispatch } from "react-redux";
import { setTimeState } from "@pigdata/store/timeModel";
import { LOCAL_STORAGE_KEY } from "@pigdata/constants/TagContanst";

type DisplayDropDownProps = "dropdown" | "select";

export type PositionContainer = {
    x: number;
    y: number
}

type SearchTimeProps = {
    shorttext: string,
    longtext: string,
    status: StatusIndicator,
    statusIn: string;
}


const searchParams: SearchTimeProps = localStorage.getItem(LOCAL_STORAGE_KEY) ? JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) : {
    shorttext: '15m',
    longtext: '15 minutes',
    status: 'live',
    statusIn: 'LIVE'
}

export const valueDropdown = signal<string>(`Past ${searchParams?.longtext}` || "Past 15 minutes")
const valueSelect = signal<string>(`Past ${searchParams?.longtext}` || "Past 15 minutes")
export const timeFromCalendar = signal<[Date | null, Date | null]>([null, null])
export const timeFromPreset = signal<[Date | null, Date | null]>([null, null])

const SearchBar = () => {

    const [selectDisplay, setSelectDisplay] = React.useState<
        DisplayDropDownProps
    >("select");
    const [isLive, setIsLive] = React.useState<StatusIndicator>(searchParams?.status || "live");
    const [indicator, setIndicator] = React.useState<string>(searchParams?.statusIn || "LIVE");
    const [suffixElement, setSuffixElement] =
        React.useState<React.ReactNode>(null);
    const [showDatePicker, setShowDatePicker] = React.useState(false)
    const [openDropdown, setOpenDropDown] = React.useState(false)
    const timeoutRef = React.useRef<number | null>(null);
    const [panelPosition, setPanelPosition] = React.useState<PositionContainer | null>(null)
    const [showPresetPanel, setShowPresetPanel] = React.useState(false)

    const presetRef = React.useRef<HTMLDivElement>(null)
    const dispatch = useDispatch();

    const handleClick = (
        shorttext: string,
        longtext: string,
        status: StatusIndicator
    ) => {

        const resultGenerate = generateTimes(shorttext);
        dispatch(setTimeState(shorttext));
        valueDropdown.value = `${resultGenerate.timePassed} - ${resultGenerate.currentTime}`
        valueSelect.value = `Past ${longtext}`;
        setIsLive(status);

        if (status === "live") {
            setIndicator("LIVE");
            const localS: SearchTimeProps = {
                shorttext: shorttext,
                longtext: longtext,
                status: status,
                statusIn: 'LIVE'
            }
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localS))
        } else {
            setIndicator(shorttext);
            const localS: SearchTimeProps = {
                shorttext: shorttext,
                longtext: longtext,
                status: status,
                statusIn: shorttext
            }
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localS))
        }
        setOpenDropDown(false)
    };

    const handleOpenChange: DropdownProps['onOpenChange'] = (nextOpen, info) => {
        if (info.source === 'trigger' || nextOpen) {
            setOpenDropDown(nextOpen);
            setShowDatePicker(false);
            setShowPresetPanel(false)
        }
    };

    const handleMouseEnterPreset = () => {
        // Clear the previous timeout (if any)
        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
        }

        // Set the new state and update the ref with the new timeout ID
        setShowPresetPanel(true);
        timeoutRef.current = null;
    };

    const handleMouseLeavePreset = () => {
        // Set a new timeout and update the ref with the timeout ID
        timeoutRef.current = window.setTimeout(() => {
            setShowPresetPanel(false);
            timeoutRef.current = null;
        }, 300);
    };

    React.useEffect(() => {
        dispatch(setTimeState(searchParams?.shorttext || '15m'));
    },[])

    const items: MenuProps["items"] = [
        {
            key: "1",
            label: (
                <DropdownIndicator
                    shortTitle="15m"
                    longTitle="15 minutes"
                    status="live"
                />
            ),
            onClick: () => handleClick("15m", "15 minutes", "live"),
        },
        {
            key: "2",
            label: (
                <DropdownIndicator
                    shortTitle="30m"
                    longTitle="30 minutes"
                    status="normal"
                />
            ),
            onClick: () => handleClick("30m", "30 minutes", "normal"),
        },
        {
            key: "3",
            label: (
                <DropdownIndicator shortTitle="1h" longTitle="1 hour" status="normal" />
            ),
            onClick: () => handleClick("1h", "1 hour", "normal"),
        },
        {
            key: "4",
            label: (
                <DropdownIndicator
                    shortTitle="4h"
                    longTitle="4 hours"
                    status="normal"
                />
            ),
            onClick: () => handleClick("4h", "4 hours", "normal"),
        },
        {
            key: "5",
            label: (
                <DropdownIndicator shortTitle="1d" longTitle="1 day" status="normal" />
            ),
            onClick: () => handleClick("1d", "1 day", "normal"),
        },
        {
            key: "6",
            label: (
                <DropdownIndicator shortTitle="2d" longTitle="2 days" status="normal" />
            ),
            onClick: () => handleClick("2d", "2 days", "normal"),
        },
        {
            key: "7",
            label: (
                <DropdownIndicator shortTitle="7d" longTitle="1 week" status="normal" />
            ),
            onClick: () => handleClick("1w", "1 week", "normal"),
        },
        {
            key: "8",
            label: (<DateRangeIndicator />),
            onClick: () => setShowDatePicker(true)
        },
        {
            key: '9',
            label: (
                <>
                    {showPresetPanel && (<PresetPanel panelPosition={panelPosition} />)}
                    <div style={{ width: '100%' }}>
                        Show more option
                    </div>
                </>

            ),
            onMouseEnter: handleMouseEnterPreset,
            onMouseLeave: handleMouseLeavePreset
        }
    ];

    React.useEffect(() => {
        if (presetRef.current) {
            const currentPosition = presetRef.current;
            setPanelPosition({ x: currentPosition.clientLeft + currentPosition.clientWidth, y: currentPosition.clientTop - 4 })

        }
    }, [presetRef.current])

    const menuProps: MenuProps = {
        items,
        onClick: () => setSelectDisplay('select')
    };
    const datePicker: MenuProps["items"] = [{
        key: "0",
        label: (
            <SelectTimeRange
                //  setTimeValue={timeValue} 
                timeValue={timeFromCalendar}
            />
        )
    }]
    const showDatePickerProps: MenuProps = {
        items: datePicker,
    }

    useSignalEffect(() => {
        if (timeFromCalendar.value[0] !== null && timeFromCalendar.value[1] !== null) {
            let newInputTimeValue = ''
            let isNotNull = true;
            timeFromCalendar.value.forEach((item, index) => {
                const spacing = index === 0 ? '' : ' - '
                if (!item) {
                    newInputTimeValue = newInputTimeValue + spacing + '__'
                    isNotNull = false;
                } else {
                    newInputTimeValue = newInputTimeValue + spacing + formatDate(item)
                }
            })
            // setValueDropdown(newInputTimeValue)
            valueDropdown.value = newInputTimeValue
            valueSelect.value = newInputTimeValue
            const titleIndicator = calculateTimePeriodFormatted(timeFromCalendar.value)
            dispatch(setTimeState(titleIndicator));
            setIndicator(titleIndicator)
            setIsLive('normal')
            if (isNotNull) {
                setOpenDropDown(false)
            }
        }
    })


    return (
        <>
            <Dropdown
                menu={showDatePicker ? showDatePickerProps : menuProps}
                placement="bottom"
                arrow={{ pointAtCenter: true }}
                open={openDropdown}
                trigger={["click"]}
                onOpenChange={handleOpenChange}
            >
                <div className="carfu-Wrapper" ref={presetRef} style={{ display: 'flex' }}>
                    <Input
                        style={{ width: 400, height: 40 }}
                        prefix={<Indicator status={isLive} title={indicator} />}
                        suffix={suffixElement}
                        onMouseOver={() => {
                            setSuffixElement(<CaretDownFilled />);
                        }}
                        onMouseOut={() => {
                            setSuffixElement(null);
                        }}
                        onClick={() => {
                            setSelectDisplay('dropdown');
                        }}
                        onChange={(value) => { valueDropdown.value = value.target.value }}
                        value={selectDisplay === "select" ? valueSelect : valueDropdown as any}
                    />
                </div>
            </Dropdown>
        </>
    );
};

export default SearchBar;
