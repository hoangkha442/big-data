
import { FlamechartContainer } from '@pigdata/components/Chart/FlameChartContainer'
import { DistributedTrace, convertToProfile } from "@pigdata/components/Chart/function/TraceConvert";
import { rootState } from "@pigdata/store/store";
import { createSelector } from "@reduxjs/toolkit";
import React from "react";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { ServiceType } from "../Map/TransformData";
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from "@pigdata/constants/ServiceGraphConstant";
import { DataNode } from "antd/es/tree";
import { darkTheme } from '@pigdata/components/Chart/themes/dark-theme'
import { lightTheme } from '@pigdata/components/Chart/themes/light-theme'
import { lightGrayTheme } from '@pigdata/components/Chart/themes/light-gray-theme'
import { Spin } from 'antd';
import Loader from '@pigdata/pages/Loading';

// import useSWR from "swr";

// const fetcher = (url) => fetch(url).then((r) => r.json());

const presetTheme = {
    dark: darkTheme,
    light: lightTheme,
    lightGray: lightGrayTheme
};
const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        themeMode: theme,
    })
);

type TraceProps = {
    traceData: DistributedTrace[];
    dataType: ServiceType[];
    isLoading: boolean;
}

export const getColorValue = (typeValue: string): string => {
    switch (typeValue) {
        case 'Database':
            return DATABASE_COLOR;
        case 'Queue':
            return QUEUE_COLOR;
        case 'Web':
            return WEB_COLOR;
        case 'Backend':
            return BACKEND_COLOR;
        case 'Cache':
            return CACHE_COLOR;
        default:
            return DEFAULT_COLOR;
    }
};


const FlameChart = ({ traceData, dataType, isLoading }: TraceProps) => {
    // const { data } = useSWR(
    //     "https://raw.githubusercontent.com/EYHN/garbage/e95952343fb87dfd30dfb25f68adb1c0a465eb98/Profile-20220930T215047.json",
    //     fetcher
    // );
    const { themeMode } = useSelector(selectData)


    const profile = useMemo(() => {
        // if (data) {
        //     console.log('rawdata', data)
        //     const importdata = importMainThreadProfileFromChromeTimeline(data);
        //     console.log('importdata', importdata)
        //     // return importdata
        // }
        if (traceData && dataType && traceData.length > 0) {
            const typeService = {}
            console.log('traceData',traceData)
            const typeExist = traceData.map((trace) =>{
                return trace.serviceName
            })

            const uniqueTypes = Array.from(new Set(typeExist));
            dataType.forEach((item) => {
                typeService[item.service_name] = item.type_service
            })

            const profileData = convertToProfile(traceData, typeService)
            // const uniqueService = new Set(dataType)
            const treeDataNode: DataNode[] = uniqueTypes.map((item) => {
                const colorValue: string = getColorValue(typeService[item]);

                const thisTitle: React.ReactNode = <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '20%', backgroundColor: colorValue }}></div>
                    <div style={{ paddingLeft: '10px' }}>{item}</div>
                </div>

                return {
                    key: item,
                    title: thisTitle,
                }
            })
            console.log(profileData)
            return {
                profile: profileData,
                treeData: [
                    {
                        title: 'Service List',
                        key: 'ServiceList',
                        children: treeDataNode,
                    }
                ]
            }
        }
        return null;

    }, [traceData, dataType]);

    // const [theme, setTheme] = useState("light");

    return (
        <div
            className="AnotherTrace"
            style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                height: "calc(100vh - 190px)"
            }}
        >
            {/* <div>
                <p>
                    <label htmlFor="theme-select">theme:</label>
                    <select
                        id="theme-select"
                        value={theme}
                        onChange={(e) => setTheme(e.currentTarget.value)}
                    >
                        {Object.keys(presetTheme).map((k) => (
                            <option value={k}>{k}</option>
                        ))}
                    </select>
                </p>
            </div> */}
            <div style={{ flexGrow: 1 }}>
                {profile && !isLoading ? (
                    <FlamechartContainer profile={profile.profile}
                        theme={presetTheme[themeMode]}
                        typeProfile={profile.treeData}
                    //  renderTooltip={(frame,flameChart, theme) => <>Not now</>}
                    />
                ) : (<Loader />)}
            </div>
        </div>
    );
}

export default FlameChart
