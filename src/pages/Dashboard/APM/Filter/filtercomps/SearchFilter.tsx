import { ConfigProvider, Select, Space, Tag } from 'antd'
import React from 'react'
import type { CustomTagProps } from 'rc-select/lib/BaseSelect';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { Signal } from '@preact/signals-react';
import { useSelector } from 'react-redux';
import { ThemeMode } from '@pigdata/store/themeSlice';
import { DefaultOptionType } from 'antd/es/select';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, PRIMARY_COLOR_LIGHT, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { FaSearch } from 'react-icons/fa';
import { THEME_COLOR_GREEN_3, THEME_COLOR_GREEN_5 } from '@pigdata/constants/ThemeConstant';
import { useSignals } from '@preact/signals-react/runtime';
import { StateSetter } from '../FilterTable';

type Props = {
    mapTree: StateSetter<{}>,
    theme: ThemeMode,
    checkedKeyTree: StateSetter<string[]>,
    checkedTypeKeyTree: StateSetter<string[]>,
    defaultCheckedKey: StateSetter<string[]>,
    defaultCheckedTypeKey: StateSetter<string[]>,
    optionsNode: StateSetter<DefaultOptionType[]>
}


const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector([languageState], (language) => ({
    language
}));


const SearchFilter = ({ mapTree, theme, checkedKeyTree, checkedTypeKeyTree, defaultCheckedKey, defaultCheckedTypeKey, optionsNode }: Props) => {
    const { language } = useSelector(selectData);

    const handleChange = (value: string, option: DefaultOptionType[] | DefaultOptionType) => {
        useSignals()
        if (Array.isArray(option)) {
            if (option.length > 0) {
                let checkedKeyValue = []
                let checkedTypeKeyValue = []
                for (let i = 0; i < option.length; i++) {
                    const dataCheck = option[i].value;
                    if (defaultCheckedKey.value.includes(dataCheck.toString())) {
                        checkedKeyValue.push(dataCheck)
                    }
                    if (defaultCheckedTypeKey.value.includes(dataCheck.toString())) {
                        checkedTypeKeyValue.push(dataCheck)
                    }
                }
                if (checkedKeyValue.length > 0) {
                    checkedKeyTree.setValue(checkedKeyValue);
                }
                if (checkedTypeKeyValue.length > 0) {
                    checkedTypeKeyTree.setValue(checkedTypeKeyValue);
                }
            } else {
                checkedKeyTree.setValue(defaultCheckedKey.value);
                checkedTypeKeyTree.setValue(defaultCheckedTypeKey.value);
            }
        }

    };

    const tagRender = (props: CustomTagProps) => {
        const { label, value, closable, onClose } = props;
        const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
            event.preventDefault();
            event.stopPropagation();
        };
        const colorValue: string = (() => {
            const typeValue = mapTree.value[value]
            switch (typeValue) {
                case 'Database':
                    return DATABASE_COLOR + '55';
                case 'Queue':
                    return QUEUE_COLOR + '55';
                case 'Web':
                    return WEB_COLOR + '55';
                case 'Backend':
                    return BACKEND_COLOR + '55';
                case 'Cache':
                    return CACHE_COLOR + '55';
                default:
                    return DEFAULT_COLOR + '55';
            }
        })();

        return (
            <ConfigProvider
                theme={{
                    components: {
                        Tag: {
                            defaultBg: colorValue,
                            // defaultColor: colorValue.substring(0, 7)
                        },
                    },
                    token: {
                        colorBorder: colorValue.substring(0, 7)
                    }
                }}
            >
                <Tag
                    onMouseDown={onPreventMouseDown}
                    closable={closable}
                    onClose={onClose}
                    style={{ marginRight: 3 }}
                >
                    {label}
                </Tag>
            </ConfigProvider>
        );
    };
    return (
        // <div style={{ height: '35px', flexBasis: '82.5%', display: 'flex', alignItems: 'center' }}>
        <ConfigProvider
            theme={{
                components: {
                    Select: {
                        selectorBg: theme === 'dark' ? '#3d3d3d' : '#f5f5f5',
                        optionSelectedBg: theme === 'dark' ? '#2e2e2e' : '#c7c7c7',
                    }

                },
                token: {
                    colorText: theme === 'dark' ? '#f5f5f5' : '#3d3d3d',
                    colorBgElevated: theme === 'dark' ? '#3d3d3d' : '#f5f5f5',
                    colorTextPlaceholder: theme === 'dark' ? '#c9c9c9' : '#a3a3a3',
                    colorTextTertiary: theme === 'dark' ? '#dbdbdb' : '#3d3d3d',
                    colorFillSecondary: theme === 'dark' ? '#e6e6e6' : '#3d3d3d',
                    colorFillQuaternary: theme === 'dark' ? '#3d3d3d' : '#d4d4d4',
                    colorBorderBg: theme === 'light' ? THEME_COLOR_GREEN_5 : THEME_COLOR_GREEN_3
                }
            }}
        >
            <Select
                tagRender={tagRender}
                mode="multiple"
                allowClear
                style={{ width: '100%' }}
                placeholder={<div style={{ display: 'flex', justifyContent: 'flex-start' }}>{language === 'EN' ? "Filter your Service/Type Service" : 'Chọn dịch vụ/Loại dịch vụ mong muốn'} </div>}
                onChange={handleChange}
                options={optionsNode.value}
            />
        </ConfigProvider>
        // </div>
    )
}

export default SearchFilter