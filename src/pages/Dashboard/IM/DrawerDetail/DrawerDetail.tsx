// Libraries
import React, { useState } from 'react'

// Design Component
import { Loader } from 'rsuite'
import { Box, Typography, Divider } from '@mui/material'

// Components
import HostInfo from './HostInfo';
import Processes from './Processes';
import TraceByHost from './TraceTable';
import Metrics from './Metrics';



type Props = {
    data: any,
    theme: string
}

const type = [
    'Host Info', 'Metrics', 'Processes', 'Traces'
]

const DrawerDetail = (props: Props) => {
    const { data, theme } = props
    const [typeSelect, setTypeSelect] = React.useState('Host Info')
    const [isLoading, setIsLoading] = useState(false)

    React.useEffect(() => {

        if (data === undefined) {
            setIsLoading(true)
        }
        else if (data) {

            setIsLoading(false)
        }
    }, [data])
    return (

        <>
            {!isLoading && data ? (
                <Box display={'flex'} flexDirection={'column'} gap="1rem" >
                    <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem"  >
                        <Typography color={theme === 'light' ? "#1C2B34AD" : "#E2E5ED"}>
                            INACTIVE
                        </Typography>
                        <Box height={'80%'} bgcolor={'#E2E5ED'} width={'0.25rem'} />
                        <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'3px'} p="0.25rem">
                            <Typography fontSize={'0.8rem'} color="#0C3472">Linux</Typography>
                        </Box>
                        <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'3px'} p="0.25rem">
                            <Typography fontSize={'0.8rem'} color="#0C3472">v7.41.1</Typography>
                        </Box>
                    </Box>
                    <Box display={'flex'} gap="1rem" justifyContent={'flex-start'} alignItems={'center'}>
                        <Typography fontSize={'0.8rem'} color={theme === 'light' ? "#1C2B34AD" : "#E2E5ED"}>Aliases</Typography>
                        <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'3px'} p="0.25rem">
                            <Typography fontSize={'0.8rem'} color="#0C3472">p-0fp0sxwphmer-lab-host.instruqt-prod</Typography>
                        </Box>
                        <Box display='flex' gap="0.25rem" bgcolor={'#F4F4F5'} borderRadius={'3px'} p="0.25rem">
                            <Typography fontSize={'0.8rem'} color="#0C3472">lab-host.0fp0sxwphmer.svc.cluster.local</Typography>
                        </Box>
                    </Box>
                    <Box display={'flex'} gap="0.75rem" justifyContent={'flex-start'} alignItems={'center'} >
                        {type.map((item, index) => {
                            return (<Box key={`${index}-${item}`} id={item} justifyContent={'center'} alignItems={'center'} onClick={() => {
                                setTypeSelect(item)
                            }} display={'flex'} flexDirection={'column'}>
                                <Typography color={item === typeSelect ? (theme === 'light' ? "black" : 'white') : (theme === 'light' ? '#767676' : '#767676')}>{item}</Typography>
                                <Divider sx={{
                                    backgroundColor: item === typeSelect ? (theme === 'light' ? 'black' : 'white') : (theme === 'light' ? 'rgb(238, 238, 238)' : 'rgb(48, 44, 52)'),
                                    height: item === typeSelect ? '2px' : '0px',
                                    width: '70px'
                                }} />
                            </Box>)
                        })}
                        <Divider sx={{
                            backgroundColor: 'rgb(238, 238, 238)'
                        }} />


                    </Box>

                    {
                        typeSelect === 'Host Info' && (<HostInfo data={data} />)
                    }
                    {
                        typeSelect === 'Processes' && (<Processes />)
                    }
                    {
                        typeSelect === 'Traces' && (<TraceByHost />)
                    }
                    {
                        typeSelect === 'Metrics' && (<Metrics data={data} />)
                    }

                </Box>
            ) : (
                <Loader content="Đang tải dữ liệu" />

            )}

        </>
    )
}

export default DrawerDetail