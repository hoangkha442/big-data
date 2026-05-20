import HostCPU from '@pigdata/pages/Dashboard/IM/DrawerDetail/HostInfo/HostCPU'
import HostDiskComponent from '@pigdata/pages/Dashboard/IM/DrawerDetail/HostInfo/HostDisk'
import HostMemoryComponent from '@pigdata/pages/Dashboard/IM/DrawerDetail/HostInfo/HostMemory'
import HostPlatForm from '@pigdata/pages/Dashboard/IM/DrawerDetail/HostInfo/HostPlatForm'
import React from 'react'
import HostCPUChart from './Charts/HostCPUChart'
import HostLoadAverage from './Charts/HostLoadAverage'

type Props = {}

const Metrics = (props: Props) => {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <HostCPUChart />
            <HostLoadAverage />
            <HostMemoryComponent />
            <HostPlatForm />
        </div>
    )
}

export default Metrics