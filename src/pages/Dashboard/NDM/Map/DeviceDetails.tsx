import React from 'react'
import { Button } from 'rsuite';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

type Props = {}

const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme
    })
);

const DeviceDetails = (props: Props) => {
    const { theme } = useSelector(selectData);

    return (
        <div style={{ fontSize: '16px', color: theme === 'light' ? '#302c34' : '#eeeeee' }}>
            <div style={{ display: 'inline-block' }}>
                <div>
                    <div style={{ fontWeight: 'bold' }}>TOTAL INBOUND THROUGHPUT</div>
                    <div >12.9Bb/s</div>
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>CPU %</div>
                    <div >91%</div>
                </div>
            </div>
            <div style={{ display: 'inline-block', margin: '0 10rem' }}>
                <div>
                    <div style={{ fontWeight: 'bold' }}>TOTAL OUTBOUND THROUGHPUT</div>
                    <div >cisco5505-MIMIC1</div>
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>MEMORY %</div>
                    <div >81%</div>
                </div>
            </div>
            <div style={{ display: 'inline-block' }}>
                <div>
                    <div style={{ fontWeight: 'bold' }}>UPTIME</div>
                    <div >nyc</div>
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>LAST SEEN</div>
                    <div >1 minute ago</div>
                </div>
            </div>
            <hr />
            <div>
                <div style={{ fontWeight: 'bold' }}>TAGS</div>
                <div >
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}>agent_host:i-063efcb6476acea5a</Button>
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0', margin: '0 5px' }}> agent_version:7.46.0  </Button>
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}>autodiscovery_subnet:10.100.70.0/24</Button>
                </div>
            </div>
            <hr />
            <div style={{ fontSize: '16px' }}>
                <div style={{ fontWeight: 'bold' }}>OTHER DEVICE DETAILS</div>
                <div style={{ display: 'flex' }}>
                    <div style={{ display: 'inline-block', fontWeight: 500 }}>
                        <div>Version</div>
                        <div>Location </div>
                        <div>Model</div>
                        <div>OS Name </div>
                        <div>OS Name Version </div>
                        <div>Product Name</div>
                        <div>Profile </div>
                        <div>Serial Number</div>
                        <div>Subnet</div>
                        <div>Sys Object Id</div>
                        <div>Vendor</div>
                    </div>
                    <div style={{ display: 'inline-block', marginLeft: '4rem' }}>
                        <div>5.1.3</div>
                        <div>NYC DataCenter-10.100.70.24</div>
                        <div>-</div>
                        <div >IOSXR</div>
                        <div>-</div>
                        <div>-</div>
                        <div >cisco-asr</div>
                        <div>-</div>
                        <div >10.100.70.0/24</div>
                        <div>1.3.6.1.4.1.9.1.1018</div>
                        <div>cisco</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeviceDetails