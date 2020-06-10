import React from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from '@yl/vjs-player-react'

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

let playerContainer = document.getElementById('videojs-player')

let options = {
  sources: [source],
  autoplay: true,
  controls: true,
  techOrder: ['html5', 'flvjs'],
  width: '600px',
  height: '450px',
  //yunliMode: 'live',
  yunliMode: 'history',
  duration: 600,
  yunliApiRoot: '',
  //yunliApiRoot: 'http://192.168.1.102:8060',
  flvjs: {
    enableWorker: false,
  },
}

class VjsPlayerReact extends React.Component {
  render() {
    return <YunliVjsPlayer {...options} />
  }
}

ReactDOM.render(<YunliVjsPlayer {...options} />, document.getElementById('app'))
