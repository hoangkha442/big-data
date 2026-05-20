import React, { useState } from 'react';

type Props = {};

const DarkIcon = (props: Props) => {
    const [isHovered, setIsHovered] = useState(false);

    const iconStyle: React.CSSProperties = {
        width: '20px',
        height: '20px',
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
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M18.9813 10.8095C18.824 12.5117 18.1852 14.1339 17.1396 15.4863C16.094 16.8387 14.6848 17.8653 13.0771 18.4461C11.4693 19.0268 9.72933 19.1377 8.06085 18.7656C6.39236 18.3936 4.86434 17.5541 3.65557 16.3453C2.4468 15.1365 1.60729 13.6085 1.23525 11.94C0.863222 10.2715 0.974063 8.53162 1.55481 6.92383C2.13555 5.31604 3.16218 3.9069 4.51456 2.86128C5.86694 1.81567 7.48914 1.17684 9.19135 1.01953C8.19476 2.3678 7.7152 4.02898 7.83988 5.70095C7.96456 7.37291 8.68521 8.94459 9.87075 10.1301C11.0563 11.3157 12.628 12.0363 14.2999 12.161C15.9719 12.2857 17.6331 11.8061 18.9813 10.8095Z"
            />
        </svg>
    );
};

export default DarkIcon;
