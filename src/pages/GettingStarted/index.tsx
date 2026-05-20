import React from 'react'
import WelcomePanel from './WelcomePanel'
import ShowcaseService from './ShowcaseService'

type Props = {}

const Getting_Started = (props: Props) => {
    return (
        <div className='p-4'>
            <WelcomePanel />
            <ShowcaseService />
        </div>
    )
}

export default Getting_Started