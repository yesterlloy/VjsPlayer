import YunliVjs from './module/index'

interface ylOptions {
  container: string | HTMLElement

  // 是否使用云粒的源，主要差别：回放为hls流，带倍速和进度条,跟duration属性配合使用
  yunliMode?: boolean | 'live' | 'history'

  // 视频持续时间, 单位秒，只有yunliMode='history'的时候有效
  duration?: number

  yunliApiRoot?: string
}

function setNode(id) {
  let node = document.createElement('video')
  node.id = id
  node.className = 'vjs-yunli video-js vjs-default-skin'
  node.style.width = '600px'
  node.style.height = '450px'
  node.style.position = 'relative'
  document.body.appendChild(node)
}

//setNode('test')

let source: any = {
  //src: 'http://192.168.1.105:8080/video_his/http-199016-1587718264-7.m3u8',
  //src: 'http://ivi.bupt.edu.cn/hls/cctv1hd.m3u8',
  //src: 'http://localhost/videos/kaka.m3u8',
  //src: 'http://localhost/videos/test265.m3u8',
  //type: 'video/x-flv',
  //sessionID: "21030348001320000060",
  src: 'http://218.98.16.78:8080/video/34020000001310080102.m3u8',
  //sessionId: "http-2982781-1592561545-284",
  //src: 'https://vjs.zencdn.net/v/oceans.mp4',
 //channelID: "34020000001310000004",
//sessionID: "34020000001310000004",
//src: "http://192.168.1.105:8080/video/34020000001310000004.m3u8",
//type: "application/x-mpegURL",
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
let height = '450px'
let width = '800px'

let options = {
  width,
  height,
  fluid: false,
  fillScreen: true,
  sources: [source],
  autoplay: true,
  techOrder: ['html5', 'flvjs', 'flash', 'HlsHevc'],
  yunliMode: 'live',
  //duration: 100,
  muted: true,
  loop: false,
  /*
  autoRetry: false,
  waitingInterval: 3000,
  maxRetryTime: 3,
  beginTime: '2020-08-04T09:20:11',
  endTime: '2020-08-04T10:30:11',
  */
  //yunliApiRoot: 'http://localhost:3030',
  yunliApiRoot: '',
  hlsHevc: {
    libPath: 'lib/265lib/'
  },
  flvjs: {
    //flvjs的配置，
    //详情参考: https://github.com/bilibili/flv.js/blob/master/docs/api.md
    enableWorker: false,
    isLive: true,
    mediaDataSource: {
      hasAudio: false
    }
  },
  flash: {
    swf: 'lib/video-js.swf'
  },
  snap: {
    //图片宽度,默认video的宽度
    width: 800,
    //图片高度,默认video的高度
    height: 600,

    //不自动保存
    autoSave: false,

    //成功回调
    onSuccess: base64 => {
      console.log('success index')
      let snapImg: any = document.querySelector('.snap')
      if (!snapImg) {
        snapImg = document.createElement('img')
        snapImg.classList.add('snap')
      }
      snapImg.src = base64
      document.body.appendChild(snapImg)
    },
    //错误回调
    onError: err => {
      console.log('error index', err)
    },
  },
  changePlayRate:(rate, player) => {
    console.log('change index', rate, player)
  },
  jumpVideoTime: (time, player) => {
    console.log('jum', time, player)
  },
  /*
  beforeRetry: function (player) {
    player.src({
      src: 'https://v-ngb.qf.56.com/live/520258_1591238911803.flv',
      type: 'video/x-flv',
    })
  },
  */
}
let player: any = new YunliVjs(playerContainer, options, (p) => {
  console.log('after', p)
})
console.log('player', player)
player.onError = function(error){
  console.log('ooooo error', error)
}
player.onEnd = function(){
  console.log('eeeeeee end')
}
/*
player.beforeRetry = function(player){
  player.src({
    src: 'https://v-ngb.qf.56.com/live/520258_1591238911803.flv',
    type: 'video/x-flv',
  })
}
*/


console.log('player', player, player.isJumping)

//player.changePlayRate(2)

//rtmp://58.200.131.2:1935/livetv/hunantv
// rtmp://21.50.31.134:1935/video/21033307001320000023

/*
const source2 = {
  src: 'rtmp://21.50.31.134:1935/video/21033307001320000023',
  type: 'rtmp/flv',
}
let options2 = {
  sources: [],
  autoplay: true,
  yunliMode: 'live',
  width: '1900px',
  height: '1080px', 
}

let player2: any = new YunliVjs(document.getElementById('test'), options2)
*/

/*
let options3 = {
  sources: [{
    src: 'http://192.168.1.105:8080/video/34020000001310000004.m3u8',
    type: 'application/x-mpegURL',
  }],
  autoplay: true,
  width,
  height, 
}

let player3: any = new YunliVjs(document.getElementById('test1'), options2)

let options4 = {
  sources: [{
    src: 'http://192.168.1.105:8080/video/34020000001310000004.m3u8',
    type: 'application/x-mpegURL',
  }],
  autoplay: true,
  width,
  height, 
}

let player4: any = new YunliVjs(document.getElementById('test4'), options4)
let player5: any = new YunliVjs(document.getElementById('test5'), options4)
let player6: any = new YunliVjs(document.getElementById('test6'), options4)
let player7: any = new YunliVjs(document.getElementById('test7'), options4)
let player8: any = new YunliVjs(document.getElementById('test8'), options4)
let player9: any = new YunliVjs(document.getElementById('test9'), options4)

console.log('p', player)

*/
let btn1 = document.createElement('button')
let rate = 2 
btn1.onclick = e => {
  e && e.preventDefault()
  let video: any = document.getElementsByTagName('video')[0]
  console.group('click')
  console.log('video', video)
  
  let copyVideo: any = document.getElementById('copyvideo')
  console.log('copyvideo', copyVideo)

  let stream = null
  const fps = 0
  if(video.captureStream){
    console.log('cap')
    stream = video.captureStream(fps)
  } else if(video.mozCaptureStream) {
    console.log('mozcap')
    stream = video.mozCaptureStream(fps)
  } else {
    console.log('not support')
    return
  }
  console.log('stream', stream)
  copyVideo.srcObject = stream
  console.groupEnd()
  /*
  player.changePlayRate(rate)
  rate = rate === 2 ? 1 : 2
  const base64 = player.getSnapShot()

  let snapImg: any = document.querySelector('.snap')
  if (!snapImg) {
    snapImg = document.createElement('img')
    snapImg.classList.add('snap')
    document.body.appendChild(snapImg)
  }
  snapImg.src = base64
  */
}
btn1.innerHTML = 'change rate'
document.body.appendChild(btn1)

let btn = document.createElement('button')
btn.onclick = e => {
  if(player.recording){
    player.stopRecording()
  } else {

    player.startRecording()
  }
  /*
  e && e.preventDefault()
  player.jumpVideoTime(30)
  const base64 = player.getSnapShot()

  let snapImg: any = document.querySelector('.snap')
  if (!snapImg) {
    snapImg = document.createElement('img')
    snapImg.classList.add('snap')
    document.body.appendChild(snapImg)
  }
  snapImg.src = base64
  */
}
btn.innerHTML = 'start record'
document.body.appendChild(btn)