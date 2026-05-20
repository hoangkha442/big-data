import { rootState } from '@pigdata/store/store'
import React from 'react'
import { useSelector } from 'react-redux'

type Props = {}

const APMIcon = (props: Props) => {
    const theme = useSelector((state: rootState) => state.theme.theme)
    return (
        <>
            {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6C21.1045 6 22 5.10455 22 4C22 2.89543 21.1045 2 20 2C18.8954 2 18 2.89543 18 4C18 5.10455 18.8954 6 20 6Z" fill="#001D21" stroke="#001D21" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M20 22C21.1045 22 22 21.1045 22 20C22 18.8954 21.1045 18 20 18C18.8954 18 18 18.8954 18 20C18 21.1045 18.8954 22 20 22Z" fill="#001D21" stroke="#001D21" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M4 6C5.10455 6 6 5.10455 6 4C6 2.89543 5.10455 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10455 2.89543 6 4 6Z" fill="#001D21" stroke="#001D21" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M4 22C5.10455 22 6 21.1045 6 20C6 18.8954 5.10455 18 4 18C2.89543 18 2 18.8954 2 20C2 21.1045 2.89543 22 4 22Z" fill="#001D21" stroke="#001D21" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M10 4H14" stroke="#001D21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 8L8 16" stroke="#001D21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20 10V14" stroke="#001D21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6C21.1045 6 22 5.10455 22 4C22 2.89543 21.1045 2 20 2C18.8954 2 18 2.89543 18 4C18 5.10455 18.8954 6 20 6Z" fill="#EEF8F7" stroke="#EEF8F7" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M20 22C21.1045 22 22 21.1045 22 20C22 18.8954 21.1045 18 20 18C18.8954 18 18 18.8954 18 20C18 21.1045 18.8954 22 20 22Z" fill="#EEF8F7" stroke="#EEF8F7" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M4 6C5.10455 6 6 5.10455 6 4C6 2.89543 5.10455 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10455 2.89543 6 4 6Z" fill="#EEF8F7" stroke="#EEF8F7" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M4 22C5.10455 22 6 21.1045 6 20C6 18.8954 5.10455 18 4 18C2.89543 18 2 18.8954 2 20C2 21.1045 2.89543 22 4 22Z" fill="#EEF8F7" stroke="#EEF8F7" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M10 4H14" stroke="#EEF8F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 8L8 16" stroke="#EEF8F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20 10V14" stroke="#EEF8F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>


            )}
        </>
    )
}

export default APMIcon