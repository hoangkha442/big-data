// Libraries
import React, { ReactNode, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

// Ant Design
import { ConfigProvider, Layout } from 'antd';

// Components
import SideBar from './SideBar';
import PigHeader from './Header';

// React-redux
import { useSelector } from 'react-redux';
import { rootState } from '../../store/store';
import { THEME_COLOR_GREEN_1, THEME_COLOR_GREEN_4 } from '@pigdata/constants/ThemeConstant';

const { Header, Sider, Content } = Layout;

export type MenuItems = {
    key: string,
    label: string,
    icon: ReactNode,
    style: {},
    to?: string,
    items?: MenuItems[]
}

type Props = {
    config: MenuItems[]
}

const Frame = ({ config }: Props) => {
    const [collapsed, setCollapsed] = useState(false);
    const theme = useSelector((state: rootState) => state.theme.theme)
    useEffect(() => {
        localStorage.setItem('collapse', collapsed.toString())
    }, [collapsed])


    return (
        <Layout className='' style={{ height: '100%' }}>
            <ConfigProvider
                theme={{
                    token: {
                        colorBgElevated: '#004950'
                    },
                    components: {
                        Menu: {
                            itemHoverColor: 'white',
                            itemSelectedBg: 'rgba(255, 255, 255, 0.25)',
                            itemSelectedColor: 'white'
                        }
                    }
                }}
            >
                <Sider width={283} trigger={null} collapsible collapsed={collapsed} collapsedWidth={60}>
                    <SideBar config={config} onChange={setCollapsed} collapsed={collapsed} />
                </Sider>
            </ConfigProvider>
            <Layout style={{ display: 'flex', flexDirection: 'column', flexFlow: 'column', height: '100%', background: '#f0f0f0' }}>
                <Header style={{
                    padding: 0,
                    margin: '8px',
                    background: theme === "light" ? 'white' : 'white',
                    flex: '0 0 auto',
                    height: '90px',
                }}>
                    <PigHeader />
                </Header>
                <Content
                    style={{
                        flex: '1 1 auto',
                        background: theme === 'light' ? 'white' : 'black',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default Frame;