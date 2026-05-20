import React, { useEffect } from 'react';
import { memo, useState } from 'react';
import { Handle, Position, NodeToolbar, useStore } from 'reactflow';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme
    })
);

const PlaceholderFlowNode = ({ data }) => {
    const { theme } = useSelector(selectData)


    const style = {
        "--bg-color": theme === 'dark' ? 'rgb(17, 17, 17)' : '#ffffff',
        "--text-color": theme === 'dark' ? 'rgb(243, 244, 246)' : '#242424'
    } as React.CSSProperties
    return (
        <div
            style={{ width: '100%', height: '100%' }}
            id={data.name}
        >
            <div id={data.name} className="wrapper gradient" style={{ width: '100%', height: '100%' }}>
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
                                <div> {data.label} </div>
                        </div>
                    </div>
                </div>
            </div>
            <Handle type="target" position={Position.Top} />
            <Handle type="source" position={Position.Bottom} />
        </div>
    );
};

export default memo(PlaceholderFlowNode);
