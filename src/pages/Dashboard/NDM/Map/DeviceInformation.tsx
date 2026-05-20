import React, { useState } from 'react'
import Interface from './Interface';
import DeviceDetails from './DeviceDetails';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';


type Props = {}

const items: TabsProps['items'] = [
    {
        key: '1',
        label: 'Device Details',
        children: <DeviceDetails />,
    },
    {
        key: '2',
        label: 'Interfaces',
        children: <Interface />,
    },
];

const DeviceInformation = (props: Props) => {

    return (
        <div style={{ fontSize: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ fontWeight: 'bold' }}>IP ADDRESS</div>
                    <div >10.100.70.142</div>
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>NAME</div>
                    <div >cisco5505-MIMIC1</div>
                </div>
                <div>
                    <div style={{ fontWeight: 'bold' }}>NAMESPACE</div>
                    <div >nyc</div>
                </div>
            </div>
            <div style={{ marginTop: '10px' }}>
                <div style={{ fontWeight: 'bold' }}>DESCRIPTION</div>
                <div >Cisco Systems WS-C5505. Cicso Catalyst Operating System Software, Version 4.5, Copyright (c) 1995-1999 by Cisco Systems.</div>
            </div>
            <div  >
                <Tabs defaultActiveKey="1" items={items} />
            </div>
        </div>
    )
}

export default DeviceInformation