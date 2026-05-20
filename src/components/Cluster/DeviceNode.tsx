import React, { useState, useEffect, useMemo } from 'react'
import { memo } from 'react';
import { Handle, Position, NodeToolbar, useStore } from 'reactflow';
import ViewDeviceInfo from './ViewDeviceInfo';
import ViewFlowDetails from './ViewFlowDetails';
import useStyles from './Style/Styles';


const DeviceNode = ({ data }) => {
    const [isVisible, setVisible] = useState(false);
    const classes = useStyles();
    const handleVisability = true;

    const handleStyle = useMemo(
        () => ({
            height: handleVisability ? 8 : 0,
            width: handleVisability ? 8 : 0
        }),
        [handleVisability]
    );

    const handleStyleSideBottom = useMemo(
        () => ({
            height: handleVisability ? 8 : 0,
            width: handleVisability ? 8 : 0,
            top: "70%"
        }),
        [handleVisability]
    );

    const handleStyleSideTop = useMemo(
        () => ({
            height: handleVisability ? 8 : 0,
            width: handleVisability ? 8 : 0,
            top: "30%"
        }),
        [handleVisability]
    );

    return (
        <>
            <div
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={() => setVisible(false)}
                id={data.name}
            >
                <NodeToolbar position={data.tooltipPosition} isVisible={isVisible}>
                    <div>
                        <div className={classes.container3}>
                            <div style={{ backgroundColor: '#33B864', color: '#FFFFFF', borderRadius: '10%', textAlign: 'center', margin: '5px', padding: '3px' }}>OK</div>
                            <div >  {data.name}</div>
                        </div>
                        <div className={classes.information2}>
                            <div>Name</div>
                            <div style={{ fontWeight: 'bold' }}>{data.name}</div>
                        </div>
                        <div className={classes.information2}>
                            <div>Description</div>
                            <div style={{ fontWeight: 'bold' }}>Cisco IOS XR Software </div>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <div className={classes.information3}>
                                <div>Location</div>
                                <div style={{ fontWeight: 'bold' }}>nyc </div>
                            </div>
                            <div className={classes.information3}>
                                <div>Profile</div>
                                <div style={{ fontWeight: 'bold' }}>cisco-asr </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <div className={classes.information3}>
                                <div>Product Name</div>
                                <div style={{ fontWeight: 'bold' }}>...</div>
                            </div>
                            <div className={classes.information3}>
                                <div>Version</div>
                                <div style={{ fontWeight: 'bold' }}>5.1.3</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex' }}>
                            <div className={classes.information4}>
                                <div>Last seen</div>
                                <div style={{ fontWeight: 'bold' }}>33s ago </div>
                            </div>
                            <div className={classes.information4}>
                                <div>Uptime</div>
                                <div style={{ fontWeight: 'bold' }}>3.0h </div>
                            </div>
                            <div className={classes.information4}>
                                <div>CPU</div>
                                <div style={{ fontWeight: 'bold' }}>88.4% </div>
                            </div>
                            <div className={classes.information4}>
                                <div>Memory</div>
                                <div style={{ fontWeight: 'bold' }}>86.3% </div>
                            </div>
                        </div>
                    </div>
                </NodeToolbar>
                <NodeToolbar position={data.toolbarPosition} isVisible={data.toolbarVisible}>
                    <ViewDeviceInfo name={data.name} />
                    {/* <ViewDeviceDetails /> */}
                    <ViewFlowDetails />
                </NodeToolbar>
                <div style={{ padding: 20 }}>{data.label}</div>
                <Handle type="target" position={Position.Top} style={handleStyle} />
                <Handle type="source" position={Position.Bottom} style={handleStyle} />
                {/* <Handle
                    style={handleStyleSideTop}
                    type="target"
                    id="leftTop"
                    position={Position.Left}
                />
                <Handle
                    style={handleStyleSideBottom}
                    type="source"
                    id="leftBottom"
                    position={Position.Left}
                />
                <Handle
                    style={handleStyleSideTop}
                    type="source"
                    id="rightTop"
                    position={Position.Right}
                />
                <Handle
                    style={handleStyleSideBottom}
                    type="source"
                    id="rightBottom"
                    position={Position.Right}
                /> */}
            </div>
        </>
    )
}

export default memo(DeviceNode)