import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSliders } from '@fortawesome/free-solid-svg-icons';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { Drawer, Button } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { signal, effect } from '@preact/signals-react';
import InterfaceDetailTable from '@pigdata/pages/Dashboard/NDM/Map/InterfaceTable';

const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector([themeState], (theme) => ({ theme: theme }))

type Props = {}

const open = signal(false)

const ViewDeviceDetails = (props: Props) => {

    const { theme } = useSelector(selectData)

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
                    icon={faSliders}
                    style={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                    }}
                />
                <span style={{ marginLeft: '10px' }}>View device details</span>
            </div>
            <Drawer title={<div style={{ color: theme === 'light' ? '#000000' : '#ffffff', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                <div style={{ backgroundColor: '#33B864', color: '#FFFFFF', borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '4px' }}>
                    OK
                </div>
                <div style={{ margin: '0 10px' }}>DEVICE paris-edgrt-001</div>
                <div>IP ADDRESS 10.0.2.5</div>
            </div>} width={1000} open={open.value} onClose={() => open.value = false}
                style={{ backgroundColor: theme === 'dark' ? '#000000' : '#ffffff', color: theme === 'light' ? '#000000' : '#ffffff' }} closable={true}
                closeIcon={<CloseOutlined style={{ color: theme === 'light' ? '#000000' : '#ffffff' }} />}>
                <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                    Device Information
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                    <div>
                        <div style={{ fontWeight: 500 }}>INBOUND THROUGHPUT</div>
                        <div>117 MB/s</div>
                    </div>
                    <div>
                        <div style={{ fontWeight: 500 }}>OUTBOUND THROUGHPUT</div>
                        <div>13.9 KB/s</div>
                    </div>
                    <div>
                        <div style={{ fontWeight: 500 }}>UPTIME</div>
                        <div>20 days</div>
                    </div>
                    <div>
                        <div style={{ fontWeight: 500 }}>LAST SEEN</div>
                        <div>5 minutes ago</div>
                    </div>
                </div>
                <hr />
                <div >
                    <div style={{ fontSize: '16px', fontWeight: 'bold' }}>TAGS</div>
                    <div style={{ display: 'flex' }}>
                        <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}>accessible-from-goog-gke-node</Button>
                        <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0', margin: '0 5px' }}>allow-external-ingress-high-ports </Button>
                        <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}  >allow-external-ingress-http</Button>
                    </div>
                </div>
                < hr />
                <div style={{ fontSize: '16px' }}>
                    <div style={{ fontWeight: 'bold' }}>GRAPHS</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 500 }}>
                        <div>Bandwidth Utilization</div>
                        <div>Interface Errors</div>
                        <div>Discards</div>
                    </div>
                </div>
                <hr />
                <div>
                    <div style={{ fontSize: ' 16px', fontWeight: 'bold' }}>INTERFACES</div>
                    <div style={{ fontSize: '16px' }}>Showing <b>1-4 </b>of <b>4</b> interfaces on this device </div>
                    <InterfaceDetailTable />
                </div>
            </Drawer>
        </>
    )
}

export default ViewDeviceDetails