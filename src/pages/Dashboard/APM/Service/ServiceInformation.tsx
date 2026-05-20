/* eslint-disable @typescript-eslint/no-unused-vars */
import { DownOutlined } from '@ant-design/icons';
import { Button, Dropdown, Space } from 'antd';
import { MenuProps } from 'antd/es/menu'
import React from 'react'
import { BsReverseListColumnsReverse } from 'react-icons/bs'
import RequestError from './RequestError';
import Latency from './Latency';
import ErrorChart from './ErrorChart';
import { RadioTile, RadioTileGroup } from 'rsuite';
import { Icon } from '@rsuite/icons';
import { IoGitMergeOutline } from "react-icons/io5";
import { PiTargetBold } from "react-icons/pi";
import { VscRadioTower } from "react-icons/vsc";
// import { createURL } from '@splunk/splunk-utils/url';
import { rootState } from '@pigdata/store/store';
import { FiMonitor } from "react-icons/fi";
import { RxActivityLog } from "react-icons/rx";
import { LiaMapMarkedAltSolid } from "react-icons/lia";
import { VscSymbolMethod } from "react-icons/vsc";
import { useNavigate } from 'react-router-dom';



type Props = {
  name: string;
  type: string
};

const themeState = (state: rootState) => state.theme.theme

const ServiceInformation = ({ name, type }: Props) => {
  const navigate = useNavigate();

  // const detailsURL = createURL('app/chart-test-app/view-trace')
  const detailsURL = '/tracing'

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    const queryParams = new URLSearchParams({
      serviceName: name,
      type: type
    }).toString();

    const urlWithParams = `${detailsURL}?${queryParams}`;

    navigate(urlWithParams);
  };


  const items: MenuProps['items'] = [
    {
      label: 'View related traces',
      key: '1',
      icon: <BsReverseListColumnsReverse />,
    },
    {
      label: 'View monitors',
      key: '2',
      icon: <FiMonitor />,
      disabled: true
    },
    {
      label: 'View related logs',
      key: '3',
      icon: <RxActivityLog />,
      disabled: true

    },
    {
      label: 'View related processes',
      key: '4',
      icon: <VscSymbolMethod />,
      disabled: true
    },
    {
      label: 'View host map',
      key: '5',
      icon: <LiaMapMarkedAltSolid />,
      disabled: true
    },
  ];

  const menuProps = {
    items,
    onClick: handleMenuClick,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: "1rem" }} >
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: 20 }}> Dữ liệu tổng quan dịch vụ</div>
        <Dropdown menu={menuProps} >
          <Button size='small' style={{ color: '#FFFFFF', backgroundColor: '#0e7490' }}>
            <Space >
              View Related
              <DownOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>

      <RadioTileGroup defaultValue="private" inline aria-label="Visibility Level" >
        <RadioTile icon={<Icon as={IoGitMergeOutline} style={{ display: 'flex', fontSize: '20px', color: '#ff1919 ' }} />} label="DEPLOYMENTS" value="deployments" >


          {/* <span style={{ marginLeft: '3px', fontWeight: 500, backgroundColor: '#2c2b2b', borderRadius: '4px' }}>NOT CONFIGURED</span>
            <span style={{ marginLeft: '7px', fontWeight: 500, color: '#1e81b0' }}>Get started <TbDeviceTabletShare /></span> */}
          <div className='flex justify-center items-center rounded-md mt-[7px] bg-[#ef4444]'>
            <span className='text-white m-1 font-semibold'>Sắp ra mắt</span>
          </div>
        </RadioTile >
        < RadioTile icon={< Icon as={PiTargetBold} style={{ display: 'flex', fontSize: '20px', color: '#ff1919 ' }} />} label="SLOs" value="slos" >

          {/* <span style={{ marginLeft: '3px', fontWeight: 500, backgroundColor: '#2c2b2b', borderRadius: '4px' }}>NONE</span>
            <span style={{ marginLeft: '7px', fontWeight: 500, color: '#1e81b0' }}>Get started <TbDeviceTabletShare /></span> */}
          <div className='flex gap-4 mt-[7px]'>
            <div className='flex justify-center items-center rounded-md  bg-[#ef4444]'>
              <span className='text-white m-1 font-semibold'> 22 BREACHED</span >
            </div>
            <div className='flex justify-center items-center rounded-md  bg-cyan-600'>
              <span className='text-white m-1  font-semibold'>9 OK</span>
            </div>
          </div>
        </RadioTile >

        <RadioTile icon={<Icon as={VscRadioTower} style={{ display: 'flex', fontSize: '20px', color: '#ff1919' }} />} label="INCIDENTS" value="incidents">
          {/* <div style={{ display: 'flex', color: '#52c41a', backgroundColor: '#2A7E41', borderRadius: '4px', marginTop: '7px' }}>
            <CheckCircleTwoTone twoToneColor="#52c41a" />
            <span style={{ marginLeft: '3px', fontWeight: 500 }}>  NO REPORTED INCIDENTS</span>
          </div> */}
          <div className='flex justify-center items-center rounded-md mt-[7px] bg-[#ef4444]'>
            <span className='text-white m-1 font-semibold'>9 ACTIVE</span>
          </div>
        </RadioTile>
      </RadioTileGroup >


      <div className='grid grid-cols-2'>
        <RequestError name={name} />
        <ErrorChart name={name} />
      </div>

      <Latency name={name} />


    </div >

  )
}


export default ServiceInformation