import * as React from 'react'
import { Modal } from 'antd'

interface PopupProps {
  callback: any
  message: string
}

class Popup extends React.Component<PopupProps, any> {
  constructor(props) {
    super(props)
    this.state = {
      visible: true,
    }
    this.handleOk = this.handleOk.bind(this)
    this.handleCancel = this.handleCancel.bind(this)
  }
  handleOk() {
    this.props.callback(true)
    this.setState({ visible: false })
  }
  handleCancel() {
    this.props.callback(false)
    this.setState({ visible: false })
  }

  componentWillReceiveProps() {
    this.setState({ visible: true })
  }

  render() {
    console.log('Popup render', this.props, this.state)
    const { visible } = this.state

    const modalProps = {
      title: '提示',
      visible,
      onOk: this.handleOk,
      onCancel: this.handleCancel,
    }

    return (
      <Modal {...modalProps}>
        <p>{this.props.message}</p>
      </Modal>
    )
  }
}
export default Popup
