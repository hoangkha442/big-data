import { Tag } from 'antd'
import React from 'react'
import { DEFAULT_TAG_COLOR, DEFAULT_TAG_COLOR_HOVER } from '../../../constants/ThemeConstant'

import { generateTimeRange } from '../functions/searchCompFn'
import { timeFromCalendar, valueDropdown } from '@pigdata/components/SearchBar/SearchBar'

type Props = {
    title: string;
}

const TimeTag = ({ title }: Props) => {
    const [isHover, setIsHover] = React.useState(false)
    const current = valueDropdown.value
    const handleHover = () => {

        const calTimeRange = generateTimeRange(title);
        timeFromCalendar.value = calTimeRange
        setIsHover(true)
    }
    const handleMouseLeave = () => {
        valueDropdown.value = current
    }

    return (
        <Tag
            onMouseEnter={handleHover}
            onMouseLeave={handleMouseLeave}
            bordered={false}
            color={!isHover ? DEFAULT_TAG_COLOR : DEFAULT_TAG_COLOR_HOVER}><strong>{title}</strong>
        </Tag>
    )
}

export default TimeTag