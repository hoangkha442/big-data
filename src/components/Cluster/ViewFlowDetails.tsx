import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimeline } from '@fortawesome/free-solid-svg-icons';

type Props = {}

const ViewFlowDetails = (props: Props) => {
    return (
        <div
            className="button"
            style={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                padding: '5px',
            }}
        >
            <FontAwesomeIcon
                icon={faTimeline}
                style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                }}
            />
            <span style={{ marginLeft: '10px' }}>View flow details</span>
        </div>
    )
}

export default ViewFlowDetails