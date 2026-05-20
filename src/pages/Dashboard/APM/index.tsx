/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-types */
// Libraries
import React from 'react'

// Components
import ContentHeader from '@pigdata/components/ContentHeader'
import APMIcon from '@pigdata/components/Icons/ContentHeader/ServiceGraph'
import Filter from './Filter/Filter'
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';
import DrawerTraceTable from '@pigdata/components/Cluster/DrawerTraceTable';
import DrawerServiceInfor from '@pigdata/components/Cluster/DrawerServiceInfor';

type Props = {}

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme,
    })
);

const APM = (props: Props) => {
    const { theme } = useSelector(selectData)
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', flexFlow: 'column' , padding: '0px 8px 8px', background: '#F0F0F0'}}>
            {/* <ContentHeader title='Service Tracking Health Cards' /> */}
            <Filter theme={theme} />
            <DrawerTraceTable />
            <DrawerServiceInfor />
        </div>
    )
}

export default APM