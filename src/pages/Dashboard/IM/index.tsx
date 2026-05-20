// Libraries
import React from 'react'

// Components
import ContentHeader from '@pigdata/components/ContentHeader'
import APMIcon from '@pigdata/components/Icons/ContentHeader/ServiceGraph'

import Animated from './Animated'

type Props = {}

const IM = (props: Props) => {
  return (
    <div>
      <ContentHeader icon={<APMIcon />} title='Infrastructure Monitoring' />

      <Animated />
    </div>
  )
}

export default IM