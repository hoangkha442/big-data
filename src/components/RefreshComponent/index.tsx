import { SearchOutlined } from '@ant-design/icons'
import { THEME_COLOR_GREEN_2, THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant'
import { setRefreshState } from '@pigdata/store/refreshModel'
import { rootState } from '@pigdata/store/store'
import { createSelector } from '@reduxjs/toolkit'
import { Button, ConfigProvider } from 'antd'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './styles.css'
import { GrRotateRight } from "react-icons/gr";

type Props = {}

const refreshState = (state: rootState) => state.refresh.refreshSwap
const themeState = (state: rootState) => state.theme.theme
const selectData = createSelector([refreshState, themeState], (refresh, theme) => ({
    refresh: refresh,
    theme
}))

const RefreshComponent = (props: Props) => {
    const { refresh, theme } = useSelector(selectData)
    const dispatch = useDispatch()
    const [isLoading, setIsLoading] = React.useState(false);

    const handleClickRefresh = () => {
        dispatch(setRefreshState(!refresh))
        setIsLoading(true)
    }
    

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 800)

        return () => clearTimeout(timer)
    }, [refresh])

    return (
        <ConfigProvider
            theme={{
                components: {
                    Button: {
                        colorPrimaryHover:theme === 'light' ?  THEME_COLOR_GREEN_2: THEME_COLOR_GREEN_5,
                    },
                },
                token: {
                    // colorPrimaryBg: THEME_COLOR_GREEN_2,
                    // colorPrimary: THEME_COLOR_GREEN_2
                    // colorBgBase: THEME_COLOR_GREEN_2

                },
            }}
        >
            <Button
                // loading={isLoading}
                className={theme ==='light' ? 'refreshBtnLight' : 'refreshBtnDark'}
                onClick={handleClickRefresh}
                type="primary"
                shape="circle"
                icon={<GrRotateRight size='20' className={isLoading && "rotateIcon"} />
                } />
        </ConfigProvider>

    )
}

export default RefreshComponent