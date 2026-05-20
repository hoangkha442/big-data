import React from 'react';
import useStyles from './Style/Styles';
import { rootState } from '../../store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

type Props = {
    request: string;
    latency: string;
    error: string;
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

const Information = ({ request, latency, error }: Props) => {
    const classes = useStyles();
    const { theme, language } = useSelector(selectData)
    return (
        <div className={classes.section}>
            <div className={classes.part}>
                {language === 'EN' ? 'Request Rate' : 'Tỉ lệ yêu cầu'}
                <div>
                    <span style={{ fontWeight: '600' }}>{request}</span>
                    <span style={{ fontSize: '12px' }}> yc/s</span>
                </div>
            </div>
            <div className={classes.part}>
                {language === 'EN' ? 'Latency' : 'Độ trễ'}
                <div>
                    <span style={{ fontWeight: '600' }}>{latency}</span>
                    <span style={{ fontSize: '12px' }}>s</span>
                </div>
            </div>
            <div className={classes.part}>
                {language === 'EN' ? 'Error Rate' : 'Tỉ lệ lỗi'}
                <div>
                    <span style={{ fontWeight: '600' }}>{error}</span>
                    <span style={{ fontSize: '12px' }}> %</span>
                </div>
            </div>
        </div>
    );
};

export default Information;
