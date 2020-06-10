import React from 'react'
import { Spin } from 'antd'

const Loading: React.FC<any> = props => {
  return (
    <div
      style={{
        padding: 40,
        textAlign: 'center',
      }}
    >
      <Spin />
    </div>
  )
}

export default Loading
