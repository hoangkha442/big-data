// Libraries
import React from 'react'

// Components
import { Text } from '@pigdata/components/Text'

type Props = {
    name: string,
    value: string,
    theme: string
}

const HostInfoSystem = ({ name, value, theme }: Props) => {
    return (
        <div className='flex gap-2'>
            <div>
                <Text className='items-center' color={theme === 'light' ? "#3c444d" : "white"} >{name}: </Text>

            </div>
            <div>
                <Text className='items-center' color={theme === 'light' ? '#3c444d' : 'white'} >{value}</Text>

            </div>
        </div>
    )
}

export default HostInfoSystem