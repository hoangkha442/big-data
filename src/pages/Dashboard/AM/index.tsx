import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider';
import React, { useState, useEffect } from 'react';

type Props = {}

const AM = (props: Props) => {
  const user = useAuth();
  const [amData, setAmData] = useState<string>("");

  useEffect(() => {
    console.log('am');
    user.fetchData({ path: '/api/v1/collector/apm/service-flow', 
      host: '*',
      limit: '',
      time: ''
      
    })
      .then((data: any) => {
        console.log('amData', data);
        // Assuming data is a string, set it to the state
        setAmData(data);
      })
      .catch((error: any) => {
        console.error('Error fetching data:', error);
        // Handle error here
      });
  }, []);

  return (
    <div>
      <div>AM</div>
      {/* <div>Data: {amData}</div> */}
    </div>
  );
}

export default AM;
