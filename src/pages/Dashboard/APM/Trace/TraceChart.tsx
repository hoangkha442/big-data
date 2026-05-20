import React, { RefObject, useMemo } from 'react'
import { FlameChartNode, FlameChartNodes, FlameChartPlugin, TimeGridPlugin, TogglePlugin, FlameChartContainerSettings, Waterfall, FlameChartSettings } from 'flame-chart-js'
import { FlameChartContainerWrapper } from '@pigdata/components/Chart/FlameChartWrapperContainer';
import { rootState } from '@pigdata/store/store';
import { createSelector } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import styles from './styles.module.css'
import { FlameChartWrapper } from '@pigdata/components/Chart/FlameChartWrapper';
import { Loader } from 'rsuite';
import { signal } from '@preact/signals-react';
import { SpanState, setSpanState } from '@pigdata/store/spanModel';
import SpanDetails from './SpanDetails';
import { ConfigProvider, Divider, Tooltip, Tree } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { DataNode } from 'antd/es/tree';
import Split from 'react-split'
import ReactDOM from 'react-dom/client';
import { BACKEND_COLOR, CACHE_COLOR, DATABASE_COLOR, DEFAULT_COLOR, QUEUE_COLOR, WEB_COLOR } from '@pigdata/constants/ServiceGraphConstant';
import { datasample } from './SampleData/data';


const selectTables = (state: rootState) => state.tables.tables;
const isloadingTable = (state: rootState) => state.loading['TraceChart']
const themeState = (state: rootState) => state.theme.theme
const selectSpanId = (state: rootState) => state.span;
const languageState = (state: rootState) => state.language.selectedLanguage
const selectData = createSelector(
  [selectTables, isloadingTable, themeState, selectSpanId, languageState],
  (tables, loading, theme, span: SpanState, language) => ({
    rawData: tables['TraceChart'],
    loadingState: loading,
    theme: theme,
    typeData: tables['TypeService'],
    span,
    language
  })
);

export const getColorValue = (typeValue: string): string => {
  switch (typeValue) {
    case 'Database':
      return DATABASE_COLOR;
    case 'Queue':
      return QUEUE_COLOR;
    case 'Web':
      return WEB_COLOR;
    case 'Backend':
      return BACKEND_COLOR;
    case 'Cache':
      return CACHE_COLOR;
    default:
      return DEFAULT_COLOR;
  }
};


function convertTableToTree(parentIDs: string[], spanIDs: string[], names: string[], starts: string[], durations: string[], serviceName: string[], typeService: {}, listType: string[]): FlameChartNodes {
  const idToNodeMap: { [id: string]: FlameChartNode } = {};

  const uniqueSet = new Set(listType)
  const uniqueTypes = Array.from(uniqueSet);

  for (let i = 0; i < spanIDs.length; i++) {
    const ID = spanIDs[i];
    const name = names[i];
    const start = parseFloat(starts[i]);
    const duration = parseFloat(durations[i]);
    const type = serviceName[i];
    const colorValue: string = getColorValue(uniqueTypes[i]);
    const node: FlameChartNode = { name: name, start: start, duration: duration, type: type, color: colorValue, };
    idToNodeMap[ID] = node;
  }
  for (let i = 0; i < parentIDs.length; i++) {
    const parentID = parentIDs[i];

    if (parentID !== null && parentID !== '') {
      if (!idToNodeMap[parentID].children) {
        idToNodeMap[parentID].children = [];
      }
      idToNodeMap[parentID].children.push(idToNodeMap[spanIDs[i]]);
    }
  }

  // Step 4: Build the final tree structure (root nodes)
  const rootNodes: FlameChartNodes = [];
  rootNodes.push(idToNodeMap[spanIDs[0]])

  return rootNodes;
}

function convertTableToWaterFall(spanIDs: string[], names: string[], starts: string[], durations: string[], serviceNames: string[], errors: string[], typeService: {}, listType: string[]): Waterfall {
  const waterfalItems = []
  const intervalLists = {}
  const uniqueSet = new Set(listType)
  const uniqueTypes = Array.from(uniqueSet);

  for (let i = 0; i < spanIDs.length; i++) {

    let name = names[i];
    const interval = serviceNames[i];
    const type = typeService[interval];
    const start = parseFloat(starts[i]);
    const end = start + parseFloat(durations[i]);
    const error = errors[i];

    if (starts[i] && starts[i] !== '') {

      if (error) {
        if (error === 'ok') {
          name = '✔️' + ' - ' + spanIDs[i] + ' - ' + name
        } else if (error === 'notok') {
          name = '⚠️' + ' - ' + spanIDs[i] + ' - ' + name
        }
      } else {
        name = '⚠️' + ' - ' + spanIDs[i] + ' - ' + name
      }
      const waterfallItem = {
        name: name,
        intervals: type,
        timing: {
          'start': start,
          'end': end,
        }
      }
      waterfalItems.push(waterfallItem)
    }

  }
  for (let i = 0; i < uniqueTypes.length; i++) {
    const colorValue: string = getColorValue(uniqueTypes[i]);
    intervalLists[uniqueTypes[i]] = [
      {
        name: 'flowing',
        color: colorValue,
        type: 'block',
        start: 'start',
        end: 'end',
        timeframeChart: true
      },
    ]
  }

  return { items: waterfalItems, intervals: intervalLists }
}

