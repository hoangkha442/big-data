// Libraries
import React from 'react'

//Design Components
import { Select } from 'antd'

// Icons
import Container from '@pigdata/components/Icons/IM/Container'
import HostIcon from '@pigdata/components/Icons/IM/HostIcon'

// Components
import { Text } from '@pigdata/components/Text'

// Store
import { useSelector } from 'react-redux'
import { rootState } from '@pigdata/store/store'

type Props = {}

const ViewSelect = (props: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)
    return (
        <div className='flex gap-2 items-center' >
            <Text bold size={16} className={`${theme === 'dark' ? 'text-dark-color' : 'text-light-color'}`}>View</Text>
            <Select
                showSearch
                defaultValue="host"
                style={{ width: 150, height: 30 }}
                placeholder="Search to Select"
                optionFilterProp="children"
                filterOption={(input, option) => (option?.value.toUpperCase() ?? '').includes(input.toUpperCase())}
                filterSort={(optionA, optionB) =>
                    (optionA?.value ?? '').toLowerCase().localeCompare((optionB?.value ?? '').toLowerCase())
                }
                options={[
                    {
                        value: 'host',
                        label: (<div className='flex items-center justify-start gap-2' >
                            <HostIcon />
                            <Text className='' size={16}>Host</Text>
                        </div>)
                    },
                    {
                        value: 'container',
                        label: (<div className='flex items-center justify-start gap-2' >
                            <Container />
                            <Text className='' size={16} >Container</Text>
                        </div>)
                    }
                ]}
            />
        </div>
    )
}

export default ViewSelect