import { Box } from '@mui/material'
import { rootState } from '@pigdata/store/store'
import { signal, useSignalEffect } from '@preact/signals-react'
import { createSelector } from '@reduxjs/toolkit'
import { Divider } from 'antd'
import React from 'react'
import { AiOutlineCaretRight } from 'react-icons/ai'
import ReactJson from 'react-json-view'
import { useSelector } from 'react-redux'
import { FaDatabase, FaGlobe, FaLayerGroup } from 'react-icons/fa';
import { HiServer } from 'react-icons/hi';
import { PiStack, PiWebhooksLogoBold } from 'react-icons/pi';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider'


type Props = {}
const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['SpanDetails']
const themeState = (state: rootState) => state.theme.theme
const selectSpanId = (state: rootState) => state.span;
const languageState = (state: rootState) => state.language.selectedLanguage

const timeRange = (state: rootState) => state.time.time

const selectData = createSelector(
  [themeState, selectSpanId, languageState, timeRange],
  (theme, span, language, time) => ({
    theme: theme,
    span: span,
    language,
    time
  })
);
const json = signal({});
const spanId = signal<string>('')
const serviceName = signal<string>('')
const serviceType = signal<string>('')

const Icon = (traceName: string | null) => {
  switch (traceName) {
    case 'Database': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={DATABASE_COLOR}><FaDatabase size={12} /></Box>;
    case 'Queue': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={QUEUE_COLOR}><FaLayerGroup size={12} /></Box>;
    case 'Web': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={WEB_COLOR}><FaGlobe size={12} /></Box>;
    case 'Backend': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={BACKEND_COLOR}><HiServer size={12} /></Box>
    case 'Cache': return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={CACHE_COLOR}><PiStack size={12} /></Box>
    case null: return <></>
    default: return <Box sx={{ borderRadius: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', width: '18px', height: '18px' }} bgcolor={DEFAULT_COLOR}><PiWebhooksLogoBold size={12} /></Box>
  }
}

const Infor = (props: Props) => {

  const { span, theme, language, time } = useSelector(selectData);

  const auth = useAuth();

  const [logJson, setLogJson] = React.useState({});

  React.useEffect(() => {

    if (span) {
      auth.fetchData({
        path: '/api/v1/collector/apm/span-detail',
        //   host: '*',
        limit: '100',
        time: time,
        SpanId: span.Span
      })
        .then((data: any) => {
          console.log('span-detail', data);
          // Assuming data is a string, set it to the state
          // setAmData(data);
          if (data.result.length > 0) {
            setLogJson(JSON.parse(data.result[0]['_raw']))
          }
        })
        .catch((error: any) => {
          console.error('Error fetching data:', error);
          // Handle error here
        });
    }

  }, [span])

  // React.useEffect(() => {
  //     if (rawData) {
  //         if (rawData.json) {
  //             json.value = JSON.parse(rawData.json.results[0]._raw)
  //         }
  //     }
  //     if (span) {
  //         spanId.value = span.Span;
  //         serviceName.value = span.service;
  //         serviceType.value = span.type;
  //     }
  // }, [rawData, span])
  useSignalEffect(() => {
    console.log(serviceType.value)
  })
  const spanStyle = {
    height: '100%',
    paddingLeft: '10px',
    // overflow: 'auto',
    // "--text-color": theme === 'dark' ? '#3b3b3b' : '#d8d8d8',
    // "--thumb-color": theme === 'dark' ? '#6a6a6a' : '#b8b8b8',
    // "--thumb-color-hover": theme === 'dark' ? '#828181' : '#949494',

  } as React.CSSProperties


  return (
    <>
      <div style={{
        color: theme === 'light' ? '#302c34' : '#eeeeee',
        display: 'flex', gap: "0.5rem", alignItems: 'center',
        border: `1px solid ${theme === 'dark' ? '#515151' : '#d0cfcf'}`,
        width: 'fit-content',
        borderRadius: '8px',
        backgroundColor: theme === 'dark' ? '#242424' : '#e4e4e4',
        padding: '5px 10px',
        marginTop: '3px',
        marginBottom: '3px',
        marginLeft: '8px',

      }}>{language === 'EN' ? 'Service Name:' : 'Tên Dịch vụ'} {serviceType.value ? Icon(serviceType.value) : ''}{serviceName.value}
        <AiOutlineCaretRight />  {spanId.value}
      </div>
      <Divider style={{
        margin: '15px',
        minWidth: '80%',
        width: '95%',
        backgroundColor: '#676767'
      }} />
      <div className='span-container' style={spanStyle}>
        <ReactJson src={logJson} theme={theme === 'dark' ? 'apathy' : 'apathy:inverted'} collapsed={false} />
      </div>
    </>
  )
}

export default Infor