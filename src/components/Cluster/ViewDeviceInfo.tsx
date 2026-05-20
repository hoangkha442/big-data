import React, { useState } from 'react'
import { Drawer } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { CloseOutlined } from '@ant-design/icons';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { TbDeviceTabletShare } from "react-icons/tb";
import { BsFillLightningFill } from "react-icons/bs";
import DeviceInformation from '@pigdata/pages/Dashboard/NDM/Map/DeviceInformation';
import { signal, effect } from '@preact/signals-react';

const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme
    })
);

type Props = {}

const open = signal(false)

const ViewDeviceInfo = ({ name }) => {
    const { theme } = useSelector(selectData);

    const showDrawer = () => {
        open.value = true;
    };

    return (
        <>
            <div
                className="button"
                style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    padding: '5px',
                }}
                onClick={showDrawer}
            >
                <FontAwesomeIcon
                    icon={faArrowRight}
                    style={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                    }}
                />
                <span style={{ marginLeft: '10px' }}>Inspect</span>
            </div>
            <Drawer title={<div style={{ color: theme === 'light' ? '#000000' : '#ffffff', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                <div style={{ backgroundColor: '#33B864', color: '#FFFFFF', borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '4px' }}>
                    OK
                </div>
                <div style={{ margin: '0 10px' }}>DEVICE: {name}</div>
                <div>|  IP ADDRESS: 10.0.2.5</div>
            </div>} width={1000} open={open.value} onClose={() => open.value = false}
                style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff', color: theme === 'light' ? '#000000' : '#ffffff' }} closable={true}
                closeIcon={<CloseOutlined style={{ color: theme === 'light' ? '#000000' : '#ffffff' }} />}>
                <DeviceInformation />
            </Drawer>
        </>
    )
}

export default ViewDeviceInfo