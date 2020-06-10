import * as React from 'react'
import { Route, Redirect } from 'react-router-dom'
import Layout from './Layout'

export interface IPrivateRoute {
  component: React.ReactNode
}

export default function PrivateRoute({ component: Component, ...rest }) {
  let userInfo = localStorage.getItem('userInfo')
  userInfo = userInfo ? JSON.parse(userInfo) : null

  return (
    <Route
      {...rest}
      render={props =>
        userInfo !== null ? (
          <Layout {...props} userInfo={userInfo}>
            <Component {...props} userInfo={userInfo} />
          </Layout>
        ) : (
          <Redirect
            to={{ pathname: '/login', state: { from: props.location } }}
          />
        )
      }
    />
  )
}
