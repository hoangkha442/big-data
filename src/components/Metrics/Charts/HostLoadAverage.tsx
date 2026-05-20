import ReactECharts from '@pigdata/components/Chart/ChartVN';
import { LINE_CHART_COLOR_RANGE} from '@pigdata/constants/ThemeConstant';
import { EChartsOption } from 'echarts';
import React from 'react'

type Props = {}

const HostLoadAverage = (props: Props) => {
    let base = +new Date(2010, 9, 3);
    let oneDay = 24 * 3600 * 1000;

    const [dataseries1, setDataSeries1] = React.useState([[base, 10]])
    const [dataSeries2, setDataSeries2] = React.useState([[base, 10]]);
    const [dataSeries3, setDataSeries3] = React.useState([[base, 10]]);
    const [dataSeries4, setDataSeries4] = React.useState([[base, 10]]);

    React.useEffect(() => {


        for (let i = 1; i < 200; i++) {
            let now = new Date((base += oneDay));

            // Generate random values for each data series
            const randomData = Math.random() * 50;
            const randomDataSeries2 = Math.random() * 50;
            const randomDataSeries3 = Math.random() * 50;
            const randomDataSeries4 = Math.random() * 50;

            // Calculate the total sum of the random values
            const totalSum = randomData + randomDataSeries2 + randomDataSeries3 + randomDataSeries4;

            // Calculate scaling factors to adjust values if the total sum exceeds 100
            const scalingFactor = totalSum > 100 ? 100 / totalSum : 1;

            // Adjust values if necessary and push to each data series
            dataseries1.push([+now, Math.round(randomData * scalingFactor * 100) / 100]);
            dataSeries2.push([+now, Math.round(randomDataSeries2 * scalingFactor * 100) / 100]);
            dataSeries3.push([+now, Math.round(randomDataSeries3 * scalingFactor * 100) / 100]);
            dataSeries4.push([+now, Math.round(randomDataSeries4 * scalingFactor * 100) / 100]);
        }

        // Update the state variables with the new data
        setDataSeries1(dataseries1)
        setDataSeries2(dataSeries2);
        setDataSeries3(dataSeries3);
        setDataSeries4(dataSeries4);
    }, []);
    console.log(dataSeries2)
    const option: EChartsOption = {
        tooltip: {
            trigger: 'axis',
            position: function (pt) {
                return [pt[0], '10%'];
            }
        },
        toolbox: {
            feature: {
                restore: {},
                saveAsImage: {}
            }
        },
        xAxis: [{
            type: 'time',
            boundaryGap: [0, '100%'],
            // max: 100
        }],
        yAxis: {
            type: 'value',
            boundaryGap: [0, '100%'],
            max: 'dataMax'
        },
        dataZoom: [
            {
                type: 'inside',
                start: 0,
                end: 20
            },
        ],
        series: [
            {
                name: 'Series1',
                type: 'line',
                smooth: true,
                symbol: 'none',
                data: dataseries1,
                color: LINE_CHART_COLOR_RANGE[3]
            },
            {
                name: 'Series2',
                type: 'line',
                smooth: true,
                symbol: 'none',
                data: dataSeries2,
                color: LINE_CHART_COLOR_RANGE[2]
            },
            {
                name: 'Series3',
                type: 'line',
                smooth: true,
                symbol: 'none',
                data: dataSeries3,
                color: LINE_CHART_COLOR_RANGE[1]
            },
            {
                name: 'Series4',
                type: 'line',
                smooth: true,
                symbol: 'none',
                data: dataSeries4,
                color: LINE_CHART_COLOR_RANGE[0],

            }
        ]
    };


    return (
        <div style={{ width: '45%', height: 250 }}>
            <div>Load Average</div>
            <ReactECharts option={option} />
        </div>

    )
}

export default HostLoadAverage