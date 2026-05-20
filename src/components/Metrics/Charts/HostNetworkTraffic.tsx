import { EChartsOption } from 'echarts';
import React from 'react'

type Props = {}

function generateRandomData() {
  // Define the start date: September 3, 2010
  const startDate = new Date('2010-09-03');

  // Number of days for which to generate data
  const numDays = 200;

  // Arrays to store evaporation, rainfall data, and dates
  const evaporationData: number[] = [];
  const rainfallData: number[] = [];
  const dates: string[] = [];

  // Generate random data for the specified number of days
  for (let i = 0; i < numDays; i++) {
    // Calculate the current date by adding i days to the start date
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    // Format the current date as 'yyyy-MM-dd'
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    dates.push(formattedDate);

    // Generate random evaporation value between 0 and 100
    const randomEvaporation = Math.random() * 100;
    evaporationData.push(randomEvaporation);

    // Generate random rainfall value between 0 and 300
    const randomRainfall = Math.random() * 300;
    rainfallData.push(randomRainfall);
  }

  // Combine the data into an array of objects
  const data = dates.map((date, index) => ({
    date,
    evaporation: evaporationData[index],
    rainfall: rainfallData[index],
  }));

  return data;
}

const HostNetworkTraffic = (props: Props) => {

  const option: EChartsOption = {
    title: {
      text: 'Rainfall vs Evaporation',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        animation: false
      }
    },
    legend: {
      data: ['Evaporation', 'Rainfall'],
      left: 10
    },
    toolbox: {
      feature: {
        dataZoom: {
          yAxisIndex: 'none'
        },
        restore: {},
        saveAsImage: {}
      }
    },
    axisPointer: {
      link: [
        {
          xAxisIndex: 'all'
        }
      ]
    },
    dataZoom: [
      {
        show: true,
        realtime: true,
        start: 30,
        end: 70,
        xAxisIndex: [0, 1]
      },
      {
        type: 'inside',
        realtime: true,
        start: 30,
        end: 70,
        xAxisIndex: [0, 1]
      }
    ],
    grid: [
      {
        left: 60,
        right: 50,
        height: '35%'
      },
      {
        left: 60,
        right: 50,
        top: '55%',
        height: '35%'
      }
    ],
    xAxis: [
      {
        type: 'category',
        boundaryGap: false,
        axisLine: { onZero: true },
        data: timeData
      },
      {
        gridIndex: 1,
        type: 'category',
        boundaryGap: false,
        axisLine: { onZero: true },
        data: timeData,
        position: 'top'
      }
    ],
    yAxis: [
      {
        name: 'Evaporation(m³/s)',
        type: 'value',
        max: 500
      },
      {
        gridIndex: 1,
        name: 'Rainfall(mm)',
        type: 'value',
        inverse: true
      }
    ],
    series: [
      {
        name: 'Evaporation',
        type: 'line',
        symbolSize: 8,
        data: []
      }]
  }


  return (
    <div>
      <div>
        HostNetworkTraffic
      </div>

    </div>
  )
}

export default HostNetworkTraffic