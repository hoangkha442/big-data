import React, { useState } from 'react';
import { createStyles, makeStyles } from '@mui/styles';
import { rootState } from '../../store/store';
import { createSelector, current } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { useSpring, animated } from '@react-spring/web';

interface VietNamMarkerProps {
    locationCode: string;
}

const selectTables = (state: rootState) => state.tables.tables;

const selectData = createSelector(
    [selectTables],
    (tables) => ({
        cities: tables['cityLoc'],
    })
);

const useStyles = makeStyles(() =>
    createStyles({
        svgdiv: {
            width: '10px',
            height: '10px',
            backgroundColor: 'red',
            overflow: 'hidden',
            fontSize: '12px'
        },
        flagContainer: {
            display: 'flex',
            alignItems: 'center',
            // Add more styles here if needed
        },
        flagIcon: {
            width: '24px',
            height: 'auto',
            marginRight: '8px',
        },
        countryName: {
            fontSize: '14px', // Adjust the size as needed
            fontWeight: '400', // Optional: Add font weight if desired
        },
    })
);

type LocationData = {
    [key: string]: string
}

type ResData = {
    [key: string]: number
}

const defColor = (status: string) => {
    if (status === "200") {
        return "#93fc51"
    } else if (status === "300") {
        return "#f5b145"
    } else if (status === "400") {
        return "#f75f54"
    } else return "#93fc51"
}

const province = (code: string) => {
    if (code === "HN") {
        return "Hà Nội"
    } else if (code === "DN") {
        return "Đà Nẵng"
    } else return "Hồ Chí Minh"
}

