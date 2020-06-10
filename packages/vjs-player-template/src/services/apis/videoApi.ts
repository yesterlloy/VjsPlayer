import { get, post, del } from '../xhr/fetch'

export const getDevices = params => {
  return get(`/ylv/v1/device`, params)
}

export const getChannels = params => {
  return get(`/ylv/v1/channel`, params)
}

export const getRealplay = ({ channelId, ...params }) => {
  return post(`/ylv/v1/realplay/${channelId}`, params)
}

export const getHistory = ({ channelId, ...params }) => {
  return post(`/ylv/v1/history/${channelId}`, params)
}

export const delRealplay = (sessionID: string) => {
  return del(`/ylv/v1/realplay/${sessionID}`, { sessionID })
}

export const delHistory = (sessionID: string) => {
  return del(`/ylv/v1/history/${sessionID}`, { sessionID })
}
