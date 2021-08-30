import React, { useState, useRef } from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'
import moment from 'moment'

class TestCont extends React.Component<any, any> {
  videoPlayer: any

  constructor(props) {
    super(props)

    this.state = {
      showVideo: true
    }

    this.videoPlayer = React.createRef()
  }

  componentDidMount() {
    /*
    setTimeout(() => {

    if(this.videoPlayer.current) {
      console.log('mount video', this.videoPlayer.current)
      const player = this.videoPlayer.current.player
      console.log('mount player', player.player_)
      if(player.player_) {
        console.log('mount has player_')
        player.onError = function(err) {
          console.log('mount video err', err)
        }
        player.onEnd = function(){
          console.log('mount end')
        }
      }
    }
    }, 1000)
    */

    /*
    setTimeout(() => {
      this.setState({
        showVideo: false
      })
    }, 15000)
    */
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



let options = {
      channelID: '34020000001310000004', // devCode

      yunliMode: 'live', // 'live'实时视频，'history'历史视频
      beginTime: '2021-04-15T17:36:16', // {string} 历史视频时必传 "YYYY-MM-DDTHH:MM:SS"
      //beginTime: moment('2020-12-20 01:00:00').format('YYYY-MM-DDThh:mm:ss'),
      //endTime: moment('2020-12-20 23:59:59').format('YYYY-MM-DDThh:mm:ss'),
      endTime: '2021-04-15T17:36:46', // {string} 历史视频时必传 "YYYY-MM-DDTHH:MM:SS"
      duration: '', // {number} 历史视频时必传
      //eventMode: 'monitor',
      controls: true,
      closeVideo: true,
      playRate: 1,
      autoplay: true,
      // yunliApiRoot: `http://${process.env.SERVER_IP_PORT}`,
      yunliApiRoot: '',
      outputType: 'hls',
      width: '800px',
      height: '400px',
      //fillScreen: true,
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
        },
        
        beforeFetch: (opt, type) => {
          console.log('xhr beforeFetch', opt, type)
          return opt
        }, 
        afterFetch: (response, type) => {
          console.log('xhr afterFetch', response, type)
          return response
        }
      },

      fivjs: {
        mediaDataSource: {
          hasAudio: false
        }
      }, 
      apiSettings: {
        realplayKeepAlive: {
          url: '/test/alive/${sessionID}',
          method: 'PUT'
        }
      },
      beforeRetry: (player) => {
        console.log('player', player)
        player._refetchPlay()
      }, 

      onError: (err) => {
        console.log('player err', err)
      }
    }






return (<div style={{
  }}>
    {this.state.showVideo ? (
      <YunliVjsPlayer ref={this.videoPlayer} {...options} />
    ) : null}
  </div>)
  }
}

ReactDOM.render(
 <TestCont /> 
, document.getElementById('app'))
