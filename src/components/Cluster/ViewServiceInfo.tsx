/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
// import { Button, Drawer, Placeholder } from 'rsuite';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { setServiceState } from '@pigdata/store/serviceModel';
import { FaChartArea, FaDatabase, FaGlobe, FaLayerGroup } from "react-icons/fa";
import { openDrawerServiceInfor } from './DrawerServiceInfor';


type Props = {
    name: string,
    type: string
}


const themeState = (state: rootState) => state.theme.theme
const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector(
    [themeState, languageState],
    (theme, language) => ({
        theme: theme,
        language
    })
);

const viewServiceInfo = ({ name, type }: Props) => {

    const { theme, language } = useSelector(selectData);
    const dispatch = useDispatch();

    const handleViewService = () => {
        dispatch(setServiceState({ service: name, type: type }))
        openDrawerServiceInfor.value = true;
    }

    return (
        <>
            <div
                className="button"
                style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    justifyItems: 'flex-start',
                    padding: '5px',
                }}
                onClick={() => handleViewService()}
            >
                <FaChartArea
                    size={20}
                    style={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'flex-start',
                        justifyItems: 'flex-start',
                    }}
                />
                <span style={{ marginLeft: '10px' }}>{language === 'EN' ? 'View Service Infor' : 'Xem thông tin dịch vụ'}</span>

            </div>
            {/* <Drawer size='md' open={open} onClose={() => setOpen(false)}>
                <Drawer.Header>
                    <Drawer.Title>{name}</Drawer.Title>
                </Drawer.Header>
                <Drawer.Body>
                    <Placeholder.Paragraph />
                </Drawer.Body>
            </Drawer> */}
        </>

    );
};

export default viewServiceInfo;
