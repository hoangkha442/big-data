import { Tabs } from 'antd';
import { ThemeMode } from '@pigdata/store/themeSlice';
import { Box } from '@mui/material';
import { useState } from 'react';

import { StateSetter } from '../FilterTable';
import SearchBar from '@pigdata/components/SearchBar/SearchBar';
import pauseIcon from '../../../../../assets/images/menu/pause.png'
import { ServiceDropdown } from '@pigdata/components/TabsContent/ServiceDropdown';
import ContentTabs from '@pigdata/components/TabsContent';

type Props = {
  theme: ThemeMode;
  graphMode: StateSetter<string>;
};

const { TabPane } = Tabs;

const SwitchGraphMode = ({ theme, graphMode }: Props) => {
  const tabStyle = {
    backgroundColor: theme === 'dark' ? '#3B3B3B' : 'white',
    color: theme === 'dark' ? 'white' : '#404040',
  };

  // Define selectedService state inside the component
  const [selectedService, setSelectedService] = useState('Top Services');

  return (
    <div className='w-full'>
      <Tabs
        defaultActiveKey={graphMode.value}
        activeKey={graphMode.value}
        onChange={(key) => graphMode.setValue(key)}
        tabBarStyle={{
          backgroundColor: theme === 'dark' ? '#2D2D2D' : '#FFFFFF',
        }}
        tabBarExtraContent={
          <div className="flex items-center justify-end gap-4 pr-6">
            {/* Pause Button */}
            <div className="bg-gradient-to-br from-[#729EFD] to-[#8A64D6] w-10 h-10 flex justify-center items-center rounded-lg cursor-pointer">
              <img className='w-6 h-6' src={pauseIcon} alt="" />
            </div>

            <SearchBar />
          </div>
        }
      >
        <TabPane
          tab={
            <Box display="flex">
              <span style={tabStyle}>Performance</span>
            </Box>
          }
          key="performance"
        >
            <div className="h-20 px-8 bg-white">
            <div className="flex gap-4 items-center justify-between h-20">
              <p className='text-2xl font-bold font-inter'>Service Tracking Health Cards</p>
              <ServiceDropdown
                selectedService={selectedService}
                setSelectedService={setSelectedService}
              />
            </div>
          </div>
        </TabPane>

        <TabPane
          tab={
            <Box display="flex">
              <span style={tabStyle}>Map</span>
            </Box>
          }
          key="map"
        >
          <div className="h-20 px-8 bg-white">
            <div className="flex gap-4 items-center justify-between h-20">
              <p className='text-2xl font-bold font-inter'>Service Tracking Health Cards</p>
              <ServiceDropdown
                selectedService={selectedService}
                setSelectedService={setSelectedService}
              />
            </div>
          </div>
        </TabPane>

        <TabPane
          tab={
            <Box display="flex">
              <span style={tabStyle}>Reliability</span>
            </Box>
          }
          key="reliability"
        >
            <div className="h-20 px-8 bg-white">
            <div className="flex gap-4 items-center justify-between h-20">
              <p className='text-2xl font-bold font-inter'>Service Tracking Health Cards</p>
              <ServiceDropdown
                selectedService={selectedService}
                setSelectedService={setSelectedService}
              />
            </div>
          </div>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default SwitchGraphMode;
