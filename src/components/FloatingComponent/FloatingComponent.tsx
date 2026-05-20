// FloatingComponent.js
import React from 'react';
import { CSSProperties } from 'styled-components';
import LinkedService from '../Cluster/LinkedService';
import Inspect from '../Cluster/Inspect';
import ViewServiceInfo from '../Cluster/ViewServiceInfo';

export type FloatingProps = {
    x: number,
    y: number,
    name: string,
    typeService: string,

}


const FloatingComponent = (position: FloatingProps) => {
    const style = {
        position: 'absolute',
        left: position.x,
        top: position.y,
        zIndex: '1000',
    } as CSSProperties;

    return <div style={style} id="floatingComponent">
        {/* <Inspect name={position.name} type={position.typeService} /> */}
        <ViewServiceInfo name={position.name} type={position.typeService} />
    </div>;
};

export default FloatingComponent;
