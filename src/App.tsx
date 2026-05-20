/* eslint-disable @typescript-eslint/no-unused-vars */
// Libraries
import { Navigate, Route, Routes } from 'react-router-dom';
import GettingStarted from '@pigdata/pages/GettingStarted'
// css
import '@pigdata/App.css'

import Login from './pages/Authentication/Login';
import Frame from './components/Frame';

import { sideMenu } from './config'
import APM from './pages/Dashboard/APM';
import IM from './pages/Dashboard/IM';
import AM from './pages/Dashboard/AM'
import Process from './pages/Process/index'
import RealUserMonitor from './pages/RealUserMonitor';
// import "/node_modules/flag-icons/css/flag-icons.min.css";
import InfrastructureList from './pages/InfrastructureList/InfrastructureList';
import AuthProvider from './hooks/Authorization/AuthProvider';
import NDM from './pages/Dashboard/NDM';
import NetworkMap from './pages/NetworkMap';
import Tracing from './pages/Dashboard/APM/Tracing';
import NetworkDeviceMonitoring from './pages/NetworkDeviceMonitoring';
import PrivateRoute from './pages/PrivateRoute';

function App() {


  return (
    <AuthProvider>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<PrivateRoute />} >
          <Route path='services' element={<APM />} />
          <Route path='im' element={<IM />} />
          <Route path='/ndm' element={<NDM />} />
          <Route path='getting-started' element={<GettingStarted />} />
          <Route path='real-user' element={<RealUserMonitor />} />
          <Route path='imf' element={<InfrastructureList />} />

          <Route path="*" element={<Navigate to="/login" />} />
          <Route path='/am' element={<AM />} />
          <Route path="/process" element={<Process />} />
          <Route path="*" element={<Navigate to="/login" />} />
          <Route path='/am' element={<AM />} />
          <Route path='/networkmap' element={<NetworkMap />} />
          <Route path="/" element={<Navigate to='getting-started' />} />
          <Route path='/traces' element={<Tracing />} />
          <Route path='/netowrkDM' element={<NetworkDeviceMonitoring/>} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
