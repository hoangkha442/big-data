import ContentHeader from '@pigdata/components/ContentHeader'
import APMIcon from '@pigdata/components/Icons/ContentHeader/ServiceGraph'
import React from 'react'
import FilterTable from '../Filter/FilterTable'
import { rootState } from '@pigdata/store/store'
import { createSelector } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'

type Props = {}
const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme,
    })
);

const Tracing = (props: Props) => {
    const { theme } = useSelector(selectData)

    return (
        <div>
            <ContentHeader title='Application Performance Monitoring - Tracing' />
            <FilterTable theme={theme} />
        </div>
    )
}

export default Tracing