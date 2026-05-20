import React, { useEffect } from 'react';
import { memo, useState } from 'react';
import { Handle, Position, NodeToolbar, useStore } from 'reactflow';
import ViewServiceInfo from './ViewServiceInfo';
import Inspect from './Inspect';
import Information from './Information';
import useStyles from './Style/Styles';
import FlowInformation from './FlowInformation';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const zoomSelector = (s) => s.transform[2] >= 0.8; // 0.8
const zoomTest = (s) => s.transform[2] >= 1; // 1

const truncateText = (text, zoomLevel) => {
    if (zoomLevel < 2) {
        const maxLength = 3;
        return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
    }
    return text;
};
const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme
    })
);

const CacheNode = ({ data }) => {
    const [isVisible, setVisible] = useState(false);
    const showContent = useStore(zoomSelector);
    const showSmallContent = useStore(zoomTest);
    const { theme } = useSelector(selectData)
    // console.log('showContent', showContent, 'showSmallContent', showSmallContent);

    React.useEffect(() => {
        data.resizeFn(showContent === false
            ? 0.5
            : (showSmallContent === false
                ? 1
                : 2))
    }, [showContent, showSmallContent])

    const truncatedTitle = truncateText(
        data.name || '',
        showContent === false
            ? 0.5
            : (showSmallContent === false
                ? 1
                : 2)
    );
    const classes = useStyles();

    const style = {
        "--bg-color": theme === 'dark' ? 'rgb(17, 17, 17)' : '#ffffff',
        "--text-color": theme === 'dark' ? 'rgb(243, 244, 246)' : '#242424'
    } as React.CSSProperties
    return (
        <div
            style={{ width: '100%', height: '100%' }}
            id={data.name}
        >
            <div id={data.name} className="wrapper gradient" style={{ width: '100%', height: '100%' }}
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={() => setVisible(false)}
                >
                <div id={data.name} className={`inner`} style={style}>
                    <div id={data.name} className="body">
                        <div
                            id={data.name}
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignContent: 'center',
                                alignItems: 'center',
                                fontSize: 22,
                                fontWeight: '300',
                                fontFamily: 'Inter',
                            }}
                        >
                            {showContent ? (
                                <div id={data.name} style={{ width: '100%', height: '100%', padding: '5px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    <div id={data.name} className='showContent'
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignContent: 'center',
                                            alignItems: 'center',
                                            fontSize: 22,
                                            fontWeight: '300',
                                            fontFamily: 'Inter',
                                        }}
                                    >
                                        <div id={data.name}>{data.label} </div>
                                        <div id={data.name} style={{ overflow: 'hidden', textOverflow: 'ellipsis', marginLeft: '5px', color: theme === 'dark' ? '#eeeeee' : '#242424' }}>{truncatedTitle}</div>
                                    </div>
                                    <div
                                        style={{
                                            display: 'block',
                                            fontSize: '16px',
                                            fontFamily: 'Inter',
                                        }}
                                        id={data.name}
                                    >
                                        <FlowInformation
                                            request={data.dataRequest}
                                            latency={data.dataLatency}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div> {data.label} </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <NodeToolbar position={data.tooltipPosition} isVisible={isVisible}>
                <div>
                    <div className={classes.container}>
                        {data.emoji} {data.name}
                    </div>
                    <div className={classes.information}>
                        <Information request={data.dataRequest} latency={data.dataLatency} error={data.error}/>
                    </div>
                </div>
            </NodeToolbar>
            <NodeToolbar position={data.toolbarPosition} isVisible={data.toolbarVisible}>
                <Inspect name={data.name} type={data.typeService} />
                <ViewServiceInfo name={data.name} type=''/>
            </NodeToolbar>
            {/* <div style={{ padding: 20 }}>{data.label}</div> */}
            <Handle type="target" position={Position.Top} />
            <Handle type="source" position={Position.Bottom} />
        </div>
    );
};

export default memo(CacheNode);
