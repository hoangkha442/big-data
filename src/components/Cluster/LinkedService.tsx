import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setServiceLinkState } from '@pigdata/store/serviceLinkModel';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { MdKeyboardBackspace } from "react-icons/md";
import { backToMap } from '@pigdata/pages/Dashboard/APM/Cluster/Cluster';
import { HiOutlineLink } from "react-icons/hi";


type Props = {
    name: string
}
const selectLinkService = (state: rootState) => state.serviceLink.serviceLink;

const languageState = (state: rootState) => state.language.selectedLanguage

const selectData = createSelector([selectLinkService, languageState], (serviceLink, language) => ({
    serviceLink,
    language
}));

const LinkedService = ({ name }: Props) => {
    const { serviceLink, language } = useSelector(selectData);
    const dispatch = useDispatch();
    const handleClick = () => {
        if (serviceLink !== name) {
            dispatch(setServiceLinkState(name));
        } else {
            dispatch(setServiceLinkState(''));
            backToMap.value = false;
        }
    }

    return (
        <div
            className="button"
            style={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                justifyItems: 'flex-start',
                padding: '5px',
            }}
            onClick={() => handleClick()}
        >
            {serviceLink !== name ? (
                <>
                    <HiOutlineLink
                        size={20}
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start',
                            justifyItems: 'flex-start',
                        }} />
                    <span style={{ marginLeft: '10px' }}> {language === 'EN' ? 'Inspect' : 'Xem liên kết'} </span> </>) : (
                <>
                    <MdKeyboardBackspace
                        size={20}
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start',
                            justifyItems: 'flex-start',
                        }} />
                    <span style={{ marginLeft: '10px' }}> {language === 'EN' ? 'Back to Overview Map' : 'Trở về trang Overview'}</span>
                </>
            )}
        </div>
    )
}

export default LinkedService