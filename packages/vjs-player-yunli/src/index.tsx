import React from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'


let options = {
  //sources: [source],
  autoplay: true,
  controls: true,
  width: '600px',
  height: '450px',
  techOrder: ['html5', 'flvjs', 'flash'],
  yunliMode: 'history',
  //yunliMode: 'history',
  //duration: 600,
  //yunliApiRoot: 'http://21.50.31.134:8060',
  yunliApiRoot: '',
  startTime: '2020-05-07T08:22:11',
  endTime: '2020-05-07T09:22:11',
  channelID: '21033307001320000023',
  playRate: '3x',

  //请求超时时间
  timeout: 10000,
  flvjs: {
    enableWorker: false,
  },
  flash: {
    swf: 'lib/video-js.swf',
  }
}

ReactDOM.render(<YunliVjsPlayer {...options} />, document.getElementById('app'))
