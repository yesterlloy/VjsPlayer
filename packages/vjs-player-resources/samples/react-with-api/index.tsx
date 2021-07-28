import React from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from '@yl/vjs-player-yunli'

let source = {
  //src: 'http://192.168.1.105:8080/video_his/http-199016-1587718264-7.m3u8',
  src: 'http://192.168.1.102:8080/video/http-353799-1587979887-51.m3u8',
  type: 'application/x-mpegURL',
  sessionId: 'http-199016-1587718264-7',
}

/*
let source = {
  src: 'https://vjs.zencdn.net/v/oceans.mp4',
  type: 'video/mp4'
}

let source = {
  src: 'http://192.168.1.102:8080/video/34020000001320000163.flv',
  //src: 'https://mister-ben.github.io/videojs-flvjs/bbb.flv',
  type: 'video/x-flv'
}
*/

let options = {
  //sources: [source],
  autoplay: true,
  controls: true,
  width: '600px',
  height: '450px',
  techOrder: ['html5', 'flvjs'],
  //yunliMode: 'live',
  yunliMode: 'history',
  //duration: 600,
  //yunliApiRoot: 'http://192.168.1.102:8060',
  yunliApiRoot: '',
  startTime: '2020-05-07T08:22:11',
  endTime: '2020-05-07T09:22:11',
  channelID: '34020000001320000163',
  flvjs: {
    enableWorker: false,
  },
}

ReactDOM.render(<YunliVjsPlayer {...options} />, document.getElementById('app'))