type Props = {
  modalStatus: boolean
}

const defaultSpan = signal<string>(null)
const checkedKeyTree = signal<string[]>(null)
const treeData = signal<DataNode[]>([]);

type TooltipPosition = {
  x: number;
  y: number;
}

const GutterComponent = ({ theme }) => {
  // Define styles based on the theme prop
  const spanStyleDark = {
    '--text-color': '#3b3b3b'
  } as React.CSSProperties
  const spanStyleLight = {
    '--text-color': '#d8d8d8'
  } as React.CSSProperties

  // Return a div with the appropriate style and className
  return (
    <div
      className='gutter gutter-vertical'
      style={theme === 'dark' ? spanStyleDark : spanStyleLight}
    >
    </div>
  );
};

const TraceChart = ({ modalStatus }: Props) => {
  const { rawData, loadingState, theme, typeData, span, language } = useSelector(selectData);
  const [isLoading, setIsloading] = React.useState(false)
  const [settings, setSettings] = React.useState<FlameChartSettings>({})
  const [waterfalData, setWaterfalData] = React.useState<Waterfall>(datasample)
  const [indexService, setIndexService] = React.useState({});
  const [typeIndex, setTypeIndex] = React.useState({})
  const [zoomFlame, setZoomFlame] = React.useState<{ start: number, end: number }>()

  const [mousePosition, setMousePosition] = React.useState<TooltipPosition>({ x: 0, y: 0 })
  const [tooltipData, setTooltipData] = React.useState<string>('nothing to show')

  const dispatch = useDispatch();
  React.useEffect(() => {
    if (loadingState === true && isLoading === false) {
      setIsloading(loadingState)
    }
  }, [loadingState])


  React.useEffect(() => {
    if (rawData && rawData.columns.length > 0 && typeData && typeData.columns.length > 0) {
      const service: string[] = typeData.columns[0];
      const typeS = typeData.columns[1];
      const typeService = {};

      const serviceChart: string[] = rawData.columns[9];
      const SpanSerivce: { [key: string]: string } = {}

      service.forEach((item, index) => {
        typeService[item] = typeS[index];
      })

      serviceChart.forEach((item, index) => {
        SpanSerivce[rawData.columns[1][index]] = serviceChart[index]
      })

      const uniqueService = new Set(serviceChart);
      const uniqueArray: DataNode[] = Array.from(uniqueService).map((item) => {
        const colorValue: string = getColorValue(typeService[item]);

        const thisTitle: React.ReactNode = <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '20%', backgroundColor: colorValue }}></div>
          <div style={{ paddingLeft: '10px' }}>{item}</div>
        </div>

        return { key: item, title: thisTitle }
      });

      // const testData = convertTableToTree(rawData.columns[0], rawData.columns[1],
      //   rawData.columns[2], rawData.columns[6], rawData.columns[7], rawData.columns[9], typeService, typeS);
      const testWData = convertTableToWaterFall(rawData.columns[1],
        rawData.columns[2], rawData.columns[6], rawData.columns[7], rawData.columns[9], rawData.columns[13], typeService, typeS);
      // setFlameData(testData)
      setWaterfalData(testWData)
      setIsloading(false)
      const filterService: DataNode[] = [
        {
          title: 'Service List',
          key: 'ServiceList',
          children: uniqueArray,
        }
      ]
      treeData.value = filterService
      // setFlameChart(testData)
      defaultSpan.value = testWData.items[0].name
      let parts = testWData.items[0].name.split(' - ');
      setIndexService(SpanSerivce);
      setTypeIndex(typeService)
    } else {
      setIsloading(false)
    }

  }, [rawData, typeData, language])

  React.useEffect(() => {
    if (waterfalData && span) {
      waterfalData.items.forEach((item) => {
        const waterfalName = item.name.split(' - ')
        if (waterfalName[1] === span.Span) {
          console.log('span zoom', span.Span, item.timing.start, item.timing.end)
          setZoomFlame({ start: item.timing.start, end: item.timing.end })
        }
      })

    }
  }, [span, waterfalData])

  React.useEffect(() => {
    const backgroundColor = theme === 'dark' ? '#303030' : '#eeeeee'
    const color = theme === 'dark' ? '#eeeeee' : '#303030'
    const gridColor = theme === 'dark' ? '#515151' : '#d0cfcf'
    const newSettings: FlameChartSettings = {
      options: {
        timeUnits: 'ms',
        tooltip:
          (data, renderEngine, mouse,) => {

            setTooltipData(data.data.name)
          },
      },
      styles: {
        "main": {
          tooltipBackgroundColor: 'rgba(41, 41, 41, 0.6)',
          tooltipHeaderFontColor: 'rgb(255, 255, 255)',
          tooltipBodyFontColor: 'rgba(255, 255, 255,0.8)',
          backgroundColor: backgroundColor,
          blockHeight: 30,
          // font: '14px Inter',
          // headerTitleLeftPadding: 20
        },
        waterfallPlugin: {
          defaultHeight: 'flexible',
        },
        // "waterfallPlugin": {
        //   defaultHeight: 220,
        //   // lineWidth: 1,
        //   // lineHeight: 'inherit'
        // },
        timeframeSelectorPlugin: {
          backgroundColor: backgroundColor,
          fontColor: color,
          font: '14px Inter',
          // waterfallGraphType: 'smooth',

          // waterfallStrokeOpacity: 0.4
        },
        timeGrid: {
          color: gridColor
        },
        timeGridPlugin: {
          fontColor: color,
          font: '14px Inter'
        },
      },
    }
    setSettings(newSettings)
  }, [])

  const handleSelected = (nodeValue) => {
    if (nodeValue.node) {
      let parts = nodeValue.node.name.split(' - ');
      let spanId = parts[1]

      const thisService = indexService[spanId]
      dispatch(setSpanState({ span: spanId, service: thisService, type: typeIndex[thisService] }))
    } else {
      let parts = defaultSpan.value.split(' - ');
      let spanId = parts[1]
      const thisService = indexService[spanId]

      dispatch(setSpanState({ span: spanId, service: thisService, type: typeIndex[thisService] }))
    }
  }

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };
  return (
    <>
      <Split style={{ width: '100%', height: '77dvh' }}
        sizes={[40, 60]}
        minSize={100}
        dragInterval={1}
        cursor='row-resize'
        direction='vertical'
        className='split'
        key={theme}
        // gutterStyle={gutterStyle}
        gutter={() => {
          const gutterWrapper = document.createElement("div");

          const root = ReactDOM.createRoot(gutterWrapper);
          root.render(<GutterComponent theme={theme} />)
          return gutterWrapper;
        }}
      >
        <div style={{ width: '100%', height: '80dvh', display: 'flex', justifyContent: 'space-between' }} onMouseMove={handleMouseMove}>
          <Tooltip
            title={tooltipData}
            placement='topLeft'
            overlayStyle={{
              // position: 'fixed', // Fix the position of the tooltip
              left: mousePosition.x + 10, // Adjust the offset
              top: mousePosition.y + 10, // Adjust the offset
            }}
          >
            <div style={{
              flexBasis: '80%',
              width: '100%',
              height: '100%',
              display: 'flex',
              border: `1px solid ${theme === 'dark' ? '#515151' : '#d0cfcf'}`,
              justifyContent: 'center',
              alignItems: 'center'
            }}

            >

              {modalStatus && !isLoading ?
                (waterfalData &&
                  // zoomFlame &&
                  (<FlameChartWrapper className={styles.flameChart} waterfall={waterfalData}
                    settings={settings}
                  //  onSelect={handleSelected}
                  // zoom={zoomFlame}
                  />)
                ) : (<Loader />)}
            </div>
          </Tooltip>

          {/* 
          <Tooltip
            title="ablasdf"
            overlayStyle={{
              // position: 'fixed', // Fix the position of the tooltip
              left: mousePosition.x + 10, // Adjust the offset
              top: mousePosition.y + 10, // Adjust the offset
            }}
          > */}
          <div style={{ flexBasis: '20%', border: `1px solid ${theme === 'dark' ? '#515151' : '#d0cfcf'}` }}>
            <ConfigProvider
              theme={{
                components: {
                  Tree: {
                    nodeSelectedBg: theme === 'dark' ? '#525252' : '#c9c9c9',
                  },

                },
              }}
            >

              {treeData.value.length > 0 && <Tree
                defaultExpandAll
                style={{
                  backgroundColor: theme === 'dark' ? '#302c34' : '#ffffff',
                  color: theme === 'dark' ? '#ffffff' : '#10141c',
                  width: '100%',
                }}
                switcherIcon={<DownOutlined />}
                // onSelect={onSelect}
                // onCheck={onCheck}
                treeData={treeData.value}
              />}
            </ConfigProvider>
          </div>
          {/* </Tooltip> */}
        </div >
        <SpanDetails />
      </Split>
    </>
  )
}

export default TraceChart