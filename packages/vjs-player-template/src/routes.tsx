import React from 'react'
import Home from './pages/Home/index'
/*
const UIStylePage = lazy(() => import('./pages/UIStyle'))
const UIFormPage = lazy(() => import('./pages/UIForm'))
const UIFormPageEdit = lazy(() => import('./pages/UIFormEdit'))
const Preview = lazy(() => import('./pages/Preview'))
const UIStylePageEdit = lazy(() => import('./pages/UIStyle/edit'))
*/

export interface IRoute {
  pub: boolean
  label: string
  path: string
  exact?: boolean
  component: React.ReactNode
}

const routes: IRoute[] = [
  {
    pub: false, //是否公共页面，公共页面不需要登录验证
    label: 'Home',
    path: '/',
    exact: true,
    component: Home,
  },
  /*
    {
        pub: false, //是否公共页面，公共页面不需要登录验证
        label: 'UI配置',
        path: '/uistyle',
        exact: true,
        component: UIStylePage,
    },
    {
        pub: false, //是否公共页面，公共页面不需要登录验证
        label: '编辑UI配置',
        path: '/uistyle/edit/:id?',
        exact: true,
        component: UIStylePageEdit,
    },
    {
        pub: false, //是否公共页面，公共页面不需要登录验证
        label: '电子表单',
        path: '/uiform',
        exact: true,
        component: UIFormPage,
    }, {
        pub: false, //是否公共页面，公共页面不需要登录验证
        label: '编辑电子表单',
        path: '/uiform/edit/:id?',
        exact: true,
        component: UIFormPageEdit,
    },
    {
        pub: true, //是否公共页面，公共页面不需要登录验证
        label: '预览',
        path: '/uiform/preview/:id?',
        exact: true,
        component: Preview,
    },

    {
        pub: true, //是否需要登录验证
        label: '登陆界面',
        path: '/login',
        exact: true,
        component: LoginPage
    },
   
    */
]
export default routes
