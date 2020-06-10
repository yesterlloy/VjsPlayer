import * as React from 'react'
import { DeleteOutlined } from '@ant-design/icons'
import { Draggable } from 'react-beautiful-dnd'

export interface UIContainerProps {
  children?: any
  id: string
  restProps?: any
  drag: boolean
  dragIndex: number
  data: any
  ComStore: any
  form?: any
}
interface UIContainerState {
  isFocus: boolean
  isHover: boolean
}

class UIContainer extends React.Component<UIContainerProps, UIContainerState> {
  constructor(props) {
    super(props)
    this.state = {
      isFocus: false,
      isHover: false,
    }

    this.deleteHandler = this.deleteHandler.bind(this)
    this.clickHandler = this.clickHandler.bind(this)
    this.mouseHoverHandler = this.mouseHoverHandler.bind(this)
  }

  mouseHoverHandler(e) {
    e.preventDefault()
    this.setState({
      isHover: !this.state.isHover,
    })
  }

  clickHandler(e) {
    e.preventDefault()
    e.stopPropagation()
    const { id, ComStore } = this.props
    if (!ComStore.currentItem || ComStore.currentItem.key !== id) {
      ComStore.setCurrentItem(id)
    }
  }

  deleteHandler(e) {
    e.preventDefault()
    const { id, ComStore } = this.props
    ComStore.deleteFromComTree(id)
  }

  render() {
    //console.log('container render', this.props)
    const { ComStore, children, id, drag, dragIndex, ...restProps } = this.props
    let isFocus = false
    if (ComStore.currentItem && ComStore.currentItem.key === id) {
      isFocus = true
    }

    const { isHover } = this.state

    const contStyle: React.CSSProperties = {
      position: 'relative',
      padding: '15px',
      margin: '15px',
      border: '1px dashed #999',
      flex: 1,
    }

    const contStyleH: React.CSSProperties = Object.assign({}, contStyle, {
      border: '1px dashed #1890ff',
    })

    const contStyleF: React.CSSProperties = Object.assign({}, contStyle, {
      border: '1px solid #1890ff',
    })

    const content = (
      <div
        {...restProps}
        style={isFocus ? contStyleF : isHover ? contStyleH : contStyle}
        onClick={this.clickHandler}
        onMouseEnter={this.mouseHoverHandler}
        onMouseLeave={this.mouseHoverHandler}
      >
        {React.Children.map(children, child => {
          //console.log('container child', child)
          if (this.props.form) {
            child.props.form = this.props.form
          }
          return child
        })}
        <DeleteOutlined
          style={{
            backgroundColor: '#eee',
            position: 'absolute',
            bottom: -7,
            right: 10,
            zIndex: 99,
          }}
          onClick={this.deleteHandler}
        />
      </div>
    )

    return (
      <>
        {drag ? (
          <Draggable draggableId={id} index={dragIndex}>
            {provided => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
              >
                {content}
              </div>
            )}
          </Draggable>
        ) : (
          content
        )}
      </>
    )
  }
}
export default UIContainer
