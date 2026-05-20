import { THEME_COLOR_GREEN_3, THEME_COLOR_GREEN_2, THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant'
import { ThemeMode } from '@pigdata/store/themeSlice';
import { Button, ConfigProvider } from 'antd'
import React from 'react'

type Props = {
    theme: ThemeMode;
}

const SearchTags = ({ theme }: Props) => {
    return (

        <Button style={{
            backgroundColor: theme === 'light' ? THEME_COLOR_GREEN_5 : THEME_COLOR_GREEN_3,
            color: ' white',
            borderColor: theme === 'light' ? THEME_COLOR_GREEN_5 : THEME_COLOR_GREEN_3,
            cursor: 'default'
        }}
        >
            SearchTags
        </Button>
    )
}

export default SearchTags