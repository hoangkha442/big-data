import React, { useState, useEffect } from 'react';
import { ThemeMode } from '@pigdata/store/themeSlice';
import type { DataNode } from 'antd/es/tree';
import './style.css';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import { DefaultOptionType } from 'antd/es/select';
import FilterService from './filtercomps/FilterService';
import SearchFilter from './filtercomps/SearchFilter';
import { calculateFilterData } from './filtercomps/FilterFunction/FilterFunction';
import { BOX_SHADOW1_COLOR, BOX_SHADOW2_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import { ServiceType } from '../Map/TransformData';
import TraceTable from '@pigdata/pages/Dashboard/APM/Trace/TraceTable';
import SearchTags from './filtercomps/SearchTags';
import { Space } from 'antd';


type Props = {
    theme: ThemeMode;
};

export type StateSetter<T> = {
    value: T;
    setValue: React.Dispatch<React.SetStateAction<T>>;
};

export type GraphMode = 'list' | 'map';

const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading.loading['TypeService'];
const languageState = (state: rootState) => state.language.selectedLanguage
const timeRange = (state: rootState) => state.time.time

const selectData = createSelector([selectTables, isloadingTable, languageState, timeRange], (tables, loading, language, time) => ({
    loadingState: loading,
    rawDataType: tables['TypeService'],
    language,
    time
}));

const FilterTable = ({ theme }: Props) => {
    const { language, time } = useSelector(selectData);
    const [serviceType, setServiceType] = useState<ServiceType[] | null>(null);
    const [checkedKeyTree, setCheckedKeyTree] = useState<string[]>([]);
    const [checkedTypeKeyTree, setCheckedTypeKeyTree] = useState<string[]>([]);
    const [defaultCheckedKey, setDefaultCheckedKey] = useState<string[]>([]);
    const [defaultCheckedTypeKey, setDefaultCheckedTypeKey] = useState<string[]>([]);
    const [mapTree, setMapTree] = useState({});
    const [treeData, setTreeData] = useState<DataNode[]>([]);
    const [typeTreeData, setTypeTreeData] = useState<DataNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [optionsNode, setOptionsNode] = useState<DefaultOptionType[]>([]);

    const auth = useAuth();

    useEffect(() => {
        auth.fetchData({
            path: '/api/v1/collector/apm/service-type',
            limit: '100',
            time: time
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
            const queryParams = new URLSearchParams(location.search);
            const serviceName = queryParams.get('serviceName');
            const typeS = queryParams.get('type');

            const calculatedFilterData = calculateFilterData(serviceType, language);
            setMapTree(calculatedFilterData.mapTree);
            setOptionsNode(calculatedFilterData.dataOptions);
            setTreeData(calculatedFilterData.serviceTree);
            setTypeTreeData(calculatedFilterData.typeTree);
            setDefaultCheckedTypeKey(calculatedFilterData.defaultTypeSelect);
            setDefaultCheckedKey(calculatedFilterData.defaultSelect);

            console.log('service',serviceName,typeS)

            if (serviceName && typeS) {
                setCheckedTypeKeyTree([typeS]);
                setCheckedKeyTree([serviceName]);
            } else {
                setCheckedTypeKeyTree(calculatedFilterData.defaultTypeSelect);
                setCheckedKeyTree(calculatedFilterData.defaultSelect);
            }
        }
    }, [serviceType, language]);



    const spanStyle = {
        overflow: 'auto',
        "--text-color": theme === 'dark' ? '#3b3b3b' : '#d8d8d8',
        "--thumb-color": theme === 'dark' ? '#6a6a6a' : '#b8b8b8',
        "--thumb-color-hover": theme === 'dark' ? '#828181' : '#949494',
        flexBasis: '13%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        // width: '100%',
        // height: '75vh',
        borderWidth: '1px',
        minWidth: '180px',
        borderRadius: '3px',
        padding: '10px',
        margin: '10px',
        boxShadow:
            theme === 'light'
                ? `0 0 5px ${BOX_SHADOW1_COLOR}`
                : `0 0 5px ${BOX_SHADOW2_COLOR}`,
    } as React.CSSProperties

    return (
        <div>
            <div className="App" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: 10 }}></div>

                {/* <Space direction='vertical' style={{ paddingLeft: 12, paddingRight: 48, paddingBottom: 20 }}>
                    <Space.Compact block>
                        <SearchTags theme={theme} />
                        <SearchFilter
                            mapTree={{ value: mapTree, setValue: setMapTree }}
                            theme={theme}
                            checkedKeyTree={{ value: checkedKeyTree, setValue: setCheckedKeyTree }}
                            checkedTypeKeyTree={{ value: checkedTypeKeyTree, setValue: setCheckedTypeKeyTree }}
                            defaultCheckedKey={{ value: defaultCheckedKey, setValue: setDefaultCheckedKey }}
                            defaultCheckedTypeKey={{ value: defaultCheckedTypeKey, setValue: setDefaultCheckedTypeKey }}
                            optionsNode={{ value: optionsNode, setValue: setOptionsNode }} />
                    </Space.Compact>
                </Space> */}

                <div style={{ display: 'flex', flexDirection: 'row' }}>
                    <div
                        className='span-container'
                        style={spanStyle}
                    >
                        <FilterService theme={theme}
                            checkedKeyTree={{ value: checkedKeyTree, setValue: setCheckedKeyTree }}
                            checkedTypeKeyTree={{ value: checkedTypeKeyTree, setValue: setCheckedTypeKeyTree }}
                            defaultCheckedKey={{ value: defaultCheckedKey, setValue: setDefaultCheckedKey }}
                            defaultCheckedTypeKey={{ value: defaultCheckedTypeKey, setValue: setDefaultCheckedTypeKey }}
                            isLoading={{ value: isLoading, setValue: setIsLoading }}
                            treeData={{ value: treeData, setValue: setTreeData }}
                            typeTreeData={{ value: typeTreeData, setValue: setTypeTreeData }} />
                    </div>
                    <div style={{ flexBasis: '83%', position: 'relative', paddingTop: 11 }}>
                        <TraceTable type='*' checkedKey={checkedKeyTree} checkedTypeKey={checkedTypeKeyTree} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterTable;
