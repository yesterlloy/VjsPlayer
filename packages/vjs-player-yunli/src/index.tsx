import React, { useState, useRef } from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'
import moment from 'moment'

class TestCont extends React.Component<any, any> {
  videoPlayer: any

  constructor(props) {
    super(props)

    this.state = {
      channelID: '34020000001310000002', // devCode
      yunliMode: 'live', // 'live'实时视频，'history'历史视频
      beginTime: '2021-04-15T17:36:16', // {string} 历史视频时必传 "YYYY-MM-DDTHH:MM:SS"
      //beginTime: moment('2020-12-20 01:00:00').format('YYYY-MM-DDThh:mm:ss'),
      //endTime: moment('2020-12-20 23:59:59').format('YYYY-MM-DDThh:mm:ss'),
      endTime: '2021-04-15T17:36:46', // {string} 历史视频时必传 "YYYY-MM-DDTHH:MM:SS"
      duration: '', // {number} 历史视频时必传
      //eventMode: 'monitor',
      controls: true,
      playRate: 1,
      autoplay: true,
      // yunliApiRoot: `http://${process.env.SERVER_IP_PORT}`,
      yunliApiRoot: '',
      width: '800px',
      height: '400px',
      fillScreen: true,
      //useCache: true,
      globalControls: true, // 全局控制,会把实例对象挂载到window.yunliPlayers_对象下
      waitingInterval: 3000,
      autoRetry: false,
      loop:true,
      muted: true, // 禁止声音
      fluid: false, // 是否自适应宽度
      keepAlive: true,
      // flash: {
      //   swf: 'libs/video-js.swf'
      // },
      errorTexts: {
        notfound: '加载失败，请点击重试',
        timeout: '连接超时, 请点击重试',
        shutdown: '视频中断, 请点击重试'
      },
      xhr: {
        withCredentials: true,
        headers: {
          Authorization: localStorage.getItem('access_token') || ''
        }
      },
      // 使用http-flv格式
      outputType: 'hls',

      // 监控视频没有音频会报错
      // 设置没有音频，如果有音频可以打开
      fivjs: {
        mediaDataSource: {
          hasAudio: false
        }
      }, 
      beforeRetry: (player) => {
        console.log('player', player)
        player._refetchPlay()
      } 
    }

    this.videoPlayer = React.createRef()
  }

  componentDidMount() {
    /*
    setInterval(() => {
      let { channelID  } = this.state
      if (channelID === '34020000001310000004') {
        channelID = '34020000001310000005'
      } else if (channelID === '34020000001310000005') {
        channelID = '34020000001310000006'
      } else if (channelID === '34020000001310000006') {
        channelID = '34020000001310000004'
      }
      console.log('opp==', channelID)
      this.setState({ channelID })
    }, 10000)
    */


    /*
    setTimeout(() => {
      console.log('jump')
      if (this.videoPlayer.current) {
        this.videoPlayer.current.player.player_.on('timeupdate', function () {
          console.log('keepalive', this.currentTime())
        })
      }
    }, 2000)
    */
  }

  render() {




/*
let options: any = {
  //sources: [source],
  autoplay: true,
  controls: true,
  width: '600px',
  height: '800px',
  techOrder: ['html5', 'flvjs', 'flash'],
  yunliMode: 'live',
  fluid: false,
  //yunliMode: 'history',
  //duration: 600,
  yunliApiRoot: 'http://localhost:3030',
  //yunliApiRoot: '',
  beginTime: '2020-07-15T08:22:11',
  endTime: '2020-07-15T09:22:11',
  channelID: '34020000001310000004',
  outputType: 'hls',
  //playRate: 2,
  globalControls: true,
  xhr: {
    //withCredentials: true,
  },

  //请求超时时间
  timeout: 10000,
  
  flvjs: {
    enableWorker: false,
  },
  flash: {
    swf: 'lib/video-js.swf',
  },
  afterFetchUrl: (data) => {
    console.log('after data', data)
    return data
  }

}
if(source){
  options.sources = [source]
}



options = {
  autoplay: true,
  "yunliMode": "live",
  "beginTime": "",
  "endTime": "",
  "duration": "",
  "controls": true,
  "yunliApiRoot": "",
  "outputType": "hls",
  "width": "618px",
  "height": "400px",
  "waitingInterval": 8000,
  "autoRetry": true,
  "muted": true,
  "fluid": false,
  "keepAlive": true,
  "errorTexts": {
    "notfound": "加载失败，请点击重试",
    "timeout": "连接超时, 请点击重试",
    "shutdown": "视频中断, 请点击重试"
  },
  "xhr": {
    "withCredentials": true,
    "headers": {
      "Authorization": ""
    }
  },
  "channelID": "34020000001310000004",
  jumpVideoTime: (time, player) => {
    console.log('jum', time, player)
  },
  afterFetchUrl: (data) => {
    console.log('after data', data)
    return data
  },
} 
*/







return (<div style={{
  }}>
    <YunliVjsPlayer ref={this.videoPlayer} {...this.state} />
  </div>)
  }
}

ReactDOM.render(
 <TestCont /> 
, document.getElementById('app'))
