// // Libraries
// import React from 'react'

// // Components
// import { Text } from '../Text'

// // Store
// import { useSelector } from 'react-redux'
// import { rootState } from '@pigdata/store/store'

// type Props = {
//     title: string
//     icon: any
// }

// const ContentHeader = ({ title, icon }: Props) => {
//     const theme = useSelector((state: rootState) => state.theme.theme)
//     return (
//         <div style={{ flex: '0 0 auto' }} className={`${theme === 'light' ? 'bg-content-light ' : 'bg-content-dark '} h-12 items-center flex px-8`}>
//             <div className='flex gap-4 items-center'>
//                 {icon}
//                 <Text className={`${theme === 'light' ? 'text-light-color' : 'text-dark-color'}`} size={28} bold >
//                     {title}
//                 </Text>
//             </div>
//         </div>
//     )
// }

// export default ContentHeader

import { useState } from 'react';
import { DownOutlined } from '@ant-design/icons'; 
import ContentTabs from '../TabsContent';

type Props = {
  title: string;
};

const ContentHeader = ({ title }: Props) => {
  return (
    <div className="">
      <ContentTabs title={title} />
    </div>
  );
};

export default ContentHeader;
