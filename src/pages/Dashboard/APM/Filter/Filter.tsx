import React, { useState, useEffect } from 'react';
import { ThemeMode } from '@pigdata/store/themeSlice';
import type { DataNode } from 'antd/es/tree';
import './style.css';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { DefaultOptionType } from 'antd/es/select';
import DisplayMode from './filtercomps/DisplayMode';
import FilterService from './filtercomps/FilterService';
// import SearchFilter from './filtercomps/SearchFilter';
import SwitchGraphMode from './filtercomps/SwitchGraphMode';
import { calculateFilterData } from './filtercomps/FilterFunction/FilterFunction';
import { BOX_SHADOW1_COLOR, BOX_SHADOW2_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { ServiceType } from '../Map/TransformData';
import SearchBar from '@pigdata/components/SearchBar/SearchBar';
import pauseIcon from '../../../../assets/images/menu/pause.png';
type Props = {
    theme: ThemeMode;
};
export type GraphMode = 'performance' | 'list' | 'map';

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading.loading['TypeService'];
const languageState = (state: rootState) => state.language.selectedLanguage;
const timeRange = (state: rootState) => state.time.time;

const selectData = createSelector([selectTables, isloadingTable, languageState, timeRange], (tables, loading, language, time) => ({
    loadingState: loading,
    rawDataType: tables['TypeService'],
    language,
    time,
}));

const Filter = ({ theme }: Props) => {
    const { rawDataType, language, time } = useSelector(selectData);
    const [serviceType, setServiceType] = useState<ServiceType[] | null>(null);
    const [checkedKeyTree, setCheckedKeyTree] = useState<string[]>([]);
    const [checkedTypeKeyTree, setCheckedTypeKeyTree] = useState<string[]>([]);
    const [defaultCheckedKey, setDefaultCheckedKey] = useState<string[]>([]);
    const [defaultCheckedTypeKey, setDefaultCheckedTypeKey] = useState<string[]>([]);
    const [mapTree, setMapTree] = useState<Record<string, any>>({});
    const [treeData, setTreeData] = useState<DataNode[]>([]);
    const [typeTreeData, setTypeTreeData] = useState<DataNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [optionsNode, setOptionsNode] = useState<DefaultOptionType[]>([]);
    const [graphMode, setGraphMode] = useState<GraphMode>('performance');

    const auth = useAuth();

    useEffect(() => {
        auth.fetchData({
            path: '/api/v1/collector/apm/service-type',
            limit: '100',
            time: time,
        })
            .then((data: any) => {
                console.log('service-type', data);
                setServiceType(data.result);
            })
            .catch((error: any) => {
                console.error('Error fetching data:', error);
            });
    }, [time, auth]);

    useEffect(() => {
        if (serviceType) {
            const calculatedFilterData = calculateFilterData(serviceType, language);
            setMapTree(calculatedFilterData.mapTree);
            setOptionsNode(calculatedFilterData.dataOptions);
            setTreeData(calculatedFilterData.serviceTree);
            setTypeTreeData(calculatedFilterData.typeTree);
            setDefaultCheckedTypeKey(calculatedFilterData.defaultTypeSelect);
            setCheckedTypeKeyTree(calculatedFilterData.defaultTypeSelect);
            setDefaultCheckedKey(calculatedFilterData.defaultSelect);
            setCheckedKeyTree(calculatedFilterData.defaultSelect);
        }
    }, [serviceType, language]);

    const spanStyle = {
        overflow: 'auto',
        '--text-color': theme === 'dark' ? '#3b3b3b' : '#d8d8d8',
        '--thumb-color': theme === 'dark' ? '#6a6a6a' : '#b8b8b8',
        '--thumb-color-hover': theme === 'dark' ? '#828181' : '#949494',
        flexBasis: '13%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        width: '100%',
        height: '100%',
        borderWidth: '1px',
        minWidth: '180px',
        borderRadius: '3px',
        padding: '10px',
        margin: '10px',
        boxShadow: theme === 'light' ? `0 0 5px ${BOX_SHADOW1_COLOR}` : `0 0 5px ${BOX_SHADOW2_COLOR}`,
    } as React.CSSProperties;

    return (
        <div style={{ flex: '1 1 auto', background: '#FFFFFF'}}>
            <div className="App" style={{ display: 'flex', flexDirection: 'column', flexFlow: 'column', height: '100%' }}>
                <div style={{ marginBottom: 10 }}></div>
                <div className='flex items-center'>
                    <SwitchGraphMode  theme={theme} graphMode={{ value: graphMode, setValue: setGraphMode }} />
                    {/* <div className='pl-8 pr-12 w-full'>
                        <SearchFilter
                            mapTree={{ value: mapTree, setValue: setMapTree }}
                            theme={theme}
                            checkedKeyTree={{ value: checkedKeyTree, setValue: setCheckedKeyTree }}
                            checkedTypeKeyTree={{ value: checkedTypeKeyTree, setValue: setCheckedTypeKeyTree }}
                            defaultCheckedKey={{ value: defaultCheckedKey, setValue: setDefaultCheckedKey }}
                            defaultCheckedTypeKey={{ value: defaultCheckedTypeKey, setValue: setDefaultCheckedTypeKey }}
                            optionsNode={{ value: optionsNode, setValue: setOptionsNode }}
                        />
                    </div> */}
                    

                </div>
                <div style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'row', marginBottom: 20, alignItems: 'stretch' }}>
                    {/* <div className="span-container" style={spanStyle}>
                        <FilterService
                            theme={theme}
                            checkedKeyTree={{ value: checkedKeyTree, setValue: setCheckedKeyTree }}
                            checkedTypeKeyTree={{ value: checkedTypeKeyTree, setValue: setCheckedTypeKeyTree }}
                            defaultCheckedKey={{ value: defaultCheckedKey, setValue: setDefaultCheckedKey }}
                            defaultCheckedTypeKey={{ value: defaultCheckedTypeKey, setValue: setDefaultCheckedTypeKey }}
                            isLoading={{ value: isLoading, setValue: setIsLoading }}
                            treeData={{ value: treeData, setValue: setTreeData }}
                            typeTreeData={{ value: typeTreeData, setValue: setTypeTreeData }}
                        />
                    </div> */}
                    <div style={{ flexBasis: '100%', position: 'relative', height: '100%', width: '100%' }}>
                        <DisplayMode graphMode={graphMode} theme={theme} checkedKeyTree={{ value: checkedKeyTree, setValue: setCheckedKeyTree }} checkedTypeKeyTree={{ value: checkedTypeKeyTree, setValue: setCheckedTypeKeyTree }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Filter;
