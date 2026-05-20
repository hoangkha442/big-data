// Libraries
import React from 'react'

// Store
import { rootState } from '@pigdata/store/store';

// Redux
import { createSelector } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

// Utils
import { IListing } from '@pigdata/util/ConvertType';

// Lodash
import { isEqual } from 'lodash';

// ChartVN
import ReactECharts from '@pigdata/components/Chart/ChartVN'

// Design Components
import { Box } from '@mui/material';

// Types
import { Load_Averages } from './type';


type Props = {}



const selectTables = (state: rootState) => state.tables.tables;
const isLoadingTable = (state: rootState) => state.loading['LoadAverages']
const themeState = (state: rootState) => state.theme.theme

const selectData = createSelector(
  [selectTables, isLoadingTable, themeState],
  (tables, loading, theme) => ({
    loadAverages: tables['LoadAverages'],
    loadingState: loading,
    theme: theme
  })
);

const LoadAverages = (props: Props) => {
  const { loadAverages, loadingState, theme } = useSelector(selectData)

  const [data, setData] = React.useState<Load_Averages[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [options, setOptions] = React.useState<any>()

  React.useEffect(() => {
    if (loadAverages && loadAverages.fields.length > 0) {
      const datar = loadAverages.columns[0].map((_, index) => {
        const record: IListing = {};
        loadAverages.fields.forEach((key, i) => {
          record[key] = loadAverages.columns[i][index];
        });
        return record;
      });


      if (!isEqual(datar, data)) {
        setData(datar)
      }
      setIsLoading(false)
    }

  }, [loadAverages])

  React.useEffect(() => {
    if (loadAverages) {
      const option = {

        tooltip: {
          trigger: 'axis'
        },

        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: loadAverages.columns[0].map((item) => {
            return item.split('T')[0]
          }),

        },
        yAxis: {
          type: 'value',
          max: 10,
          interval: 5
        },
        series: [
          {
            name: 'avg(load.Load1)',
            type: 'line',
            data: loadAverages.columns[1]
          },
          {
            name: 'avg(load.Load5)',
            type: 'line',
            data: loadAverages.columns[2]
          },
          {
            name: 'avg(load.Load15)',
            type: 'line',
            data: loadAverages.columns[3]
          },

        ]
      };
      setOptions(option)
    }
  }, [loadAverages])

  React.useEffect(() => {

  }, [data])

  return (
    <Box pt="0.5rem" borderTop={'1px solid #CCCCCC'} style={{ width: '100%', height: '200px' }} >
      {options && (
        <ReactECharts option={options} />
      )}
    </Box>
  )
}
export default LoadAverages