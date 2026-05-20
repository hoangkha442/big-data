import React from 'react';
import { ThemeMode } from '@pigdata/store/themeSlice';
import { Button, ConfigProvider, Switch } from 'antd';
import { Signal } from '@preact/signals-react'
import { MdKeyboardBackspace } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { setServiceLinkState } from '../../store/serviceLinkModel';
import { BorderBottomOutlined, PicCenterOutlined, VerticalAlignBottomOutlined } from '@ant-design/icons';
import { rootState } from '../../store/store';
import { createSelector } from '@reduxjs/toolkit';
import { PRIMARY_COLOR, PRIMARY_COLOR_LIGHT } from '@pigdata/constants/ServiceGraphConstant';
import { THEME_COLOR_GREEN_3, THEME_COLOR_GREEN_2, THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant';


type Props = {
    theme: ThemeMode,
    toggleSetter: React.Dispatch<React.SetStateAction<boolean>>,
    maxValue: Signal,
    minValue: Signal,
    tooglePosition: Signal
    backToMap: Signal
}

const languageState = (state: rootState) => state.language.selectedLanguage

const selectData = createSelector([languageState], (language) => ({
    language
}))

const LegendService = ({ theme, toggleSetter, maxValue, minValue, tooglePosition, backToMap }: Props) => {
    const { language } = useSelector(selectData)
    const [toggleState, setToggleState] = React.useState(false);
    const [tooglePositionState, setTooglePositionState] = React.useState(false);
    const handleToggle = (value: boolean) => {
        setToggleState(value);
        toggleSetter(value);
    }
    const dispatch = useDispatch();
    const handleOnClick = () => {
        backToMap.value = false;
        dispatch(setServiceLinkState(''))
    }

    const handleTogglePosition = (value: boolean) => {
        tooglePosition.value = value;
        setTooglePositionState(value);
    }

    return (
        <>
            <div className={`legend-service-container ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
                <div className="legend-service-header">
                    <div className='legend-service-text'> {language === 'EN' ? (<strong>Node Size </strong>) : (<strong>Kích thước Node</strong>)}</div>
                    <div className='legend-service-text'> | </div>
                    <div className='legend-service-text'> {language === 'EN' ? 'Request' : 'Yêu Cầu'}  {` (Yc/s)`} </div>
                </div>
                <div className={`legend-service-divider ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                <div className="legend-service-header">
                    <div className="legend-service-circle-container">
                        <div className={`legend-service-circle legendSmallCircle  ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                    </div>
                    <div className="legend-service-circle-container">
                        <div className={`legend-service-circle legendHugeCircle  ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                    </div>
                </div>
                <div className="legend-service-header">
                    <div className="legend-service-circle-container">
                        <div className='legend-service-text'> {language === 'EN' ? (<strong>Min </strong>) : (<strong> Tối thiểu</strong>)} {`< ${minValue.value}`} </div>
                    </div>
                    <div className="legend-service-circle-container">
                        <div className='legend-service-text'> {language === 'EN' ? (<strong>Max </strong>) : (<strong> Tối đa</strong>)} {`> ${maxValue.value}`} </div>
                    </div>
                </div>
                <div className={`legend-service-divider ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                <div className="legend-service-header">
                    <div className='legend-service-text'> {language === 'EN' ? (<strong>Edge Size </strong>) : (<strong> Kích thước Edge</strong>)}</div>
                    <div className='legend-service-text'> | </div>
                    <div className='legend-service-text'> {language === 'EN' ? 'Request' : 'Yêu Cầu'}  {` (Yc/s)`} </div>
                </div>
                <div className={`legend-service-divider ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                <div className="legend-service-header">
                    <div className="legend-service-circle-container">
                        <div className={`line-with-dot min ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                    </div>
                    <div className="legend-service-circle-container">
                        <div className={`line-with-dot max ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                    </div>
                </div>
                <div className="legend-service-header">
                    <div className="legend-service-circle-container">
                        <div className='legend-service-text'>{language === 'EN' ? (<strong>Min </strong>) : (<strong> Tối thiểu</strong>)} {`< ${minValue}`} </div>
                    </div>
                    <div className="legend-service-circle-container">
                        <div className='legend-service-text'> {language === 'EN' ? (<strong>Max </strong>) : (<strong> Tối đa</strong>)} {`> ${maxValue}`} </div>
                    </div>
                </div>
                <div className={`legend-service-divider ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                <div className="legend-service-header">
                    <div className='legend-service-text'>{language === 'EN' ? (<strong>Animation </strong>) : (<strong> Hoạt ảnh</strong>)}</div>
                    <Switch size='small' onChange={(value) => { handleToggle(value) }} defaultChecked={false} style={{ backgroundColor: toggleState ? THEME_COLOR_GREEN_3 : THEME_COLOR_GREEN_5 }} />
                </div>
                <div className={`legend-service-divider ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}></div>
                <div className="legend-service-header">
                    <div className='legend-service-text'>{language === 'EN' ? (<strong>Swap View </strong>) : (<strong> Đổi giao diện</strong>)}</div>
                    <Switch size='default' onChange={(value) => { handleTogglePosition(value) }} defaultChecked={false} style={{ backgroundColor: tooglePositionState ? THEME_COLOR_GREEN_3 : THEME_COLOR_GREEN_5}} checkedChildren={<VerticalAlignBottomOutlined />} unCheckedChildren={<PicCenterOutlined />} />
                </div>
            </div>
            {backToMap.value && (<div>
                <ConfigProvider
                    theme={{
                        components: {
                            Button: {
                                defaultBg: theme === 'dark' ? '#403c3c' : '#f0f0f0',
                                defaultColor: theme === 'dark' ? '#f0f0f0' : '#403c3c',
                            },
                        },
                    }}
                >
                    <Button onClick={handleOnClick} size='small' style={{ display: 'inline-flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                        <MdKeyboardBackspace size={20} />
                        <div style={{ marginLeft: 5 }}>
                            {language === 'EN' ? 'Back to Overview Map' : 'Trở về trang Overview'}
                        </div>
                    </Button>
                </ConfigProvider>
            </div>)}
        </>
    )
}

export default LegendService;
