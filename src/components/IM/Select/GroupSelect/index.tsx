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
    dataFilter: any[],
    setGroupSelect: (value: string[]) => void
}

export const GroupSelect = ({ dataFilter, setGroupSelect }: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)
    return (
        <div className='flex gap-2 items-center' >
            <Text bold size={16} className={`${theme === 'dark' ? 'text-dark-color' : 'text-light-color'}`}>Group</Text>
            <Select
                mode='multiple'
                placeholder='Filter your field'
                options={dataFilter} style={{
                    minWidth: 200
                }}
                onChange={(value: string[]) => setGroupSelect(value)}
            />
        </div>
    )
}

export default GroupSelect