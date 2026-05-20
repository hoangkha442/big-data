import React from 'react'
import TraceTable from '@pigdata/pages/Dashboard/APM/Trace/TraceTable';
import { Drawer } from 'antd';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { CloseOutlined } from '@ant-design/icons';
import { ThemeProvider } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { effect, signal, useSignalEffect } from '@preact/signals-react';
import { setServiceState } from '@pigdata/store/serviceModel';
import { FaDatabase, FaGlobe, FaLayerGroup } from 'react-icons/fa';
import { HiServer } from 'react-icons/hi';
import { PiStack, PiWebhooksLogoBold } from 'react-icons/pi';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { useSignals } from '@preact/signals-react/runtime';

type Props = {}

const themeState = (state: rootState) => state.theme.theme
const selectService = (state: rootState) => state.service;
const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector(
    [themeState, selectService, languageState],
    (theme, service, language) => ({
        theme: theme,
        serviceName: service.service,
        serviceType: service.type,
        language
    })
);

export const openDrawer = signal<boolean>(false)

const DrawerTraceTable = (props: Props) => {
    const { theme, serviceName, serviceType, language } = useSelector(selectData)
    const dispatch = useDispatch();

    // console.log(openDrawer)
    // useSignals();
    const handleClose = () => {
        dispatch(setServiceState({ service: '', type: '' }));
        openDrawer.value = false
    }

    
    // React.useEffect(() => {
    //     if (serviceName && serviceName !== '') {
    //         openDrawer.value = true
    //     } else if (serviceName === '') {
    //         openDrawer.value = false
    //     }
    // }, [serviceName])

    // console.log('something')


    return (
        <Drawer id='floatingComponent' title={<div style={{ color: theme === 'light' ? '#302c34' : '#eeeeee', display: 'flex', flexDirection: 'row' }}>{language === 'EN' ? `Service Name:` : 'Tên dịch vụ'}
            {serviceType === 'Database' ? (
                <div style={{ backgroundColor: DATABASE_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                    <FaDatabase size={16} />
                </div>
            ) : serviceType === 'QUEUE' ? (
                <div style={{ backgroundColor: QUEUE_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                    <FaLayerGroup size={16} />
                </div>
            ) : serviceType === 'Web' ? (
                <div style={{ backgroundColor: WEB_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                    <FaGlobe size={16} />
                </div>
            ) : serviceType === 'Backend' ? (
                <div style={{ backgroundColor: BACKEND_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                    <HiServer size={16} />
                </div>
            ) : serviceType === 'Cache' ? (
                <div style={{ backgroundColor: CACHE_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                    <PiStack size={16} />
                </div>
            )
                : (
                    <div style={{ backgroundColor: DEFAULT_COLOR, borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '22px', height: '22px', marginRight: '5px', marginLeft: '5px' }}>
                        <PiWebhooksLogoBold size={16} />
                    </div>
                )} {serviceName}</div>} width={1300} open={openDrawer.value} onClose={handleClose}
            style={{ backgroundColor: theme === 'dark' ? '#302c34' : '#eeeeee', color: theme === 'light' ? '#302c34' : '#eeeeee' }} closable={true}
            closeIcon={<CloseOutlined style={{ color: theme === 'light' ? '#302c34' : '#eeeeee' }} />}>
            <TraceTable type={serviceType} />
        </Drawer>
    )
}

export default DrawerTraceTable