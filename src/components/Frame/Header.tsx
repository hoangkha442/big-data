// // Libraries
// import React from 'react'

// // Components
// import { LightIcon } from '../Icons/Theme/LightIcon';
// import { NotiIcon } from '../Icons/Notification/NotiIcon';
// import UserSetting from '../UserSetting';
// import PigInput from '../Input';
// import DarkIcon from '../Icons/Theme/DarkIcon';
// import { SearchOutlined } from '@ant-design/icons';

// // Store
// import { setThemeState } from '../../store/themeSlice';
// import { rootState } from '../../store/store';

// // React-Redux
// import { useDispatch, useSelector } from 'react-redux';
// import SearchBar from '../SearchBar/SearchBar';
// import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
// import RefreshComponent from '../RefreshComponent';

// type Props = {}

// const PigHeader = (props: Props) => {
//     const dispatch = useDispatch()
//     const themeState = useSelector((state: rootState) => state.theme.theme)
//     const auth = useAuth();

//     return (
//         <div className='px-4 flex justify-between items-center'>
//             <div>
//                 <PigInput className='w-80 rounded-2xl' placeholder='Search for anything...' prefix={<SearchOutlined />} />
//             </div>
//             <div className='flex gap-3'>
//                 <div className='h-10 items-center flex justify-center'>
//                     <RefreshComponent />
//                 </div>
//                 <div className='h-10 items-center flex justify-center'>
//                     <SearchBar />

//                 </div>
//                 <div className='bg-[#EEF8F7] w-10 h-10 items-center flex justify-center rounded-full'>
//                     <NotiIcon />
//                 </div>
//                 <div className='bg-[#EEF8F7] w-10 h-10 items-center flex justify-center rounded-full cursor-pointer' onClick={() => dispatch(setThemeState(themeState === "dark" ? "light" : "dark"))}>
//                     {themeState === "dark" ? (
//                         <LightIcon />
//                     ) : (<DarkIcon />)}
//                 </div>
//                 <div className='bg-[#EEF8F7] rounded-3xl  h-10 items-center flex justify-center cursor-pointer pr-4' >
//                     <UserSetting username={auth.getUserInfor() ? auth.getUserInfor().name : ''} role='chudoanhnghiep' avatar='https://en.pimg.jp/086/590/896/1/86590896.jpg' />
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default PigHeader
import { useLocation } from 'react-router-dom';

import UserSetting from '../UserSetting';
import PigInput from '../Input';
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';

const PigHeader = () => {

  const { pathname } = useLocation();
  const auth = useAuth();
  console.log('auth: ', auth);

  return (
    <div className="px-7 flex justify-between items-center h-full">
      <div className="flex-1">
        <p className="capitalize text-[#212121] text-[32px] leading-[38.4px] font-bold">
          {pathname.slice(1)}
        </p>
      </div>
      
      <div className="flex-1 flex justify-center">
        <div className="w-full flex items-center">
          <PigInput
            className="rounded-full"
            placeholder="Search or navigate to..."
            prefix={null}
          />
        </div>
      </div>

      <div className="flex-1 flex justify-end">
        <div className="h-10 items-center flex justify-center cursor-pointer pr-4">
          <UserSetting
            username={auth.getUserInfor() ? auth.getUserInfor().name : ''}
            role="chudoanhnghiep"
            avatar="https://en.pimg.jp/086/590/896/1/86590896.jpg"
          />
        </div>
      </div>
    </div>
  );
};

export default PigHeader;
