import React from 'react';
import { memo, useState } from 'react';
import { Handle, Position, NodeToolbar } from 'reactflow';
import ViewServiceInfo from './ViewServiceInfo';
import Inspect from './Inspect';
import Information from './Information';
import useStyles from './Style/Styles';
import LinkedService from './LinkedService';

const ServiceNode = ({ data }) => {
    const [isVisible, setVisible] = useState(false);
    const classes = useStyles();

    return (
        <>
            <div
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={() => setVisible(false)}
                id={data.name}
                className={data.className}
                style={data.style}
            ></div>
            <div
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={() => setVisible(false)}
                id={data.name}
            >
                <NodeToolbar position={data.tooltipPosition} isVisible={isVisible}>
                    <div>
                        <div className={classes.container}>
                            {data.emoji} {data.name}
                        </div>
                        <div className={classes.information}>
                            <Information request={data.dataRequest} latency={data.dataLatency} error={data.error} />
                        </div>
                    </div>
                </NodeToolbar>

                <div style={{ padding: 20 }}>{data.label}</div>
                {/* {data.numberPort.map((item, index) => {
                    <Handle type="target" position={Position.Left} style />
                })} */}
                <Handle type="target" position={Position.Left} />
                <Handle type="source" position={Position.Right} />
            </div>
            <NodeToolbar position={data.toolbarPosition} isVisible={data.toolbarVisible}>
                <LinkedService name={data.name} />
                {/* <Inspect name={data.name} type={data.typeService} /> */}
                <ViewServiceInfo name={data.name} type={data.typeService}/>
            </NodeToolbar>
        </>
    );
};

export default memo(ServiceNode);
