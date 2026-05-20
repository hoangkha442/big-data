import React, { useState } from 'react';

type Props = {};

export const LightIcon = (props: Props) => {
    const [isHovered, setIsHovered] = useState(false);

    const iconStyle: React.CSSProperties = {
        width: '24px',
        height: '24px',
        stroke: '#003A40',
        strokeWidth: '2',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        transform: isHovered ? 'scale(1.2)' : 'scale(1)',
        transition: 'transform 0.3s ease-in-out',
        cursor: 'pointer',
    };

    return (
        <svg
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={iconStyle}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <g clipPath="url(#clip0_190_576)">
                <path d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z" fill="#003A40" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 1V3" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 21V23" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4.21997 4.22L5.63997 5.64" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.36 18.36L19.78 19.78" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M1 12H3" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 12H23" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4.21997 19.78L5.63997 18.36" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.36 5.64L19.78 4.22" stroke="#003A40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs>
                <clipPath id="clip0_190_576">
                    <rect width="24" height="24" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
};
