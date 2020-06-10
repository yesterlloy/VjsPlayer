import { match } from 'react-router'
import { IUserInfo } from '../stores/module/UserStore'
import { History } from 'history'

export interface IPageProps {
  history: History
  location: Location
  match: match
  staticContext: string
  userInfo: IUserInfo
}
