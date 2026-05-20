import React from 'react'
import { FaGlobe, FaDatabase, FaLayerGroup } from 'react-icons/fa';
import { PiStack, PiWebhooksLogoBold } from 'react-icons/pi';
import { HiServer } from 'react-icons/hi';
import { Box } from '@mui/material';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';

type Props = {
    type: string
}

const CustomIcon = (props: Props) => {
    const { type } = props
    switch (type) {
        case 'Database': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={DATABASE_COLOR}><FaDatabase size={16} /></Box>;
        case 'Queue': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={QUEUE_COLOR}><FaLayerGroup size={16} /></Box>;
        case 'Web': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={WEB_COLOR}><FaGlobe size={16} /></Box>;
        case 'Backend': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={BACKEND_COLOR}><HiServer size={16} /></Box>
        case 'Cache': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={CACHE_COLOR}><PiStack size={16} /></Box>
        default: return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px' }} bgcolor={DEFAULT_COLOR}><PiWebhooksLogoBold size={16} /></Box>
    }
}

export default CustomIcon