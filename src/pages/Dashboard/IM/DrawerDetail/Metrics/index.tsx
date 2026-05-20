// Libraries
import React from 'react'

// Components
import CpuUsage from './CpuUsage'
import MemoryUsage from './MemoryUsage'
import LoadAverages from './LoadAverages'


// Design Components
import { Box, Typography } from '@mui/material'

// Lodash
import { isArray } from 'lodash'

// Store
import { rootState } from '@pigdata/store/store';

// Redux
import { createSelector } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'

type Props = {}
const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector([themeState], (theme) => ({
    theme,
}));

const Metrics = ({ data }) => {
    const { theme } = useSelector(selectData)
    return (
        <>  <Box display={'flex'} justifyContent={'center'} alignItems={'center'} gap="0.25rem">
            <Box flex="1" border={'1px solid #CCCCCC'}>
                <Box p="0.25rem" >
                    {`CPU usage (%)`}
                </Box>
                <CpuUsage />

            </Box>
            <Box flex="1" border={'1px solid #CCCCCC'}>
                <Box p="0.25rem" >
                    Process memory usage
                </Box>
                <MemoryUsage />

            </Box>
            <Box flex="1" border={'1px solid #CCCCCC'}>
                <Box p="0.25rem" >
                    Load Averages
                </Box>
                <LoadAverages />

            </Box>
        </Box>
            <Box display='flex' justifyContent={'flex-start'} alignItems={'center'} gap="0.5rem"  >
                <Typography color={theme === 'light' ? "#1C2B34AD" : 'white'} >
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
        </>

    )
}

export default Metrics