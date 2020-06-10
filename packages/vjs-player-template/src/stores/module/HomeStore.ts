import { observable, action } from 'mobx'
import * as VideoApi from '../../services/apis/videoApi'
import { toJS } from 'mobx'
import { message } from 'antd'

class HomeStore {
  @observable loading = false
  @observable error: string | null = null
  @observable devices: any[] = []
  @observable channels: any[] = []
  @observable currentChannel: string = ''
  @observable streamCode: 'h264' | 'h265' = 'h264'
  @observable streamType: 'realplay' | 'history' = 'realplay'
  @observable startTime: string = ''
  @observable endTime: string = ''
  @observable videoSrc: string = ''
  @observable videoSession: string = ''

  @action getChannels = () => {
    VideoApi.getChannels({}).then(rs => {
      console.log('rs', rs)
      if (rs.code === 0) {
        this.channels = rs.data.results.filter(ch => ch.alive === 1)
      } else {
        message.error(rs.msg || '出错了')
      }
    })
  }

  @action getDevices = () => {
    VideoApi.getDevices({}).then(rs => {
      console.log('rs', rs)
      if (rs.code === 0) {
        this.devices = rs.data.results.map(dv => dv.alive === 1)
      } else {
        message.error(rs.msg || '出错了')
      }
    })
  }

  @action changeValue = (name, value) => {
    console.log('changeValue', name, value)
    this[name] = value
  }

  @action getVideoSrc = () => {
    if (!this.currentChannel) {
      message.error('必须先选择频道')
      return
    }
    let func = VideoApi.getRealplay
    let params: any = {
      channelId: toJS(this.currentChannel),
      outputType: 'hls',
    }
    if (this.streamType === 'history') {
      func = VideoApi.getHistory
      if (!this.startTime || !this.endTime) {
        message.error('请开始时间和结束时间')
        return
      }
      params.beginTime = toJS(this.startTime)
      params.endTime = toJS(this.endTime)
    }
    console.log('params', params)

    func(params).then(rs => {
      console.log('rs', rs)
      if (rs.code === 0) {
        this.videoSrc = rs.result.outputUrl
        this.videoSession = rs.result.sessionID
      } else {
        message.error(rs.msg || '出错了')
      }
    })
  }

  @action stopStream = () => {
    let func = VideoApi.delRealplay
    if (this.streamType === 'history') {
      func = VideoApi.delHistory
    }
    func(toJS(this.videoSession)).then(
      rs => {
        console.log('del', rs)
        if (rs.code === 0) {
          this.videoSrc = ''
          this.videoSession = ''
        } else {
          message.error(rs.msg)
        }
      },
      err => {
        console.log('del err', err)
        message.error(err.msg)
      }
    )
  }
}

export default new HomeStore()