const VietNamMarker: React.FC<VietNamMarkerProps> = ({ locationCode }) => {
    const { cities } = useSelector(selectData);
    const [statusCon, setStatusCon] = useState<number>(200)
    const [listISP, setListISP] = useState<LocationData>({})
    const [length, setLength] = useState<number>(0)
    const [avgRes, setAvgRes] = useState<ResData>({})
    const classes = useStyles();

    React.useEffect(() => {
        if (cities && cities.columns.length > 0) {
            const tempData: LocationData = {}
            const totalRes: ResData = {}
            const countRes: ResData = {}
            let tempStatus = 200;
            for (let i = 0; i < cities.columns[2].length; i++) {

                if (cities.columns[2][i] === locationCode) {
                    if (!tempData[cities.columns[1][i]]) {
                        tempData[cities.columns[1][i]] = cities.columns[3][i]
                        tempStatus = parseFloat(cities.columns[3][i])
                        if (!isNaN(parseFloat(cities.columns[4][i]))) {
                            totalRes[cities.columns[1][i]] = parseFloat(cities.columns[4][i])
                            countRes[cities.columns[1][i]] = 1
                        }
                    } else if (parseFloat(cities.columns[3][i]) >= 400) {
                        tempData[cities.columns[1][i]] = '400'
                        tempStatus = 400
                        if (!isNaN(parseFloat(cities.columns[4][i]))) {
                            totalRes[cities.columns[1][i]] = totalRes[cities.columns[1][i]] + parseFloat(cities.columns[4][i])
                            countRes[cities.columns[1][i]] = countRes[cities.columns[1][i]] + 1
                        }
                    } else if (parseFloat(cities.columns[3][i]) >= 300 && parseFloat(tempData[cities.columns[1][i]]) < 400) {
                        tempData[cities.columns[1][i]] = '300'
                        if (tempStatus < 400) {
                            tempStatus = 300
                        }
                        if (!isNaN(parseFloat(cities.columns[4][i]))) {
                            totalRes[cities.columns[1][i]] = totalRes[cities.columns[1][i]] + parseFloat(cities.columns[4][i])
                            countRes[cities.columns[1][i]] = countRes[cities.columns[1][i]] + 1
                        }
                    } else if (parseFloat(tempData[cities.columns[1][i]]) < 300) {
                        tempData[cities.columns[1][i]] = '200'
                        if (!isNaN(parseFloat(cities.columns[4][i]))) {
                            totalRes[cities.columns[1][i]] = totalRes[cities.columns[1][i]] + parseFloat(cities.columns[4][i])
                            countRes[cities.columns[1][i]] = countRes[cities.columns[1][i]] + 1
                        }
                    }
                }
            }
            Object.keys(totalRes).map((item) => { totalRes[item] = Math.round(totalRes[item] / countRes[item] * 100000) / 100 })
            setListISP(tempData)
            setStatusCon(tempStatus)
            setAvgRes(totalRes);
            setLength((province(locationCode).length - 6) * 3)
        }
    }, [locationCode, cities])

    return (<>
        <g transform="translate(-24,-28)">
            <svg
                version="1.1"
                id="marker"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 160 160"
                xmlSpace="preserve"
                fill="#d1d1d1"
                stroke="#d1d1d1"
                width="128px"
                height="128px"
            >
                <g id="SVGRepo_iconCarrier">
                    <circle cx="30" cy="30" fill={statusCon === 200 ? "#6eff7c" : (statusCon === 300 ? "#f7c94a" : "#ff5e6c")} r="40" stroke={statusCon === 200 ? "#00d93a" : statusCon === 300 ? "#f5bd25" : "#e80042"} strokeWidth="2">
                        <animate attributeName="r" from="8" to="30" dur="1.5s" begin="0s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="30" cy="30" stroke={"#fff"} strokeWidth={1.5} fill={statusCon === 200 ? "#00d93a" : (statusCon === 300 ? "#f5bd25" : "#e80042")} r="10" />
                </g>
            </svg>
        </g>
        <g transform={`translate(${-57 - length},-52)`}> <svg viewBox="0 0 128 128" height="128" width="128">
            <text x="30" y="30" fontWeight={500} fontFamily='Roboto' fill="#eef7c3">{province(locationCode)}</text>
        </svg>
        </g>
        <g transform="translate(-10,-55)">
            <svg viewBox="0 0 320 320" height="320" width="320">
                <line x1="10" y1="50" x2="70" y2="130" style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <line x1="70" y1="130" x2={110} y2={130} style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <defs>
                    <circle id="c" r="40" strokeWidth="20" fill="none" strokeDasharray="62.75 188.25" />
                </defs>
                <use xlinkHref="#c" x="170" y="130" stroke={`${'Viettel' in listISP ? defColor(listISP['Viettel']) : '#919191'}`} strokeDashoffset="0" />
                <use xlinkHref="#c" x="170" y="130" stroke={`${'FPT' in listISP ? defColor(listISP['FPT']) : '#919191'}`} strokeDashoffset="62.75" />
                <use xlinkHref="#c" x="170" y="130" stroke={`${'CMC' in listISP ? defColor(listISP['CMC']) : '#919191'}`} strokeDashoffset="125.5" />
                <use xlinkHref="#c" x="170" y="130" stroke={`${'VNPT' in listISP ? defColor(listISP['VNPT']) : '#919191'}`} strokeDashoffset="188.25" />

                <line x1="200" y1="100" x2={220} y2={80} style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <text x={180} y={75} fill="#FFF" fontSize={12} fontFamily='Roboto'>Viettel {'Viettel' in avgRes ? `${avgRes['Viettel']} ms` : 'No data'}</text>
                <line x1="200" y1="160" x2={220} y2={180} style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <text x={190} y={195} fill="#FFF" fontSize={12} fontFamily='Roboto'>FPT {'FPT' in avgRes ? `${avgRes['FPT']} ms` : 'No data'}</text>
                <line x1="140" y1="160" x2={120} y2={180} style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <text x={70} y={195} fill="#FFF" fontSize={12} fontFamily='Roboto'>CMC {'CMC' in avgRes ? `${avgRes['CMC']} ms` : 'No data'}</text>
                <line x1="140" y1="100" x2={120} y2={80} style={{ stroke: '#ebe8e8', strokeWidth: 1 }} />
                <text x={70} y={75} fill="#FFF" fontSize={12} fontFamily='Roboto'>VNPT {'VNPT' in avgRes ? `${avgRes['VNPT']} ms` : 'No data'}</text>
            </svg>
        </g>
    </>
    );
};

export default VietNamMarker;