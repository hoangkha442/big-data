// Libraries
import React from 'react';

export interface TextProps extends React.HTMLAttributes<HTMLDivElement> {
    [key: string]: any;
    size?: number | string;
    color?: string;
    bold?: boolean;
    children?: React.ReactNode;
    className?: string,
}

export const Text: React.FC<TextProps> = props => {
    const { type = 'default', size = 12, bold = false, children, className, style, color, ...restOf } = props;

    return (
        <div
            className={className}
            style={{
                ...style,
                color,
                fontSize: size,
                fontWeight: bold && 'bold',
                fontFamily: 'Roboto'
            }}
            {...(restOf as any)}
        >
            {children}
        </div>
    );
};


