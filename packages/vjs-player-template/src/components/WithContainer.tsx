/**
 * 把UI组件包装一下，仅在配置项目中使用,提供虚线、拖拽、删除等附加功能
 * 返回值需是class类型并且有constructor方法,
 * 不然ref = (el) => this.[]=el 不起作用
 */
import * as React from 'react'
import UIContainer, { UIContainerProps } from './UIContainer'

interface Props extends UIContainerProps {
  updateAttr?: any
  restPorps?: any
}
interface options {
  container?: boolean
  style?: React.CSSProperties
}
const WithContainer = (UIComponent, opt?: options) => {
  class WrappedCom extends React.Component<Props, any> {
    constructor(props) {
      super(props)
    }

    render() {
      //console.log('wrappedCom', this.props)
      const { id, drag, dragIndex, ComStore, ...restProps } = this.props
      const containerProps = {
        id,
        drag,
        dragIndex,
        ComStore,
        data: this.props['data-comp'],
        ...restProps,
      }

      const comProps = {
        'data-comp': this.props['data-comp'],
        'data-id': this.props['id'],
        ...restProps,
      }

      let content = (
        <UIComponent {...comProps}>
          {React.Children.map(this.props.children, child => {
            child.form = this.props.form
            return child
          })}
        </UIComponent>
      )

      return (
        <div style={opt && opt.style}>
          {opt && opt.container ? (
            <UIContainer {...containerProps}>{content}</UIContainer>
          ) : (
            content
          )}
        </div>
      )
    }
  }

  return WrappedCom
}
export default WithContainer
