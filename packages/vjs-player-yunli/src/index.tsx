import React, { useState, useRef } from 'react'
import ReactDOM from 'react-dom'
import YunliVjsPlayer from './module'

const TestCont = () => {
const [source, setSource] = useState('')
const playerIn = useRef() 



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
  /*
  plugins: {
    record: {
      image: false,
      audio: false,
      video: true,
      maxLength: 5,
      debug: true
    }
  },
  */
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
  console.log('player current', playerIn.current)
  

}, 20000)


return (<div style={{
  }}>
    <YunliVjsPlayer ref={playerIn} {...options} />
  </div>)
}

ReactDOM.render(
 <TestCont /> 
, document.getElementById('app'))
