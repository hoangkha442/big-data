// Libraries
import React from 'react'

// Ant Design
import { Select } from 'antd'

// Components
import { Text } from '@pigdata/components/Text'

// Store
import { useSelector } from 'react-redux'
import { rootState } from '@pigdata/store/store'

type Props = {
    handleChange: (hostname: string, tag: string[]) => void,
    hostname: string,
    tag: string[]
}

export const FilterSelect = ({ handleChange, hostname, tag }: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)

    return (
        <div className='flex gap-2 items-center' >
            <Text bold size={16} className={`${theme === 'dark' ? 'text-dark-color' : 'text-light-color'}`}>Filter</Text>
            <Select
                showSearch
                mode="multiple"
                onChange={(value: []) => {
                    handleChange(hostname, value)
                }}
                style={{
                    minWidth: 200
                }}
                autoFocus
                placeholder="Search to Select"
                optionFilterProp="children"
                filterOption={(input, option) => (option?.label.toUpperCase() ?? '').includes(input.toUpperCase())}
                filterSort={(optionA, optionB) =>
                    (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
                }
                options={tag.map((item) => {
                    return {
                        value: item,
                        label: item
                    }
                })}
            />

        </div>
    )
}

export default FilterSelect