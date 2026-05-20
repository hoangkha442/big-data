// import React, { memo } from 'react';
// import styled from 'styled-components';

// interface LogoProps extends React.HTMLAttributes<HTMLImageElement> {
//     url: any;
//     width?: string | number;
//     height?: string | number;
//     children?: React.ReactNode;
// }

// export const Logo: React.FC<LogoProps> = memo(props => {
//     const { url, width, height, children, style, ...restOf } = props;

//     return (
//         <Wrapper src={url} style={{ width, height, ...style }} width={width} height={height} {...restOf}>
//             {children}
//         </Wrapper>
//     );
// });

// const Wrapper = styled.img`
// `;

import React, { memo } from 'react';
import styled from 'styled-components';

interface LogoProps extends React.HTMLAttributes<HTMLImageElement> {
    url: any;
    width?: string | number;
    height?: string | number;
    children?: React.ReactNode;
    showLabel?: boolean;
}

export const Logo: React.FC<LogoProps> = memo(props => {
    const { url, width, height, children, style, showLabel = false, ...restOf } = props;

    return (
        <div className="flex flex-col items-center w-full px-4 py-8 cursor-pointer">
            <Wrapper src={url} style={{ width, height, ...style }} width={width} height={height} {...restOf}>
                {children}
            </Wrapper>
            {showLabel && (
                <div className="flex justify-between items-center w-full">
                    <div className="w-1/4 border-t border-gray-500"></div>
                    <h1 className="text-white text-2xl leading-[30px] font-bold font-bai-jamjuree">PIG DATA</h1>
                    <div className="w-1/4 border-t border-gray-500"></div>
                </div>
            )}

        </div>
    );
});

const Wrapper = styled.img`
`;
