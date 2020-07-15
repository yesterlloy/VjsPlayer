import React, { useState } from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'

const TestCont = () => {
const [source, setSource] = useState('')
 

let options: any = {
  //sources: [source],
  autoplay: true,
  controls: true,
  width: '100%',
  height: '100%',
  techOrder: ['html5', 'flvjs', 'flash'],
  //yunliMode: 'live',
  fluid: true,
  //yunliMode: 'live',
  //duration: 600,
  yunliApiRoot: 'http://localhost:3030',
  //yunliApiRoot: '',
  beginTime: '2020-07-05T08:22:11',
  endTime: '2020-07-05T09:22:11',
  channelID: '34020000001310000004',
  outputType: 'hls',
  //playRate: 0.5,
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
  }
}
if(source){
  options.sources = [source]
}

setTimeout(() => {
  options.sources = [source]
  //setSource('http://localhost/031.mp3')
    /*
  const players = (window as any).yunliPlayers_
  const player: any = Object.values(players)[0]
  console.warn('ylplayer', player)
  if(player){
    player.player_.on('timeupdate', function(){
      const curtime = player.player_.currentTime()
      console.warn('ccccc', curtime)
    })

    setTimeout(() => {
      console.warn('jum 50')
      player.ylJumpTime = 50
      player.jumpVideoTime(50)
    }, 5000)
  }
  */


}, 1000)

const oopt = {
  "yunliMode": false,
  "beginTime": "",
  "endTime": "",
  "duration": "",
  "eventMode": "monitor",
  "controls": false,
  "autoplay": true,
  "yunliApiRoot": "",
  "outputType": "hls",
  "width": "100%",
  "height": "300px",
  "useCache": true,
  "waitingInterval": 3000,
  "autoRetry": true,
  "muted": true,
  "fluid": false,
  "errorTexts": {
    "timeout": "连接超时",
    "offline": "无网络",
    "shutdown": "视频中断",
    "notfound": "原文件失效，请重新同步"
  },
  "xhr": {
    "withCredentials": true,
    "headers": {
      "Authorization": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2NvdW50SWQiOiIzZjRlMmI4NzE5MmNkY2MyM2U5OGMzMTdhZTEwMGQ3NSIsInJhbmRvbSI6MTAyLCJncm91cElkIjoiMmFmZDE0NWM4MDY0MzFkMmQzMjkwMWZiMDIwYTNhMzgiLCJhcHBJZCI6InByaXNvbiIsInVzZXJJZCI6IjNmNGUyYjg3MTkyY2RjYzIzZTk4YzMxN2FlMTAwZDc1IiwidXVJZCI6IjJiNTRhNzEwZTVlMDQ3YTdiOTQyOGQ2ZmI2YWY4Mjg4IiwiaWF0IjoxNTk0NjkzNDg1LCJ1c2VybmFtZSI6InN1cGVyYWRtaW4ifQ.onyLAJgkjGNt-ZygbrGl6pniq8kh5FWf478wIItJ1B8"
    }
  },
  "id": "video-media",
  "sources": [
    {
      "src": "http://minio.shanxi-dev.com/default/yunli/security/1594712399719_401935862_3977179025_20191024213227.mp4",
      "type": "video/mp4"
    }
  ]
}

return (<div style={{
    width: '600px',
    height: '450px'
  }}>
    <YunliVjsPlayer {...oopt} />
  </div>)
}

ReactDOM.render(
 <TestCont /> 
, document.getElementById('app'))
