import React from 'react';
import { memo, useState } from 'react';
import { Handle, Position, NodeToolbar } from 'reactflow';
import ViewServiceInfo from './ViewServiceInfo';
import Inspect from './Inspect';
import Information from './Information';
import useStyles from './Style/Styles';

const PlaceholderNode = ({ data }) => {
    const [isVisible, setVisible] = useState(false);

    const classes = useStyles();

    return (
        <div onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
            <NodeToolbar position={data.tooltipPosition} isVisible={isVisible}>
                <div>
                    <div className={classes.container}>Hidden Node</div>
                    <div className={classes.information}>
                        {data.nodeConnect > 1 ? `Connected to ${data.nodeConnect} Services` : `Connected to 1 Service`}
                    </div>
                </div>
            </NodeToolbar>
            <div style={{ padding: 20 }}>{data.label}</div>
            <Handle type="target" position={Position.Left} />
            <Handle type="source" position={Position.Right} />
        </div>
    );
};

export default memo(PlaceholderNode);
