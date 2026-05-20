// Libraries
import React from 'react'

// Components
import { Text } from '@pigdata/components/Text'
type Props = {
    name: string,
    value: string,
    theme: string
}

const HostTag = ({ name, value, theme }: Props) => {

    return (
        <div className='flex gap-8 items-center justify-start' >
            <div>
                <Text color={theme === 'light' ? "#1C2B34AD" : 'white'} size={12}>{name}</Text>

            </div>
            <div className='flex  gap-3 bg-tag-light rounded-lg p-1'>
                <Text size={12} className='text-light-tag'>{value}</Text>
            </div>
        </div>
    )
}

export default HostTag
