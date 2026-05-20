/* eslint-disable @typescript-eslint/ban-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Field, Select } from '@headlessui/react'
import clsx from 'clsx'
import ScatterPlot from './ScatterPlot'
import { useAuth } from '@pigdata/hooks/Authorization/AuthProvider'
import ReactECharts from '@pigdata/components/Chart/ChartVN';
import dayjs from "dayjs";
import {
    Spin
} from "antd";
import { LoadingOutlined } from '@ant-design/icons';
import { THEME_COLOR_GREEN_1 } from '@pigdata/constants/ThemeConstant'

type Props = {}

const Chart1 = (props: Props) => {
    const auth = useAuth();
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('timeseries');
    const [selectedOption, setSelectedOption] = useState('total-cpu');
    const [data, setData] = useState([]);
    const [chartOptions, setChartOptions] = useState({});

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const fetchData = (metric) => {
        setLoading(true);
        auth.fetchData({
            path: '/api/v1/collector/process/observe-process',
            host: '*',
            time: "30d",
            metric: metric
        })
            .then((data) => {
                setData(data.result);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                setLoading(false);
            });
    };

    const handleSelectionChange = (event) => {
        const value = event.target.value;
        setSelectedOption(value);

        let metric = '';
        switch (value) {
            case 'total-cpu':
                fetchData('cpu.totalPct'); // Fetch userPct first
                break;
            case 'user-cpu':
                metric = 'cpu.userPct';
                break;
            case 'system-cpu':
                metric = 'cpu.systemPct';
                break;
            case 'num-threads':
                metric = 'cpu.numThreads';
                break;
            case 'voluntary':
                metric = 'voluntaryCtxSwitches';
                break;
            case 'involuntary':
                metric = 'involuntaryCtxSwitches';
                break;
            default:
                break;
        }

        if (metric) {
            fetchData(metric);
        }
    };

    useEffect(() => {
        if (selectedOption === 'total-cpu') {
            fetchData("cpu.totalPct");
        } else if (selectedOption === 'user-cpu') {
            fetchData("cpu.userPct");
        } else if (selectedOption === 'system-cpu') {
            fetchData("cpu.systemPct");
        } else if (selectedOption === 'num-threads') {
            fetchData("cpu.numThreads");
        } else if (selectedOption === 'voluntary') {
            fetchData("voluntaryCtxSwitches");
        } else {
            fetchData("involuntaryCtxSwitches");
        }
    }, [selectedOption])

    useEffect(() => {
        if (data?.length > 0) {
            const xAxis = data.map(item => dayjs(item['_time']).format('DD/MM/YY'));

            const series = data.flatMap(item => {
                const checkKey = Object.keys(item).filter((key) => key !== "_time" && key !== "_span" && key !== "_spandays");
                if (checkKey.length > 0) {
                    return checkKey.map((key) => ({
                        name: key,
                        type: 'bar',
                        data: data.map(item => Math.round(item[key])),
                        showSymbol: false,
                    }));
                }
                return [];
            });

            const options = {
                tooltip: {
                    trigger: 'axis',
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true,
                },
                toolbox: {
                    show: true,
                    feature: {
                        mark: { show: true },
                        magicType: { show: true, type: ['line', 'bar'] },
                        saveAsImage: { show: true }
                    }
                },
                xAxis: {
                    type: 'category',
                    data: xAxis,
                },
                yAxis: {
                    type: 'value',
                },
                series: series,
            };

            setChartOptions(options);
        }
    }, [data])


    return (
        <div className=" pt-2 px-4">
            <div className="mx-auto w-full max-w-lg divide-y divide-white/5 rounded-xl bg-black/5">
                <Disclosure as="div" className="p-6" defaultOpen={true}>
                    <DisclosureButton className="group flex w-full items-center justify-between ">
                        <span className="text-sm/6 font-medium text-black ">
                            Summary Graphs
                        </span>
                        <ChevronDownIcon className="size-5 fill-black/60  group-data-[open]:rotate-180" />
                    </DisclosureButton>
                    <div>
                        <DisclosurePanel className="mt-2 text-sm/5 text-black/50 ">
                            <div >
                                <ul className='flex flex-wrap -mb-px text-sm font-medium text-center' id="default-tab"  >
                                    <li role="presentation">
                                        <button className="inline-block p-2 rounded border-2 border-gray-300 focus:text-white  hover:border-gray-600 focus:bg-[#006bc2]"
                                            aria-selected={activeTab === 'timeseries'}
                                            onClick={() => handleTabClick('timeseries')}>Timeseries</button>
                                    </li>
                                    <li role="presentation">
                                        <button className="inline-block p-2 rounded border-2 border-gray-300 focus:text-white  hover:border-gray-600 focus:bg-[#006bc2]"
                                            aria-selected={activeTab === 'scatterplot'}
                                            onClick={() => handleTabClick('scatterplot')}>Scatter Plot</button>
                                    </li>
                                </ul>
                            </div>

                            <Field>
                                <div className="relative">
                                    <Select
                                        className={clsx(
                                            'mt-3 w-full block appearance-none rounded-lg border-none bg-white py-1.5 px-3 text-sm/6 text-black',
                                            'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
                                            // Make the text of each option black on Windows
                                            '*:text-black'
                                        )}
                                        onChange={handleSelectionChange}
                                        value={selectedOption}
                                    >
                                        <option value="total-cpu">Total CPU %</option>
                                        <option value="user-cpu">User CPU %</option>
                                        <option value="system-cpu">System CPU %</option>
                                        <option value="num-threads"># of Threads</option>
                                        <option value="voluntary">Voluntary Context Switches</option>
                                        <option value="involuntary">Involuntary Context Switches</option>
                                    </Select>
                                    <ChevronDownIcon
                                        className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-black/60"
                                        aria-hidden="true"
                                    />
                                </div>
                            </Field>
                            <div >
                                {loading ? (
                                    <Spin indicator={<LoadingOutlined spin />} style={{ display: 'flex', justifyContent: 'center', color: THEME_COLOR_GREEN_1 }} />
                                ) : (
                                    <>
                                        {activeTab === 'timeseries' && <ReactECharts option={chartOptions} style={{ height: '30vh', width: '100%' }} />}
                                        {activeTab === 'scatterplot' && <ScatterPlot />}
                                    </>
                                )}
                            </div>

                        </DisclosurePanel>
                    </div>
                </Disclosure>
            </div>
        </div>
    )
}

export default Chart1