import React from 'react'
import './loadingEffect.scss'

type Props = {}

const WaveLoading = (props: Props) => {
    return (
        <div className='loader-container'>
            <div className="loading">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
            </div>
        </div>
    )
}

export default WaveLoading