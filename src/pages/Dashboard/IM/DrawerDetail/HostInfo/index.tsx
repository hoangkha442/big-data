// Libraries
import React from 'react'

// Design Components 
import { Box, Divider, Typography } from '@mui/material'
import { Input } from 'antd'

// Components
import HostPlatForm from './HostPlatForm'
import HostCPU from './HostCPU'
import HostMemoryComponent from './HostMemory'
import HostDiskComponent from './HostDisk'

// Store
import { rootState } from '@pigdata/store/store'

// Redux
import { useSelector } from 'react-redux'
import { createSelector } from '@reduxjs/toolkit'

// Lodash
import { isArray } from 'lodash'
import HostInfoSystem from '@pigdata/components/IM/System'


type Props = {
    data: any,
}

const pigData = [
    'allow-external-ingress-high-ports', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node',
    'allow-external-ingress-high-ports', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node',
    'allow-external-ingress-high-ports', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node', 'accessible-from-goog-gke-node',

]

const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector([themeState], (theme) => ({
    theme,
}));

const HostInfo = (props: Props) => {
    const { data } = props
    const { theme } = useSelector(selectData)
    return (
        <Box display={'flex'} flexDirection={'column'} gap="0.5rem">
            <Box display={'flex'}>
                <Box flexBasis={'80%'} display={'flex'} py="1rem" justifyContent={'space-between'}>
                    <Box display={'flex'} flexDirection={'column'}>
                        <Typography color={theme === 'light' ? 'black' : 'white'} fontSize={'0.9rem'}>
                            SYSTEM
                        </Typography>
                        <HostInfoSystem name='CPU Cores' value={data.CPU} theme={theme} />
                        <HostInfoSystem name='Logical Cores' value={data.CPU} theme={theme} />
                        <HostInfoSystem name='Network' value={data.CPU} theme={theme} />
                        <HostInfoSystem name='Memory' value={data.CPU} theme={theme} />
                        <HostInfoSystem name='Filesystem' value={data.CPU} theme={theme} />
                    </Box>
                    <Box display={'flex'} flexDirection={'column'}>
                        <Typography color={theme === 'light' ? 'black' : 'white'} fontSize={'0.9rem'}>
                            CONTAINER INFO
                        </Typography>

                        <HostInfoSystem name='Docker Swarm' value="Inactive" theme={theme} />
                        <HostInfoSystem name='Docker Version' value="20.10.22" theme={theme} />

                    </Box>
                    <Box display={'flex'} flexDirection={'column'}>
                        <Typography color={theme === 'light' ? 'black' : 'white'} fontSize={'0.9rem'}>
                            SERVICE
                        </Typography>
                        <HostInfoSystem name='Docker Swarm' value="Inactive" theme={theme} />
                        <HostInfoSystem name='Docker Version' value="20.10.22" theme={theme} />

                    </Box>
                </Box>
                <Box flexBasis={'20%'}></Box>
            </Box>
            <Divider sx={{
                backgroundColor: 'rgb(238, 238, 238)',
                height: '0.75px',
                width: '100%'
            }} />
            <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem"  >
                <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'}>
                    TAGS
                </Typography>
                <Input placeholder='Search Tags' width={'100%'} height={'30px'} />
            </Box>
            <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem">
                <Typography justifyContent={'flex-start'} color={theme === 'light' ? "#3c444d" : "white"}>
                    PIGDATA
                </Typography>
            </Box>
            <Box display={'flex'} flexWrap={'wrap'} gap="0.25rem">
                {pigData.map((item, index) => {
                    return (
                        <Box key={`${index}-${item}`} id={item} display='flex' bgcolor={theme === 'light' ? '#164B661A' : 'white'} borderRadius={'0px'} p="0.25rem">
                            <Typography fontSize={'0.8rem'} color="#1B6B93">{item}</Typography>
                        </Box>
                    )
                })}
            </Box>
            <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem">
                <Typography justifyContent={'flex-start'} color={theme === 'light' ? "#3c444d" : "white"}>
                    USER
                </Typography>
            </Box>
            <Box display={'flex'} flexWrap={'wrap'} gap="0.25rem">
                <Input width={'200px'} height={'30px'} placeholder='Add Tags' />
            </Box>
            <Divider sx={{
                backgroundColor: 'rgb(238, 238, 238)',
                height: '0.75px',
                width: '100%'
            }} />
            <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem"  >
                <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'}>
                    APPS
                </Typography>
                {data !== undefined && (
                    <>
                        {
                            isArray(data.Apps) && (
                                <>
                                    {data.Apps.map((item: string, index: number) => {
                                        return (
                                            <Box key={`${index}-${item}`} id={item} bgcolor={'#71B8E7'} p="0.25rem" borderRadius={'3px'} >
                                                <Typography color={'white'} fontSize={'10px'}>{item}</Typography>
                                            </Box>
                                        )
                                    })}
                                </>

                            )
                        }
                        {
                            (!isArray(data.Apps) && data.Apps) && (
                                <Box bgcolor={'#71B8E7'} p="0.25rem" borderRadius={'3px'} >
                                    <Typography fontSize={'10px'} color={'white'}>{data.Apps}</Typography>
                                </Box>
                            )
                        }
                    </>
                )}

            </Box>
            <Divider sx={{
                backgroundColor: 'rgb(238, 238, 238)',
                height: '0.75px',
                width: '100%'
            }} />
            <Box >
                <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem">
                    <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'}>
                        SYSTEM INFORMATION
                    </Typography>
                </Box>
                <HostPlatForm />
                <HostCPU />
                <HostMemoryComponent />
                <HostDiskComponent />
            </Box>
        </Box>
    )
}
export default HostInfo