// // Antd Design
// import { DownOutlined } from '@ant-design/icons';
// import type { MenuProps } from 'antd';
// import { Dropdown } from 'antd';

// // Components
// import { Text } from '../Text'

// // i18n
// import { useTranslation } from 'react-i18next';
// import { translations } from '../../locales/translations';
// import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
// import Avatar from './Avatar';

// type Props = {
//     username: string,
//     avatar: string,
//     role: string
// }

// const UserSetting = (props: Props) => {
//     const { username } = props
//     // const navigate = useNavigate()
//     const { i18n } = useTranslation()
//     const { t } = useTranslation()
//     const auth = useAuth();
//     const items: MenuProps['items'] = [
//         {
//             label: t(translations.setting.children.accountSetting.title),
//             key: 0,
//         },
//         {
//             label: t(translations.setting.children.planAndUsage.title),
//             key: 1,
//         },
//         {
//             label: t(translations.language.title),
//             key: 3,
//             children: [
//                 {
//                     label: 'VI',
//                     key: 3.1,
//                     onClick: () => { i18n.changeLanguage('vi') },
//                 },
//                 {
//                     label: 'EN',
//                     key: 3.2,
//                     onClick: () => { i18n.changeLanguage('en') }
//                 }
//             ]
//         },
//         {
//             label: t(translations.setting.children.logout.title),
//             key: 2,
//             onClick: () => auth.logOut()
//         },
//     ];
//     return (
//         <Dropdown className='h-10' menu={{ items }} trigger={['click']}>
//             <div className='flex flex-row items-center justify-center gap-2 px-2'>
//                 {/* <img className='rounded-full w-8 h-8' src={avatar} /> */}
//                 <Avatar name={username} />
//                 <div className='justify-around flex items-center flex-col'>
//                     <Text size={14}>{username}</Text>
//                 </div>
//                 <DownOutlined />
//             </div>
//         </Dropdown>
//     )


// }

// export default UserSetting;
import { DownOutlined, UserOutlined, SettingOutlined, TranslationOutlined, LogoutOutlined, BulbOutlined, BulbFilled } from '@ant-design/icons';
import { Dropdown, Switch, MenuProps } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { translations } from '../../locales/translations';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import Avatar from './Avatar';
import { rootState } from '@pigdata/store/store';
import { setThemeState } from '@pigdata/store/themeSlice';

type Props = {
    username: string,
    avatar: string,
    role: string
}

const UserSetting = (props: Props) => {
    const { username, avatar, role } = props;
    const { i18n } = useTranslation();
    const { t } = useTranslation();
    const auth = useAuth();
    const dispatch = useDispatch();
    const themeState = useSelector((state: rootState) => state.theme.theme); // Lấy trạng thái theme từ Redux

    const toggleTheme = (checked: boolean, event: React.MouseEvent) => {
        event.stopPropagation();
        dispatch(setThemeState(checked ? 'light' : 'dark')); // Cập nhật trạng thái theme trong Redux
    };

    const items: MenuProps['items'] = [
        {
            label: (
                <div className="menu-item">
                    <UserOutlined /> {t(translations.setting.children.accountSetting.title)}
                </div>
            ),
            key: '0',
        },
        {
            label: (
                <div className="menu-item font-inter text-sm">
                    <SettingOutlined /> {t('Setting')}
                </div>
            ),
            key: '1',
        },
        {
            label: (
                <div className="menu-item flex justify-between items-center">
                    <div className="flex items-center gap-2 font-inter text-sm">
                        {themeState === 'light' ? <BulbOutlined /> : <BulbFilled />} 
                        {themeState === 'light' ? t('Light') : t('Dark')}
                    </div>
                    <Switch 
                        checked={themeState === 'light'} 
                        onChange={toggleTheme} 
                        style={{ backgroundColor: themeState === 'light' ? '#C4C4CF' : '#C4C4CF' }} // Set màu mặc định
                    />
                </div>
            ),
            key: '4',
        },
        {
            label: (
                <div className="menu-item font-inter text-sm">
                    <LogoutOutlined /> {t(translations.setting.children.logout.title)}
                </div>
            ),
            key: '2',
            onClick: () => auth.logOut(),
        },
    ];

    return (
        <Dropdown className='h-10' menu={{ items }} trigger={['click']}>
            <div className='flex flex-row items-center justify-center gap-2 px-2 cursor-pointer dropdown-user'>
                <Avatar name={username} size={50} />
                <div className='font-inter text-[#212121]'>
                    <p className='font-bold text-base'>{username}</p>
                    <p className='text-sm mt-0'>{role}</p>
                </div>
                <DownOutlined />
            </div>
        </Dropdown>
    );
}

export default UserSetting;
