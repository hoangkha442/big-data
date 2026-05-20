// Libraries
import React from 'react'

import datasample from './sample/datasample'

// CSS
import './sample/styles.css'

// Components
import Carousel from '../../components/Carousel/Carousel'
import { Button } from '@pigdata/components/Button'

// Ant Design
import { CaretLeftOutlined, CaretRightOutlined } from '@ant-design/icons'

// Store
import { useSelector } from 'react-redux'
import { rootState } from '@pigdata/store/store'
type Props = {}

const ShowcaseService = (props: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)
    const [state, setState] = React.useState('')
    const [count, setCount] = React.useState(0)
    return (
        <div className='carfu-center'>
            <div className='absolute z-50 left-[-1.5rem] bottom-[15.5rem]' onClick={() => { setCount(count + 1); setState('prev') }}>
                <Button hoverColor={theme === 'dark' ? 'white' : ''} color={theme === 'dark' ? 'white' : ''} icon={<CaretLeftOutlined className={`${theme === 'dark' ? 'text-light-color' : 'text-dark-color'}`} />} />
            </div>
            <Carousel data={datasample} activeSlide={2} state={state} count={count} />
            <div className='absolute z-50 right-[-1.5rem] bottom-[15.5rem]' onClick={() => { setCount(count + 1); setState('next') }}>
                <Button hoverColor={theme === 'dark' ? 'white' : ''} color={theme === 'dark' ? 'white' : ''} icon={<CaretRightOutlined className={`${theme === 'dark' ? 'text-light-color' : 'text-dark-color'}`} />} />
            </div>
        </div>
    )
}

export default ShowcaseService