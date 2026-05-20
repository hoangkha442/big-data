// Libraries
import React, { useEffect, useMemo, useRef, useState } from 'react'

// React-Spring
import { useTransition, animated } from '@react-spring/web'
import useMeasure from 'react-use-measure'

// Types
import { FieldData, FilterData, InfraHost, MergeData } from '@pigdata/types/IMType'

// Data
import { arrayOfMergeData } from '../../../data/arraySample'

// Styles
import styles from './styles/styles.module.css'

// Ant Design
import { Drawer } from 'antd'
import { CloseOutlined } from '@ant-design/icons'

// MUI
import { Tooltip } from '@mui/material';

// Hook
import { BorderHoneyComp } from '@pigdata/hooks/IM/BorderHoneyComp'
import { getBorderColor, getColor } from '@pigdata/hooks/IM/getColor'
import { CalcRelativeDimension } from '@pigdata/hooks/IM/CalcRelativeDimension'
import { CalcAbsoluteDimension } from '@pigdata/hooks/IM/CalcAbsoluteDimension'
import { handleGroupByField, handleFilterByHostName } from '@pigdata/hooks/IM/HandleGroup'


import { signal } from '@preact/signals-react';

// Components
import ViewSelect from '@pigdata/components/IM/Select/ViewSelect'
import FilterSelect from '@pigdata/components/IM/Select/FilterSelect'
import GroupSelect from '@pigdata/components/IM/Select/GroupSelect'
import FillSelect from '@pigdata/components/IM/Select/FillSelect'
import { dataFilter } from '@pigdata/constants/IM/dataFilter'
import { Text } from '@pigdata/components/Text'

// Store
import { useSelector } from 'react-redux'
import { rootState } from '@pigdata/store/store'

// DrawerDetail
import DrawerDetail from './DrawerDetail/DrawerDetail'

type Props = {}


