import { Box, Typography } from '@mui/material'
import { ConfigProvider, Radio, RadioChangeEvent } from 'antd'
import React from 'react'
import Cluster from '../../Cluster/Cluster'
import Flow from '../../Flow/Flow'
import { GraphMode } from '../Filter'
import { rootState } from '@pigdata/store/store'
import { createSelector } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'
import { ThemeMode } from '@pigdata/store/themeSlice'
import { Signal } from '@preact/signals-react'
import ServiceTable from '../../List/Table'
import { PRIMARY_COLOR } from '@pigdata/constants/ServiceGraphConstant'
import { useSignals } from '@preact/signals-react/runtime'
import { THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant'
import { StateSetter } from '../FilterTable'

type Props = {
    graphMode: GraphMode,
    theme: ThemeMode,
    checkedKeyTree: StateSetter<string[]>,
    checkedTypeKeyTree: StateSetter<string[]>
}

type GraphMapType = 'cluster' | 'flow'

const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector([languageState], (language) => ({
    language
}));

const DisplayMode = ({ graphMode, theme, checkedKeyTree, checkedTypeKeyTree }: Props) => {
    const [viewMode, setViewMode] = React.useState<GraphMapType>('cluster')
    const { language } = useSelector(selectData);
    
    return (
        <>
            {graphMode === 'map' ? (
                <>
                    {/* <div style={{  
                        position: 'absolute', 
                        zIndex: 10, gap: "0.5rem",
                         top: 20, right: 10, justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <div style={{ fontWeight: 'bold', color: theme === 'light' ? '#525252' : 'white' }} > {language === 'EN' ? 'Map layout: ' : 'Bố cục Dữ liệu'}</div>
                        <ConfigProvider
                            theme={{
                                components: {
                                    Radio: {
                                        buttonBg: theme === 'dark' ? '#ababab' : '#eeeeee',
                                        buttonCheckedBg: THEME_COLOR_GREEN_5,
                                        buttonSolidCheckedBg: THEME_COLOR_GREEN_5,
                                        buttonSolidCheckedColor: theme === 'dark' ? 'black' : 'white',
                                        // buttonColor: theme === 'light' ? '#525252' : 'white',

                                    },
                                },
                                token: {
                                    colorPrimary: THEME_COLOR_GREEN_5,
                                    colorBorder: '#ababab'
                                }
                            }}
                        >
                            <Radio.Group style={{ height: '2rem', borderRadius: '6px' }} value={viewMode}
                                onChange={({ target: { value } }: RadioChangeEvent) => setViewMode(value)}

                            >
                                <Radio.Button value="cluster" style={{
                                    color: viewMode === 'cluster' ? 'white' : 'black'
                                }} >
                                    Cluster
                                </Radio.Button>
                                <Radio.Button value="flow" style={{
                                    color: viewMode === 'flow' ? 'white' : 'black'

                                }}>
                                    Flow
                                </Radio.Button>
                            </Radio.Group>
                        </ConfigProvider>
                    </div> */}
                    {viewMode === 'cluster' ? (
                        <Cluster theme={theme} checkedKey={checkedKeyTree.value} checkedTypeKey={checkedTypeKeyTree.value} />

                    ) : (
                        <Flow theme={theme} checkedKey={checkedKeyTree.value} checkedTypeKey={checkedTypeKeyTree.value} />

                    )}
                </>
            )
                : (
                    <div style={{ marginTop: "0.7rem", marginBottom: "0.7rem", paddingLeft: '10px', }}>
                        <ServiceTable checkedKey={checkedKeyTree.value} checkedTypeKey={checkedTypeKeyTree.value} />
                    </div>
                )}
        </>
    )
}

export default DisplayMode