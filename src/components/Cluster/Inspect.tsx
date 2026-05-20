import React from 'react';
import { rootState } from '../../store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { setServiceState } from '../../store/serviceModel';
import { VscInspect } from "react-icons/vsc";
import { openDrawer } from './DrawerTraceTable';


type Props = {
    name: string,
    type: string,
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

const Inspect = ({ name, type }: Props) => {
    const { theme, language } = useSelector(selectData)
    const dispatch = useDispatch();
    const handleInspect = () => {
        console.log('clicked')
        dispatch(setServiceState({ service: name, type: type }))
        openDrawer.value = true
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
                onClick={() => handleInspect()}
            >
                <VscInspect
                    size={20}
                    style={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignItems: 'flex-start',
                        justifyItems: 'flex-start',
                    }}
                />
                <span style={{ marginLeft: '10px' }}> {language === 'EN' ? 'View related trace' : 'Xem Trace liên quan'}</span>
            </div>
        </>

    );
};

export default Inspect;