export const Animated = () => {
    const collapse = localStorage.getItem('collapse')
    const theme = useSelector((state: rootState) => state.theme.theme)

    const [isLoading, setIsLoading] = useState(false);
    const [option, setOption] = useState<string[]>([])
    const [inFraHostData, setInfraHostData] = useState<any>([]);
    const [hostInfoData, setHostInfoData] = useState<any>([]);
    const [mergeData, setMergeData] = useState<MergeData[]>([])
    const [dataTrans, setDataTrans] = useState<MergeData[]>(mergeData)
    const [fieldTrans, setFieldTrans] = useState<any[]>([])
    const [tagSelect, setTagSelect] = useState<string[]>([])
    const [input, setInput] = useState('')
    const [hostname, setHostname] = useState('all')
    const [isZoom, setIsZoom] = useState(false)
    const [idZoom, setIdZoom] = useState<string>('')
    const [tag, setTag] = useState<string[]>([])
    const [open, setOpen] = useState(false);
    const [idDrawer, setIdDrawer] = useState('')
    const tempDataTrans = signal<MergeData[]>([])
    const [dataSelected, setDataSelected] = useState<any>({})
    const [currentFilter, setCurrentFilter] = useState<string>('')
    const [currentValueFilter, setCurrentValueFilter] = useState<string>('')
    const [selectedValue, setSelectedValue] = useState<FilterData[]>([])
    const [ip, setIp] = useState<string[]>([])
    const [availableTags, setAvailableTags] = useState(tag)
    const [availableIps, setAvailableIps] = useState(ip)
    const [statusHostname, setStatusHostname] = useState(false);
    const [clickStatus, setClickStatus] = useState(true)
    const [groupSelect, setGroupSelect] = useState<string[]>([])
    const [levelMultiply, setLevelMultiply] = useState<number>(1)
    const [statusSearch, setStatusSearch] = useState(false);
    const columns = 8
    const currentAreaPosition = signal<{ [key: string]: { xIndex: number, yIndex: number } }>({})

    const onClose = () => {
        setOpen(false);
    };

    const borderHoneyComb = BorderHoneyComp(10, 0.05)


    useEffect(() => {
        const newData = {}
        setIsZoom(false)
        let combinedData: MergeData[] = [];
        let newWidth = 130
        arrayOfMergeData.forEach((child: MergeData, i: any) => {
            const x = 20 + i % columns * newWidth * 1.15 + (i / columns) % 2 * 80
            const y = 40 + Math.floor(i / columns) * 140
            let thisRole = 'UnknownRole';
            let thisTeam = 'UnknownTeam';
            let thisZone = 'UnknownZone';
            if (child.Apps) {
                if (Array.isArray(child.Apps)) {
                    child.Apps.forEach((item) => {
                        if (item.includes('__')) {
                            const KeyValue = item.split('__')
                            switch (KeyValue[0]) {
                                case 'Role': thisRole = KeyValue[1]; break;
                                case 'Zone': thisZone = KeyValue[1]; break;
                                case 'Team': thisTeam = KeyValue[1]; break;
                                default:
                            }
                        }
                    })
                } else {
                    const item = child.Apps as string;
                    if (item.includes('__')) {
                        const KeyValue = item.split('__')
                        switch (KeyValue[0]) {
                            case 'Role': thisRole = KeyValue[1]; break;
                            case 'Zone': thisZone = KeyValue[1]; break;
                            case 'Team': thisTeam = KeyValue[1]; break;
                            default:
                        }
                    }
                }
            }

            combinedData.push({ ...child, x, y, width: 300, height: 130, Role: thisRole, Team: thisTeam, Zone: thisZone });
        });


        setDataTrans(combinedData)
        setMergeData(combinedData)
        const tempStatus = statusSearch;
        setStatusSearch(!tempStatus);
        tempDataTrans.value = combinedData
    }, [inFraHostData, hostInfoData])

    useEffect(() => {
        setOption(['all', ...mergeData.map((item) => item.hostname)]);
        let newTag = mergeData.map((item) => item.Apps)
        const tagFilter = newTag.flat().filter((item) => item != undefined)
        const newTagFilter = tagFilter.filter((value, index, array) => array.indexOf(value) === index)
        const newIp = mergeData.map((item) => item.ip)
        const ipFilter = newIp.flat().filter((item) => item != undefined)
        const newIpFilter = ipFilter.filter((value, index, array) => array.indexOf(value) === index)
        setTag(newTagFilter)
        setAvailableTags(newTagFilter)
        setIp(newIpFilter)
        setAvailableIps(newIpFilter)
    }, [mergeData])

    useEffect(() => {
        let selectedTag = selectedValue.filter((item) => item.field === 'tags').map((item) => item.value)
        let newTag = tag.filter((item) => !selectedTag.includes(item))
        let selectedIp = selectedValue.filter((item) => item.field === 'ip').map((item) => item.value)
        let newIp = ip.filter((item) => !selectedIp.includes(item))
        setAvailableTags(newTag)
        setAvailableIps(newIp)
        handleChange(hostname, selectedTag)
    }, [selectedValue])

    useEffect(() => {

        let newData = inFraHostData.find((item: InfraHost) => item.hostname == idDrawer)
        setDataSelected(newData)

    }, [idDrawer])

    useEffect(() => {
        setIdZoom('');
        const result: { [key: string]: MergeData[] } = {}
        let tempTitle = ''
        let mapTitle: { [key: string]: string[] } = {};
        let tempT = 'init'
        const layers: { [key: number]: string[] } = {}
        //later, use dataTrans for real data
        dataTrans.forEach((itemTrans, divisor) => {
            groupSelect.forEach((itemField, index) => {
                const thisAtt = itemTrans[itemField]
                if (tempTitle === '') {
                    tempTitle = thisAtt
                } else {
                    tempTitle = tempTitle + '-' + thisAtt
                }
                if (!result[tempTitle]) {
                    result[tempTitle] = [];
                }
                if (!layers[index]) {
                    layers[index] = [];
                }
                if (!(layers[index].includes(tempTitle))) {
                    layers[index].push(tempTitle);
                }
                if (!mapTitle[tempT]) {
                    mapTitle[tempT] = []
                }
                if (!mapTitle[tempT].includes(thisAtt)) {
                    mapTitle[tempT].push(thisAtt)
                }
                result[tempTitle].push(itemTrans)
                tempT = thisAtt
                if (index === (groupSelect.length - 1)) {
                    tempTitle = '';
                    mapTitle[tempT] = []
                    tempT = 'init'
                }
            })
        })

        const numberOfApR = 3;
        if (mapTitle['init']) {
            currentAreaPosition.value = {}
            CalcRelativeDimension(numberOfApR, ['init'], mapTitle, currentAreaPosition, '', result)
            const tempasdf = currentAreaPosition.value
            const calDataTrans = signal<MergeData[]>([])
            const calFieldTrans = signal<FieldData[]>([])
            const nextXPostion = signal<number>(0)
            const maxHeight = signal<number>(0)
            CalcAbsoluteDimension(currentAreaPosition, result, calDataTrans, calFieldTrans, ['init'], mapTitle, '', nextXPostion, maxHeight, numberOfApR)
            const resultMergeData = calDataTrans.value
            const resultFieldData = calFieldTrans.value
            setLevelMultiply(0.4)
            setFieldTrans(resultFieldData)
            setDataTrans(resultMergeData)
        } else {
            setLevelMultiply(1)
            setFieldTrans([])
            handleChange(hostname, tagSelect)
        }
    }, [groupSelect, statusSearch])

    useEffect(() => {
        if (currentFilter && currentValueFilter) {

            let data = selectedValue.find((item) => {
                if (item.field === currentFilter && item.value === currentValueFilter) {
                    return item
                }
                return null
            })

            if (data === undefined) {
                setSelectedValue([
                    ...selectedValue,
                    {
                        field: currentFilter,
                        value: currentValueFilter
                    }
                ])

            }
            setCurrentFilter('')
            setCurrentValueFilter('')

        }
    }, [currentFilter, currentValueFilter])

    useEffect(() => {
        if (clickStatus) {
            document.addEventListener("click", handleOutsideClick)
            return () => {
                document.removeEventListener("click", handleOutsideClick)
            }
        }

    }, [clickStatus])

    const [ref, { width }] = useMeasure()

    const handleChange = (currentHostname: string, tag: string[]) => {
        let currentCombineData = handleFilterByHostName(currentHostname, tag, setHostname,
            setIdZoom, setInput, setIsZoom, mergeData, setDataTrans, tempDataTrans)
        if (!currentCombineData) {
            currentCombineData = dataTrans
        }
        handleGroupByField(tag, currentCombineData, currentHostname, setIdZoom,
            tagSelect, dataTrans, hostname, setTagSelect,
            setDataTrans, tempDataTrans, setFieldTrans)
    }

    const [heights, gridItems] = useMemo(() => {
        let heights = new Array(columns).fill(0)
        return [heights, dataTrans]
    }, [columns, dataTrans, width])

    const [heightsField, gridFieldItems] = useMemo(() => {
        let heights = new Array(columns).fill(0)
        return [heights, fieldTrans]
    }, [columns, fieldTrans, width])

    const transitions = useTransition(gridItems, {
        key: (item: MergeData) => item.hostname,
        from: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 0 }),
        enter: ({ x, y, width, height }) => ({ x, y: y, width, height, opacity: 1 }),
        update: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 1 }),
        leave: { height: 0, opacity: 0 },
        config: { mass: 2, tension: 50, friction: 25 },
    })

    const transitionsField = useTransition(gridFieldItems, {
        key: (item: FieldData) => item.key,
        from: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 0 }),
        enter: ({ x, y, width, height }) => ({ x, y: y, width, height, opacity: 1 }),
        update: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 1 }),
        leave: { height: 0, opacity: 0 },
    })

    const currentRef = useRef(null)

    const handleOutsideClick = (event: any) => {
        if (clickStatus) {
            const drawerElement = document.getElementById(`${idDrawer} - drawer`)
            if ((drawerElement && drawerElement.contains(event.target)) || event.target.id || event.target.className === "ant-drawer-body" || event.target.className === "ant-drawer-content" || event.target.className === "ant-drawer-content-wrapper" || event.target.className === "ant-drawer-header" || event.target.className === "MuiBox-root css-19s3t1h") {
            }
            else {
                setTimeout(() => {
                    setStatusHostname(false)

                }, 1000)
                setIdZoom('')

            }
            setClickStatus(false)
            setTimeout(() => {
                setClickStatus(true)
            }, 1000)
        }
    }

    const handleViewDetail = (value: any) => {
        if (value !== '') {
            setStatusHostname(true)
        }
        if (clickStatus) {
            setOpen(true)
        }
        setIdZoom(value)
        setIdDrawer(value)
    }

    return (
        <>
            <div className='flex justify-between p-4'>
                <ViewSelect />
                <FilterSelect handleChange={handleChange} hostname={hostname} tag={tag} />
                <GroupSelect dataFilter={dataFilter} setGroupSelect={setGroupSelect} />
                <FillSelect currentFilter={'currentFilter'} availableIps={['a', 'b', 'c']} availableTags={['a', 'b', 'c']} />
            </div>
            <div ref={ref} className={styles.list}>


                {transitions((style: any, item, t) => {
                    return (
                        <animated.div className={styles.card} style={{
                            ...style,
                            zIndex: idZoom === item.hostname ? 1500 : 10,
                            x: idZoom === item.hostname ? 20 : style.x,
                            y: idZoom === item.hostname ? 40 : style.y,
                            transition: idZoom === item.hostname || statusHostname ? 'transform 0.5s' : '',
                        }}>

                            <Tooltip title={<Text color="white" bold size={12} className='p-2'>{item.hostname}</Text>} arrow placement='top'>
                                <span
                                    className={styles.outside}
                                    onClick={() => {
                                        handleViewDetail(item.hostname);
                                    }}
                                    style={{
                                        zIndex: idZoom === item.hostname || statusHostname ? 1500 : 1,
                                        clipPath: `polygon(${borderHoneyComb})`,
                                        display: "flex",
                                        transition: 'width 1s, height 1s',
                                        justifyContent: 'center', alignItems: 'center',
                                        position: 'absolute',
                                        background: `${getBorderColor(parseFloat(item.CPU))}`,
                                        height: !isZoom ? (idZoom === item.hostname ? "303.108891325px" : `${173.205080757 * levelMultiply}px`) : (idZoom === item.hostname ? "303.108891325px" : `${259.807621135 * levelMultiply}px`),
                                        width: !isZoom ? (idZoom === item.hostname ? "262.5px" : `${150 * levelMultiply}px`) : (idZoom === item.hostname ? "262.5x" : `${225 * levelMultiply}px`),
                                        filter: 'drop-shadow(5px 6px 3px rgba(50, 50, 0, 0.5))',
                                    }}
                                >
                                    <div
                                        style={{
                                            clipPath: `polygon(${borderHoneyComb})`,
                                            height: !isZoom ? (idZoom === item.hostname ? "242.48711306px" : `${138.564064606 * levelMultiply}px`) : (idZoom === item.hostname ? "242.48711306px" : `${207.846096908 * levelMultiply}px`),
                                            width: !isZoom ? (idZoom === item.hostname ? "210px" : `${120 * levelMultiply}px`) : (idZoom === item.hostname ? "210px" : `${180 * levelMultiply}px`),
                                            transition: 'width 1s, height 1s',
                                            display: "flex",
                                            justifyContent: 'center', alignItems: 'center',
                                            position: 'relative',
                                        }}
                                        className={styles.inside}

                                    >
                                        <div id={item.hostname} style={{
                                            cursor: 'pointer',
                                            position: 'absolute',

                                            height: !isZoom ? (idZoom === item.hostname ? "886.810013475px" : `${147.801668913 * levelMultiply}px`) : (idZoom === item.hostname ? "886.810013475px" : `${295.603337825 * levelMultiply}px`),
                                            width: !isZoom ? (idZoom === item.hostname ? "768px" : `${128 * levelMultiply}px`) : (idZoom === item.hostname ? "768px" : `${256 * levelMultiply}px`),
                                            transition: 'width 1s, height 1s',
                                            background: (input.length === 0 || input.toLowerCase() === 'all') ? getColor(parseFloat(item.CPU)) :
                                                (item.hostname.toLowerCase().includes(input.toLowerCase()) ? getColor(parseFloat(item.CPU)) : "grey"),
                                            opacity: (!idZoom) ? 1 : (item.hostname === idZoom ? 1 : 0.5),
                                        }}
                                        />
                                        {item.hostname === idZoom && (<div
                                            id={item.hostname} ref={currentRef} style={{ position: 'absolute', width: '100%', height: '100%', boxShadow: "2" }}></div>
                                        )}
                                    </div>
                                </span>
                            </Tooltip>
                        </animated.div>
                    )
                })}
                {transitionsField((style, item, t) => {
                    let color = 'none'
                    switch (item.layer) {
                        // default:
                        // case 1: color = theme === 'dark' ? '#474747' : '#bfbfbf'; break;
                        // case 2: color = theme === 'dark' ? '#383838' : '#d1d1d1'; break;
                        // case 3: color = theme === 'dark' ? '#292929' : '#e6e6e6'; break;
                    }
                    return (

                        <animated.div className={styles.card} style={{ ...style, zIndex: item.layer }}>
                            <div className={styles.text}>
                                {item.item}
                            </div>
                            <div style={{ width: item.width, height: item.height, backgroundColor: color }}>

                            </div>
                        </animated.div>

                    )
                })}
            </div >

            <div id={idDrawer}>
                <Drawer id={`${idDrawer} - drawer`} title={<div id={idDrawer} style={{ color: theme === 'light' ? '#302c34' : '#eeeeee' }}>{`Hostname: ${idDrawer}`}</div>
                } placement="right" closeIcon={<CloseOutlined id={'close-drawer'} style={{ color: theme === 'light' ? '#302c34' : '#eeeeee' }} />} onClose={onClose} open={open} width={collapse === 'true' ? 1100 : 900} style={{ backgroundColor: theme === 'dark' ? '#302c34' : '#eeeeee', color: theme === 'light' ? '#302c34' : '#eeeeee' }} closable={true}
                >
                    <DrawerDetail theme={theme} data={dataTrans.find((item: MergeData) => item.hostname == idDrawer)} />
                </Drawer>
            </div>

        </>
    )
}

export default Animated