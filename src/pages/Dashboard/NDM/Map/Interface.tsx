import React from 'react'
import { IoFilter } from "react-icons/io5";
import { Button } from 'rsuite';
import { IoSettingsSharp } from "react-icons/io5";
import InterfaceTable from './InterfaceTable';
import { Input, InputGroup } from 'rsuite';
import SearchIcon from '@rsuite/icons/Search';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import InterfaceEchart from './InterfaceEchart';
import BandwidthEchart from './BandwidthEchart';
import DiscardEchart from './DiscardEchart';

type Props = {}

const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme
    })
);

const Interface = (props: Props) => {
    const { theme } = useSelector(selectData);

    return (
        <div style={{ color: theme === 'light' ? '#302c34' : '#eeeeee' }}>
            {/* <div style={{ fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>Showing <b>1-14 </b>of <b>14</b> interface connections on this device </div>
                <Button style={{ fontWeight: '500', fontSize: '16px' }}><IoFilter style={{ marginRight: '5px' }} />Status</Button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                <InputGroup inside style={{ width: 400, marginBottom: 10 }} >
                    <Input />
                    <InputGroup.Button>
                        <SearchIcon />
                    </InputGroup.Button>
                </InputGroup>
                <IoSettingsSharp style={{ fontSize: '20px' }} />
            </div> */}
            <div>
                <div style={{ fontWeight: 'bold' }}>TAGS</div>
                <div >
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}>agent_host:i-063efcb6476acea5a</Button>
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0', margin: '0 5px' }}> agent_version:7.46.0  </Button>
                    <Button style={{ backgroundColor: '#D3D3D3', color: '#1e81b0' }}>autodiscovery_subnet:10.100.70.0/24</Button>
                </div>
            </div>
            <div style={{ fontWeight: 'bold', marginTop: '10px' }}>GRAPHS</div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ width: 300 }}>  <BandwidthEchart /></div>
                <div style={{ width: 300 }}>   <InterfaceEchart /></div>
                <div style={{ width: 300 }}>   <DiscardEchart /></div>
            </div>
            <div style={{ fontWeight: 'bold' }}>INTEFACES</div>
            <div style={{ display: 'flex', marginTop: '10px' }}>
                <InterfaceTable />
            </div>
        </div>
    )
}

export default Interface