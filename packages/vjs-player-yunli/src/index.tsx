import React from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'


let options = {
  //sources: [source],
  autoplay: true,
  controls: true,
  width: '100%',
  height: '100%',
  techOrder: ['html5', 'flvjs', 'flash'],
  //yunliMode: 'live',
  fluid: true,
  yunliMode: 'history',
  //duration: 600,
  yunliApiRoot: 'http://localhost:3030',
  //yunliApiRoot: '',
  beginTime: '2020-07-01T08:22:11',
  endTime: '2020-07-01T09:22:11',
  channelID: '34020000001310000004',
  outputType: 'hls',
  playRate: 0.5,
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

ReactDOM.render(
  <div style={{
    width: '600px',
    height: '450px'
  }}>
    <YunliVjsPlayer {...options} />
  </div>
, document.getElementById('app'))
