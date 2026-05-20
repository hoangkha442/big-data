import React from 'react';
import useStyles from './Style/Styles';
import { useStore } from 'reactflow';
import { rootState } from '../../store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

type Props = {
    request: string;
    latency: string;
    // errorRate: string;
};


const themeState = (state: rootState) => state.theme.theme
const languageState = (state: rootState) => state.language.selectedLanguage

const selectData = createSelector(
    [themeState, languageState],
    (theme, language) => ({
        theme: theme,
        language
    })
);

const FlowInformation = ({ request, latency }: Props) => {
    const classes = useStyles();
    const { theme, language } = useSelector(selectData)

    return (
        <div>
            <div className={classes.part2}>
                <span style={{ color: theme === 'dark' ? '#59b2ff' : '#0088ff' }}>{request}</span>
                <span style={{ marginLeft: '4px', color: theme === 'dark' ? '#eeeeee' : '#242424' }}> {language === 'EN' ? 'Request Rate' : 'Tỉ lệ yêu cầu'}</span>
            </div>

            <div className={classes.part2}>
                <span style={{ color: theme === 'dark' ? '#59b2ff' : '#0088ff' }} >{latency}</span>
                <span style={{ marginLeft: '4px', color: theme === 'dark' ? '#eeeeee' : '#242424' }}> {language === 'EN' ? 'Latency' : 'Độ trễ'}</span>
            </div>

            <div className={classes.part2}>
                <span style={{ color: theme === 'dark' ? '#59b2ff' : '#0088ff' }} >0%</span>
                <span style={{ marginLeft: '4px', color: theme === 'dark' ? '#eeeeee' : '#242424' }}>{language === 'EN' ? 'Error Rate' : 'Tỉ lệ lỗi'}</span>
            </div>
        </div>
    );
};

export default FlowInformation;
