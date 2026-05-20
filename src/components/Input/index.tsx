// import { ConfigProvider, Input } from 'antd'
// import React, { FC } from 'react'
// import { InputProps as AntdInputProps } from 'antd/lib/input';




// interface InputProps extends AntdInputProps {
//     className: string,
//     placeholder: string,
//     onChange?: (value: any) => void,
//     prefix?: any
// }

// const PigInput: FC<InputProps> = props => {
//     const { className, placeholder, prefix, onChange } = props
//     return (
//         <ConfigProvider
//             theme={{
//                 token: {
//                     colorBgContainer: "#EDEDED",
//                     colorPrimary: "#004950",
//                     colorTextPlaceholder: "#004950",
//                     colorText: "#004950"
//                 },
//                 components: {
//                     Input: {

//                     },
//                 },
//             }}
//         >
//             <Input className={className} placeholder={placeholder} prefix={prefix} onChange={onChange} />
//         </ConfigProvider>
//     )
// }

// export default PigInput

import { ConfigProvider, Input } from 'antd';
import { FC } from 'react';
import { InputProps as AntdInputProps } from 'antd/lib/input';
import { SearchOutlined, MenuOutlined } from '@ant-design/icons';

interface InputProps extends AntdInputProps {
  className?: string;
  placeholder: string;
  onChange?: (value: any) => void;
  prefix?: any;
}

const PigInput: FC<InputProps> = (props) => {
  const { className, placeholder, onChange } = props;

  return (
    <ConfigProvider
      theme={{
        token: {
          colorBgContainer: '#F5F5F5',
          colorPrimary: '#BFBFBF',
          colorTextPlaceholder: '#7A7A7A',
          colorText: '#212121',
        },
        components: {},
      }}
    >
      <Input
        className={`w-full px-4 rounded-lg ${className}`}
        placeholder={placeholder}
        prefix={<MenuOutlined style={{ fontSize: '18px', color: '#66646B', marginRight: '8px' }} />}
        suffix={<SearchOutlined style={{ fontSize: '18px', color: '#66646B', cursor: 'pointer' }} />} 
        onChange={onChange}
        style={{
          backgroundColor: '#F6F6F6',
          width: '628px',
          height: '40px',
          borderRadius: '8px',
          border: '1px solid #EDEDED',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          lineHeight: '21px',
          fontWeight: 400,
        }}
      />
    </ConfigProvider>
  );
};

export default PigInput;
