import React from 'react'

type Props = {
    id: string;
    size: number;
    color: string;
}

const CustomMarker = ({ size, id, color }: Props) => {
    return (
        <svg style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0 }}>
            <defs>
                <marker className="react-flow__arrowhead" id={id} markerWidth={size} markerHeight={size} viewBox="-10 -10 20 20" markerUnits="strokeWidth" orient="auto-start-reverse" refX="-5" refY="0">
                    <polyline stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" fill={color} points="-5,-4 0,0 -5,4 -5,-4">
                    </polyline>
                </marker>
            </defs>
        </svg>
    )
}

export default CustomMarker