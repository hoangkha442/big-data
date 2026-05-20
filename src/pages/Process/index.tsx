/* eslint-disable @typescript-eslint/ban-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import ContentHeader from '@pigdata/components/ContentHeader'
import { VscServerProcess } from "react-icons/vsc";
import { createSelector } from '@reduxjs/toolkit';
import { rootState } from '@pigdata/store/store';
import Processes from './Process';

const themeState = (state: rootState) => state.theme.theme;
const selectData = createSelector(
    [themeState],
    (theme) => ({
        theme: theme,
    })
);

type Props = {}

const Process = (props: Props) => {
    return (
        <div>
            <ContentHeader title='Process' icon={<VscServerProcess className='h-full w-[30px]' />} />
            <Processes />
        </div>
    )
}

export default Process