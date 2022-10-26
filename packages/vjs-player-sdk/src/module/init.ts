import lang from './zh-CN.json'
import videojs from 'video.js'

export function initMixin(YunliVjsPlayer) {
  YunliVjsPlayer.prototype._init = function(
    el: any,
    options?: any,
    readyCallback?: any
  ) {
    //videojs对象
    if (!videojs) {
      throw new Error('本组件依赖videojs库，请先引入。')
      return
    }

    if(options.yunliMode === 'history' 
      && !options.duration 
      && options.beginTime 
      && options.endTime 
    ){
      let beginTime = (new Date(options.beginTime)).getTime()
      let endTime = (new Date(options.endTime)).getTime()
      console.log('beginTime', beginTime, endTime)

      if(isNaN(beginTime) || isNaN(endTime)){
        throw new Error('beginTime或者endTime格式错误')
      } else {
        options.duration = Math.floor((endTime - beginTime) / 1000)
        if(isNaN(options.duration) || options.duration < 0){
          throw new Error('beginTime或者endTime格式错误')
          return
        }
      }
    }

    this.options_ = options || {}

    this.el_ = el
    this.readyCallback_ = readyCallback

    //重试次数
    this.retryTime = 0
    //最多重试次数
    this.maxRetryTime = options.maxRetryTime || 3
    //是否自动重试
    this.autoRetry = options.autoRety !== undefined ? options.autoRetry : true
    //加载中重试前等待时间
    this.waitingInterval = options.waitingInterval || 5000
    this.waitingTimer = null

    this._keepAliveTimer = null
    this._keepAliveInterval = options.keepAliveInterval || 15000
    //心跳保活默认开启
    this.keepAlive = options.keepAlive || true

    //是否播放状态
    this.isPlaying = false

    //处理源的格式
    if(this.options_.sources){
      this.options_.sources = this._parseSource(this.options_.sources)
    }

    this.setEnv()
    this.setOptions(options)

    //实例化videojs播放器
    this.initPlayer(readyCallback)
    return this.player_
  }

  YunliVjsPlayer.prototype.setEnv = function() {
    // 添加语言
    this.addLang()

    this._addSnapButton()
    //添加录制功能
    if(this.options_.record){
      this._addRecordButton()
    }

    const onLineHandler = e => {
      console.log(e, "you're online")
      if (this.player_) {
        this.player_.error(null)
        this.src(this.options_.sources)
        this.player_.play()
      }
    }
    const offLineHandler = e => {
      console.log(e, "you're offline")
      if (this.player_) {
        this.errorHandler('offline')
      }
    }

    window.addEventListener('online', onLineHandler)
    window.addEventListener('offline', offLineHandler)

    if (!navigator.onLine) {
      offLineHandler(null)
    }
  }

  YunliVjsPlayer.prototype.addLang = function() {
    // 添加语言
    videojs.addLanguage('zh-CN', lang)
  }

  YunliVjsPlayer.prototype.setOptions = function(opt: any = {}) {
    let controlBarList = [
      'playToggle',
      'currentTimeDisplay',
      'timeDivider',
      'durationDisplay',
      'progressControl',
      'liveDisplay',
      'seekToLive',
      'customControlSpacer',
      'recordButton',
      'snapButton',
      'playbackRateMenuButton',
      'chaptersButton',
      'descriptionsButton',
      'volumePanel',
      'subsCapsButton',
      'audioTrackButton',
      'fullscreenToggle',
    ]

    // 是否支持画中画模式
    if ('exitPictureInPicture' in document) {
      controlBarList.splice(
        controlBarList.length - 1,
        0,
        'pictureInPictureToggle'
      )
    }

    let options: any = {
      language: 'zh-CN',
      controls: true,
      autoplay: false,
      techOrder: ['html5', 'flvjs', 'flash'],
      record: false,
      snap: {
        autoSave: true,
      },
      controlBar: {
        children: controlBarList,
        volumePanel: {
          inline: false,
          vertical: true,
        },
      },
      flash: {
        swf: './lib/video-js.swf',
      },
    }

    //直播
    if (opt.yunliMode === 'live') {
      controlBarList.splice(4, 1)
      options.controlBar.timeDivider = false
      options.controlBar.durationDisplay = false
    } else {
      options.playbackRates = ['0.25', '0.5', '1', '2', '4', '8', '16']
    }

    options = videojs.mergeOptions(options, opt)
    this.options_ = options

    return options
  }

  YunliVjsPlayer.prototype.initPlayer = function() {
    let this_ = this
    this.player_ = videojs(this.el_, this.options_, (p) => {
      this_.replaceEvents()
      this_.replaceSpinner()
        console.log('ccccccfill', this_.options_, this_.player_)
        let options_ = this_.options_
        let player_ = this_.player_
      if(options_.fillScreen && player_ && player_.el_) {
        console.log('ccccccfill')
        player_.el_.querySelector('video').style.objectFit = 'fill'
      }
      // 添加宽高
      if(options_.height) {
        player_.el_.style.height = options_.height
      }
      if(options_.width) {
        player_.el_.style.width = options_.width
      }

      if (this_.options_.yunliMode === 'history' && this_.options_.duration) {
        this_.replaceControlBarEvent()
      }

      // player reader callback
      if (this_.readyCallback_ && typeof this_.readyCallback_ === 'function') {
        this_.readyCallback_(p)
      }
      if(
        (
          this_.options_.yunliMode === 'live' || 
          this_.options_.yunliMode === 'history'
        ) &&
        this_.keepAlive 
        ){
        this_._keepAlive()
      }
    })
    this.player_.on('error', err => {

      const error = this_.player_.error()
      console.log('on error', error)

      setTimeout(() => {
        this_.player_?.el_?.classList?.remove('vjs-loading-data')
      }, 100)
      if (
        error &&
        ['timeout', 'offline', 'notfound', 'shutdown', 'neterror'].indexOf(error.message) >
          -1
      ) {
        //if(this_.onError && typeof this_.onError === 'function'){
          this_.onError.call(this_, error)
        //}
        return
      }
      if (!navigator.onLine) {
        this_.errorHandler('offline')
        return
      }
      if (error && error.code === 4) {
        this_.errorHandler('notfound')
      } else if (error && error.code) {
        this_.errorHandler('shutdown')
      }
    })
    return this.player_
  }
}
