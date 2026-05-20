import React from 'react'
import { BaseEdge, EdgeLabelRenderer, EdgeProps, getBezierPath, getMarkerEnd } from 'reactflow';
import './buttonedge.css';

function modifyCurve(pathData: string) {
    // Split the path data into segments
    const pathSegments = pathData.split(' ');

    // Extract the endpoint coordinates
    const [command, control1, control2, endpoint] = pathSegments;

    // Split the endpoint coordinates into x and y values
    const [x, y] = endpoint.split(',');

    // Reduce the x-coordinate by 10 units
    const newX = parseFloat(x) - 10;

    // Create the new endpoint
    const newEndpoint = `${newX},${y}`;

    // Replace the old endpoint in the path data
    const newPathData = `${command} ${control1} ${control2} ${newEndpoint}`;

    return newPathData;
}


function MovableEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    data
}: EdgeProps) {
    const [edgePath] = getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });
    const newPath = modifyCurve(edgePath);
    const pathElement = document.createElementNS("http://www.w3.org/2000/svg", "path");
    pathElement.setAttribute("d", newPath);
    const pathLength = pathElement.getTotalLength();
    const velocity = 64;
    const duration = pathLength / velocity;
    const durationStart = duration / 4;
    const enableAnimation = data.animationEdge;
    const statusColor: {[key: string]: string} = {}
    for (let i = 0; i <= 3; i++) {
        if (i * 25 < data.errorRatio) {
            statusColor[i] = '#ff3856'
        } else {
            statusColor[i] = '#91c483'
        }
    }

    return (
        <>
            <BaseEdge path={newPath} markerEnd={markerEnd} style={style} id={id} />
            <path d={newPath} stroke="none" strokeWidth="2" fill="none" id={`${id}wire`} />
            {
                enableAnimation && (<>
                    <circle cx="0" cy="0" r="4" fill={statusColor[0]} className={data.className}>
                        <animateMotion dur={`${duration}`} repeatCount="indefinite">
                            <mpath xlinkHref={`#${id}wire`} />
                        </animateMotion>
                    </circle>
                    <circle cx="0" cy="0" r="4" fill={statusColor[1]} className={data.className}>
                        <animateMotion dur={`${duration}`} repeatCount="indefinite" begin={`${durationStart}`}>
                            <mpath xlinkHref={`#${id}wire`} />
                        </animateMotion>
                    </circle>
                    <circle cx="0" cy="0" r="4" fill={statusColor[2]} className={data.className}>
                        <animateMotion dur={`${duration}`} repeatCount="indefinite" begin={`${durationStart * 2}`}>
                            <mpath xlinkHref={`#${id}wire`} />
                        </animateMotion>
                    </circle>
                    <circle cx="0" cy="0" r="4" fill={statusColor[3]} className={data.className}>
                        <animateMotion dur={`${duration}`} repeatCount="indefinite" begin={`${durationStart * 3}`}>
                            <mpath xlinkHref={`#${id}wire`} />
                        </animateMotion>
                    </circle>
                </>)
            }
        </>
    );
}

export default MovableEdge