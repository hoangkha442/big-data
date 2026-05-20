import React, { useState } from 'react';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import { Fade, Tooltip } from '@mui/material';
import { formatResponseTime } from '../../ulti/DisplayTime';
import './world.css'
import { createStyles, makeStyles } from '@mui/styles';
import * as Flag from 'country-flag-icons/react/3x2'
import { getCountry } from 'iso-3166-1-alpha-2';
import { IListingWithIndex } from '../../dashboard/Overview/WorldMap';
import { IListing } from '../../ulti/ConvertType';

interface MarkerPopperProps {
    locationCode: string;
    data: IListing[];
}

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

const StatusCheck = (data: IListing[]) => {
    for (let i = 0; i < data.length; i++) {
        const status = parseFloat(data[i].status);
        if (status >= 400) {
            return 400;
        } else if (status >= 300 && status < 400) {
            return 300;
        }
    }
    return 200;
}

const MarkerPopper: React.FC<MarkerPopperProps> = ({ locationCode, data }) => {
    const [open, setOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [statusCon, setStatusCon] = useState<number>(200)
    const [countryFlag, setCountryFlag] = useState<React.JSX.Element>()
    const [currentLocationCode, setCurrentLocationCode] = useState<string>('');

    const handleButtonClick = (event) => {
        setAnchorEl(event.currentTarget);
        setOpen((previousOpen) => !previousOpen);
    };

    const canBeOpen = open && Boolean(anchorEl);
    const id = canBeOpen ? 'transition-popper' : undefined;


    const popperRef = React.useRef(null);

    const handleOutsideClick = (event) => {
        if (popperRef.current && !popperRef.current.contains(event.target)) {
            setOpen(false);
        }
    };

    React.useEffect(() => {
        window.addEventListener('mousedown', handleOutsideClick);

        return () => {
            window.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []);

    const classes = useStyles();
    React.useEffect(() => {

        if(locationCode !== currentLocationCode) 
        {
            setCurrentLocationCode(locationCode);
            const curStatus = StatusCheck(data)
            if (curStatus !== statusCon) {
                setStatusCon(curStatus)
            }
            const FlagComponent = Flag[locationCode]
            const countryName = getCountry(locationCode) !== "Korea, Republic of" ? getCountry(locationCode) : " Republic of Korea"
            const cFlag = (
                <span className={classes.flagContainer}>
                    {FlagComponent && <FlagComponent className={classes.flagIcon} title={locationCode} />}
                    <span className={classes.countryName}>{countryName}</span>
                </span>)
            if (cFlag !== countryFlag) {
                setCountryFlag(cFlag)
            }
        }
    }, [locationCode, data])

    return (<>
        <g transform="translate(-16,-20)">
            <svg
                version="1.1"
                id="marker"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 256 256"
                xmlSpace="preserve"
                fill="#d1d1d1"
                stroke="#d1d1d1"
                width="128px"
                height="128px"
                onClick={handleButtonClick}
            >
                <g id="SVGRepo_iconCarrier">
                    <circle cx="30" cy="30" fill={statusCon === 200 ? "#6eff7c" : (statusCon === 300 ? "#f7c94a" : "#ff5e6c")} r="40" stroke={statusCon === 200 ? "#00d93a" : statusCon === 300 ? "#f5bd25" : "#e80042"} strokeWidth="2">
                        <animate attributeName="r" from="8" to="30" dur="1.5s" begin="0s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite" />
                    </circle>
                    <Tooltip title={countryFlag} arrow enterDelay={0} placement='top-start' open PopperProps={{style:{zIndex:0}}}>
                        <circle cx="30" cy="30" stroke={statusCon ? "#282829" : "#fff"} strokeWidth={1.5} fill={statusCon === 200 ? "#00d93a" : statusCon === 300 ? "#f5bd25" : "#e80042"} r="10" />
                    </Tooltip>
                </g>
            </svg>
        </g>

        <Popper
            ref={popperRef}
            open={open}
            anchorEl={anchorEl}
            placement="bottom"
            disablePortal={false}
            id={id}
            transition
            sx={{ zIndex: 1500 }}
        >
            {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                    <Paper style={{ border: '3px solid #ccc', backgroundColor: 'white', color: '#000' }}>
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>URL</th>
                                    <th>Status</th>
                                    <th>Response Time</th>
                                    <th>Last Time Receive</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    data.map((item) => {
                                        return (
                                            <tr key={item.url}>
                                                <td>{item.url}</td>
                                                <td className={parseFloat(item.status) >= 400 ? 'red-text' : 'green-text'}>{item.status}</td>
                                                <td>{item.response_time}</td>
                                                <td>{formatResponseTime(item.time)}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </Paper>
                </Fade>
            )}
        </Popper>
    </>
    );
};

export default MarkerPopper;