import React from 'react'

type Props = {}

const WelcomePanel = (props: Props) => {
    return (
        <div className='carfu-gradient-panel'>
            <div className='carfu-text-title'>
                Welcome to PIG DATA!
            </div>
            <div className='carfu-text-slogan'>
                Observability Solution for you
            </div>
            <div className='carfu-small-container'>
                <div className='carfu-text-problem'>
                    What is your problem?
                </div>
            </div>
        </div>
    )
}

export default WelcomePanel