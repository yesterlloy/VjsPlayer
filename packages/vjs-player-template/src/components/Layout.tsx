import * as React from 'react'
import { Layout, Menu } from 'antd'
import { Link } from 'react-router-dom'

const { Header, Content, Footer } = Layout

const tabs = [
  {
    label: 'UI配置',
    path: '/uistyle',
  },
  {
    label: '电子表单',
    path: '/uiform',
  },
]

export default props => {
  const { location } = props

  console.log('Layout render', props)
  let defaultKey: string = tabs[0].path
  tabs.forEach(t =>
    location.pathname.indexOf(t.path) > -1 ? (defaultKey = t.path) : null
  )
  return (
    <Layout className="layout">
      <Header style={{ display: 'flex' }}>
        <div className="ui-logo">电子表单</div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={[defaultKey]}
          style={{ lineHeight: '64px' }}
        >
          {tabs.map(tab => (
            <Menu.Item key={tab.path}>
              <Link to={tab.path}>{tab.label}</Link>
            </Menu.Item>
          ))}
        </Menu>
      </Header>
      <Content style={{ padding: '0 20px', marginTop: '20px' }}>
        <div style={{ background: '#fff', padding: '20px', minHeight: 280 }}>
          {props.children}
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>云粒智慧电子表单系统</Footer>
    </Layout>
  )
}
