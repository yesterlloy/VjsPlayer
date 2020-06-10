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

let source = {
  //src: 'http://192.168.1.105:8080/video_his/http-199016-1587718264-7.m3u8',
  //src: 'http://192.168.1.105:8080/video/34020000001310000003.m3u8',
  src: 'http://localhost:8080/index.m3u8',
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
let height = '250px'
let width = '300px'

let options = {
  width ,
  height,
  sources: [source],
  autoplay: true,
  techOrder: ['html5', 'flvjs'],
  yunliMode: 'history',
  duration: 600,
  yunliApiRoot: 'http://192.168.1.102:8060',
  flvjs: {
    //flvjs的配置，
    //详情参考: https://github.com/bilibili/flv.js/blob/master/docs/api.md
    enableWorker: false,
  },
  snap: {
    //图片宽度,默认video的宽度
    width: 300,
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
}
let player: any = new YunliVjs(playerContainer, options)

let options2 = {
  sources: [{
    src: 'http://192.168.1.105:8080/video/34020000001310000001.m3u8',
    type: 'application/x-mpegURL',
  }],
  autoplay: true,
  width,
  height, 
}

let player2: any = new YunliVjs(document.getElementById('test'), options2)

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

let btn = document.createElement('button')
btn.onclick = e => {
  e && e.preventDefault()
  const base64 = player.getSnapShot()

  let snapImg: any = document.querySelector('.snap')
  if (!snapImg) {
    snapImg = document.createElement('img')
    snapImg.classList.add('snap')
    document.body.appendChild(snapImg)
  }
  snapImg.src = base64
}
btn.innerHTML = 'click me'
document.body.appendChild(btn)