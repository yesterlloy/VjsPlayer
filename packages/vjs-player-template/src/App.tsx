import React, { Suspense } from 'react'
import ReactDOM from 'react-dom'
import {
  Switch,
  Route,
  HashRouter as Router,
  RouteProps,
} from 'react-router-dom'
import { Provider } from 'mobx-react'
import stores from './stores/index'
import NotFound from './pages/404'
import routes from './routes'
//import PrivateRoute from './components/PrivateRoute'
import Popup from './components/Popup'
import Loading from './components/loading'
import ErrorBoundary from './components/ErrorBoundary'

class App extends React.Component {
  render() {
    localStorage.setItem(
      'userInfo',
      JSON.stringify({ userId: '111', userName: 'admin' })
    )

    if (window.location.port != '3017') {
      sessionStorage.setItem('ContextPath', '/datai')
    } else {
      sessionStorage.setItem('ContextPath', '')
    }

    return (
      <Provider {...stores}>
        <Router
          getUserConfirmation={(message, callback) => {
            ReactDOM.render(
              <Popup message={message} callback={callback} />,
              document.getElementById('promp')
            )
          }}
        >
          <Switch>
            <Suspense fallback={<Loading />}>
              <ErrorBoundary>
                {routes.map((route, index) => {
                  return <Route key={index} {...(route as RouteProps)} />
                  /*
                    let { pub, ...routeProps } = route
                    return pub ? (<Route key={index} {...(routeProps as RouteProps)} />)
                      : (<PrivateRoute key={index} {...routeProps} />)
                      */
                })}
              </ErrorBoundary>
            </Suspense>
            <Route path="*">
              <NotFound />
            </Route>
          </Switch>
        </Router>
      </Provider>
    )
  }
}

export default App
