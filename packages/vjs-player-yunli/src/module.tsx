import React, { CSSProperties } from 'react'
import YunliVjsPlayer from 'yl-vjs-player-sdk'
import videojs from 'video.js'
import { getSourceType } from './utils'
import 'yl-vjs-player-sdk/dist/yunli-vjs-skin.css'

const dfApiSettings = {
  getRealplayUrl: {
    url: '/ylv/v1/realplay/${channelID}',
    method: 'POST'
  },
  getHistoryUrl: {
      url: '/ylv/v1/history/${channelID}',
      method: 'POST'
  },
}
interface yunliVjsState {
  playUrl: string
  sessionID: string
  streamType: boolean | 'live' | 'history'
  channelID: string
  beginTime: string
  endTime: string
  error: string
  source: any
  isPlaying: boolean
  isSetVideoError: boolean
}

interface yunliVjsWithApiProps {

}

export default class YunliVjsPlayerWithApi extends React.Component<
  any,
  yunliVjsState
  > {
  player: any
  videoNode: any

  container: any

  playerId: number 
  retryTimer: any
  stopErrorTimer: any
  flashTimer: any

  constructor(props) {
    super(props)

    this.state = {
      playUrl: '',
      sessionID: '',
      channelID: this.props.channelID || '',
      streamType: this.props.yunliMode,
      beginTime: this.props.beginTime || '',
      endTime: this.props.endTime || '',
      error: '',
      source: null,
      isPlaying: false,

      //重新render
      isSetVideoError: false,
    }

    this.player = {}
    this.keepRetry = this.keepRetry.bind(this)
    this.clickRetryPlay = this.clickRetryPlay.bind(this)
    this.retryTimer = null
    this.stopErrorTimer = null
    this.flashTimer = null
  }

  componentDidMount() {
    // instantiate Video.js

    if(this.props.channelID || this.props.sources){
      this.handleMount()
    }

    //30秒不能正常播放，提示视频错误
    this.stopAndShowError()
  }

  // destroy player on unmount
  componentWillUnmount() {
    window.clearTimeout(this.retryTimer)
    window.clearTimeout(this.stopErrorTimer)
    window.clearTimeout(this.flashTimer)
    const { streamType, sessionID } = this.state
      console.log('unmount 11', this.player)
    
    if (this.player) {
      this.player.dispose && this.player.dispose()
    }
    /* 切换为心跳保活，不用手动关闭
    if (!this.props.useCache) {
      this.stopSource({ streamType, sessionID })
    }
    */
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log('did update', prevProps, this.props)

    if (
      prevProps.channelID !== this.props.channelID ||
      prevProps.yunliMode !== this.props.yunliMode ||
      prevProps.streamType !== this.props.streamType ||
      prevProps.beginTime !== this.props.beginTime ||
      prevProps.endTime !== this.props.endTime
    ) {
      if (this.props.channelID) {
        this.handleUpdate({
          sessionID: this.state.sessionID,
          streamType: prevProps.streamType,
          preChannelID: prevProps.channelID,
        })
      } 
    }

    if(!this.props.yunliMode && prevProps.sources !== this.props.sources){
      if(this.player.player_){
        this.player.src(this.props.sources)
      } else {
        this.handleMount()
      }
    }


  }

  currentTime () {
    let currentTime = 0
    if(this.player && this.player.player_ && !this.player.player_.paused() && this.state.isPlaying ) {
      currentTime = this.player.currentTime()
    }
    return currentTime
  }

  jumpVideoTime(time) {
    if(this.player && this.player.player_) {
      this.player.jumpVideoTime(time)
    } 
  }


  stopAndShowError() {
    if(this.stopErrorTimer){
      clearTimeout(this.stopErrorTimer)
    }
    
    this.stopErrorTimer = setTimeout(() => {
      if(!this.player.player_){
        return
      }
      if(this.player.player_ && this.player.player_.techName_ === 'Flash') {
        return
      }
      if(!this.player.player_.paused() && this.state.isPlaying) {
        return
      } else {
        this.player.player_ && this.player.player_.error({
          code: 4,
          message: 'not found'
        })
      }
    }, 30000);
  }

  keepRetry(source?:any, intervalSecond: number = 8000, useReset: boolean = false) {
    return;
    source = source || this.state.source
    console.group('keepRetry')
    console.log('keepretry start')
    if(this.retryTimer){
      window.clearTimeout(this.retryTimer)
    }
    this.retryTimer = setTimeout(() => {
      if(!this.player.player_){
        return
      }
      console.log('playing', this.player.player_.paused(), this.state.isPlaying, source)
      if (this.props.yunliMode === 'history') {
         
          //判断播放状态
          if (this.player.player_.paused() || !this.state.isPlaying) {
            this.player.src && this.player.src([source])
          }
        setTimeout(() => {
          //判断播放状态
          if (this.player.player_.paused() || !this.state.isPlaying) {
            this.player.src && this.player.src([source])
          }
        }, 8000)
        return
      }
      if(!this.player.player_.paused() && this.state.isPlaying) {
        return;
      }

      if(useReset){
        this.player.reset()
      } 
      
      console.log('after playing', JSON.stringify(source))
      if (this.player.player_ && this.player.player_.techName_ === 'Flash') {
        this.player.reset()
        console.log('after playing', JSON.stringify(source))
      }
      if(this.player.player_ && this.player.player_.techName_ === 'Flvjs') {
        //this.player.dispose()
        //this.replaceNode()
        console.log('after playing', JSON.stringify(source))
      }
      this.player.src && this.player.src([source])
      console.log('after playing 1', this.player.player_.paused())
      
    }, intervalSecond)
    console.groupEnd()
  }

  replaceNode(){
    if(!this.player.player_){
      return
    }
    this.player && this.player.dispose()
    if(this.container){
      let videoEl = document.createElement('video')
      videoEl.className = 'vjs-yunli video-js vjs-default-skin'
      this.container.appendChild(videoEl)
      let opts = {...this.props}
      opts.sources = [this.state.source]
      setTimeout(() => {
        this.player = new YunliVjsPlayer(videoEl, opts, function(){
            console.log('flv video rerender', this)
            this.play()
        })
      }, 200)
    }
  }

  clickRetryPlay(){
    this.handleUpdate({}, true)
    this.keepRetry()
  }

  flashRetry() {
    if (this.flashTimer){
      clearTimeout(this.flashTimer)
    }
    this.flashTimer = setTimeout(() => {
      if(!this.player.player_){
        return
      }
      if (!this.player.player_.paused() && this.state.isPlaying) {
        return
      }
      this.clickRetryPlay()
    }, 20000);
  }

  showModal(showTime: number = 5000){
    let el = document.querySelector('#yl_monitor_modal')
    if(el){
      return
    } else {
      el = document.createElement('div') 
      el.id = 'yl_monitor_modal'
      el.setAttribute('style', 'position:fixed;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,.5);z-index:999;')

      let container = document.createElement('div')
      container.className = 'ant-spin ant-spin-lg ant-spin-spinning'

      let spinner = document.createElement('div')
      spinner.className = 'ant-spin ant-spin-lg ant-spin-spinning'
      spinner.setAttribute('style', 'display: block;position: absolute;width: 50px;height: 50px;left:50%;top:50%;transform:transilate(-50%,-50%)')

      let span = document.createElement('span')
      span.className = 'ant-spin-dot ant-spin-dot-spin'

      for (let i = 0; i < 4; i++) {
        let it = document.createElement('i')
        it.classList.add('ant-spin-dot-item')
        span.appendChild(it)
      }
      spinner.appendChild(span)
      el.appendChild(spinner)
      document.body.appendChild(el)
      setTimeout(() => {
        document.body.removeChild(el)
      }, showTime)
    }
  }


  /**
   * 处理播放器初始化
   */
  async handleMount() {
    console.log('handle mount', this.props)
    let data = {}
    let sources: any = null 

    if(!this.props.yunliMode && this.props.sources) {
      sources = this.props.sources
    } else {

      try {
        data = await this.fetchSource()
        if (this.props.yunliMode === 'history') {
          const a = await new Promise((resolve) => {
            setTimeout(() => {
              resolve('ok')
            }, 8000)
          })
        }
      } catch (err) {
        if(this.props.onError) {
          this.props.onError(err)
        }
        /*
        this.setState({
          error: err.toString().indexOf('timeout') > -1 ? '请求超时' : '网络错误',
        })
        return
        */
        //this.player && this.player.errorHandler('neterror')
      }
      if(data){
        let s = this.getSouceByData(data)
        if(s) {
          sources = [s]
        }
      }
    }
    if (sources && sources.length > 0) {
      let opts = { ...this.props }
      opts.sources = sources
      
      this.newPlayer(opts)

      
    }
  }

  /**
   * 处理返回结果
   * @param data 
   */
  getSouceByData(data) {
    if (data.code === 0 || data.code === 200) {
      data.result = data.result || data.data;
      if (!data.result.outputUrl) {
        this.player.errorHandler && this.player.errorHandler('notfound')
        return null
      }

      let outputUrl = data.result.outputUrl
      if(this.props.toFlv){
        outputUrl = outputUrl.replace(/m3u8$/, 'flv')

      }
      let source = {
        src: outputUrl,
        type: getSourceType(outputUrl),
        sessionID: data.result.sessionID,
        channelID: this.props.channelID,
      }

      const { channelID } = this.props
      if(this.props.useCache){
        sessionStorage.setItem(channelID, JSON.stringify(source))
      }
      this.setState({
        error: '',
        channelID,
        source,
        playUrl: outputUrl,
        sessionID: data.result.sessionID,
      })
      return source
    } else {
      if(this.props.onError) {
        this.props.onError(data)
      }

      this.setState({
        error: data.msg,
      })
    }
  }

  /**
   * 处理频道更新
   */
  async handleUpdate({ sessionID, streamType, preChannelID }: any, isSecond: any = false) {
    this.stopAndShowError()
    const { channelID, playRate } = this.props
    let source: any = null 
    //sessionStorage中没有则删除之前的频道
    /*
    if (!this.props.useCache || (this.props.useCache && !sessionStorage.getItem(preChannelID))) {
      const rs = await this.stopSource({ sessionID, streamType })
    }
    */
    if(this.props.useCache && !isSecond) {
      source = sessionStorage.getItem(channelID) 
    }

    if (isSecond && this.props.yunliMode === 'history') {
      
      this.player.src && this.player.src([this.state.source])
      this.keepRetry(source, 8000)
      return
    }

    let data = {}
    console.log('handleupdate before', JSON.stringify(source))
    if(source){
      source = JSON.parse(source)
      this.setState({ source })
    } else {
      try {
        data = await this.fetchSource()
        
      } catch (err) {
        /*
        this.setState({
          error: err.toString().indexOf('timeout') > -1 ? '请求超时' : '网络错误',
        })
        return
        */
       if(this.props.onError) {
         this.props.onError(err)
       }

       this.player.errorHandler && this.player.errorHandler('neterror')
      }
      if(data){
        source = this.getSouceByData(data)
      }
    }
    //console.log('handleUpdate yunl ', this.player.player_.id_, source)
    if (this.player && this.player.player_) {
      /*
      if(this.player.player_.techName_ === 'Flash'){
        this.player.reset()
      }
      */
      if (this.props.eventMode === 'monitor') {
        if(isSecond){
          if (this.player.player_ && this.player.player_.techName_ === 'Flash') {
            this.player.replaceNode()
          }
          this.player.src && this.player.src([source])
          this.keepRetry(source, 8000)
          return
        }
        if(this.props.globalModal){
          this.showModal(5000)
        }
        setTimeout(() => {
          console.log('playing aa', this.player)
          if (this.player.player_ && this.player.player_.techName_ === 'Flash') {
            this.replaceNode()
            console.log('after playing', JSON.stringify(source))
          } else {
            //this.player.reset && this.player.reset()
          }
          this.player.src && this.player.src([source])
          this.keepRetry(source, 8000)
        }, 5000)
      } else {
        if (this.player.player_ && this.player.player_.techName_ === 'Flash') {
            this.replaceNode()
            console.log('after playing', JSON.stringify(source))
        } else if(this.player.player_ && this.player.player_.techName_ === 'Flvjs'){
          this.player.reset && this.player.reset()
        }
        this.player.src && this.player.src([source])
      }
    } else {
        let opts = { ...this.props }
        opts.sources = [source]
        this.newPlayer(opts) 
    }

    //改变播放器倍率
    if (this.player && playRate && !isNaN(parseFloat(playRate))) {
      console.log('will change playrate')
      this.player.changePlayRate(parseFloat(playRate))
    }

  }

  /**
   * @description: 支持接口地址可配置，根据类型获取接口地址
   * url中的参数仅支持${sessionID}和${channelID}两个，
   * 分别对应options中的channelID和source中的sessionID（接口中获取）
   * 
   * 
   * @param {string} type
   * realplayKeepAlive:
   * changePlayRate:
   * jumpPlayTime:
   * stopVideoPlay:
   * 
   * @return {string} apiUrl
   */
  getApiUrl (type: string) {
    let apiSettings = this.props.apiSettings || {} 
    apiSettings = {
      ...dfApiSettings,
      ...apiSettings
    }
    const channelID = this.props.channelID

      let apiUrl = apiSettings[type]

      if(channelID) {
        apiUrl.url = apiUrl.url.replace(/\$\{channelID\}/g, channelID)
      }
      if(apiUrl.url.startsWith('/')) {
        apiUrl.url = this.props.yunliApiRoot + apiUrl.url
      }
      return apiUrl
  }

  /**
   * 获取播放地址
   */
  fetchSource() {
    const {
      yunliApiRoot = '',
      beginTime,
      endTime,
      timeout = 8000,
      channelID,
      yunliMode,
      outputType = 'rtmp', // 'hls' | 'rtmp'  
      playRate,
      xhr,
      afterFetchUrl,
    } = this.props
    this.setState({ error: null })
    //const { channelID, streamType } = this.state
    if(!channelID){
      console.warn('channelID不能为空')
      //this.setState({ error: 'channelID不能为空' })
      return
    }
    const streamType = yunliMode || 'live'

    let params: any = {
      channelID,
      outputType,
    }

    let type = 'realplay'
    if (streamType === 'history') {
      type = 'history'
      params = Object.assign(params, {
        beginTime,
        endTime,
      })
      if(playRate && !isNaN(parseFloat(playRate))){
        params.speed = parseFloat(playRate)
      }
    }
    const apiPlayType = type === 'realplay' ? 'getRealplayUrl' : 'getHistoryUrl'
    let api = this.getApiUrl(apiPlayType)

    let opt: any = {
      // method: 'POST',
      // url: `${yunliApiRoot}/ylv/v1/${type}/${channelID}`,
      json: true,
      headers: {
        'Content-Type': 'application/json',
      },
      data: params,
      timeout,
      ...api,
    }
    if(xhr && xhr.withCredentials){
      opt.withCredentials = true
    }
    if(xhr && xhr.headers){
      opt.headers = Object.assign(opt.headers, xhr.headers)
    }
    if(xhr && xhr.beforeFetch) {
      opt = xhr.beforeFetch(opt, apiPlayType)
    }

    const _this = this
    return new Promise((resolve, reject) => {
      videojs.xhr(opt, function (err, resp) {
        console.log('resp', resp)
        if(xhr.afterFetch) {
          resp = xhr.afterFetch(resp, apiPlayType)
        }
        if (err) {
          reject(err)
        } else {
          let dt = resp.body
          if(afterFetchUrl && typeof afterFetchUrl === 'function'){
            dt = afterFetchUrl(dt) 
          }
          resolve(dt)
        }

      })
    })
  }


  newPlayer(opts:any){
    console.log('new player')
    const this_ = this
    this.player = new YunliVjsPlayer(this.videoNode, opts, function (p) {
      console.log('init player', p)
        //改变播放器倍率
        let playRate = this_.props.playRate
        if (this_.player && playRate && !isNaN(parseFloat(playRate))) {

          console.log('will change playrate')
          this_.player.changePlayRate(parseFloat(playRate))
        }

        this_.keepRetry(null, 2000)
        if(opts.autoplay){
          console.log('autoplay play', this)
          this_.player.play()
        }

        this_.player.player_.on('waiting', function () {
          if (this.player.player_ && this.player.player_.techName_ === 'Flash') {
            this.flashRetry()
            return
          }
          this_.setState({ isPlaying: false })
        })

        this_.player.player_.on('playing', function () {
          this_.setState({ isPlaying: true })
        })

        //拦截到错误，添加click事件
        this_.player.player_.on('error', function () {
          this_.setState({ 
            isSetVideoError: !this.state.isSetVideoError,
          })
        })

       this_.player.player_.on('keepAliveError', function() {
         console.log('keepalive error')
         //this_.handleUpdate({}, false)
       }) 
       this_.player.player_.on('play', function() {
         console.log('keepalive play')
       })
       

      })
    if (this_.props.onError && this.player.player_) {
      this_.player.player_.on('error', function(err) {
        this_.props.onError(err, this_.player)
      })
    }
  }


  // wrap the player in a div with a `data-vjs-player` attribute
  // so videojs won't create additional wrapper in the DOM
  // see https://github.com/videojs/video.js/pull/3856
  render() {
    console.log('render api', this)
    let { height = '100%', width = '100%' } = this.props
    const { error } = this.state

    const contStyle = {
      height,
      width,
      backgroundColor: '#000',
      position: 'relative',
    }

    const errStyle: CSSProperties = {
      color: '#fff',
      textAlign: 'center',
      position: 'absolute',
      top: '50%',
      left: '50%',
      zIndex: -1,
      transform: 'translate(-50%, -50%)',
    }

    let maskProps: any = {
      onDoubleClick: () => this.props.doubleClickHandler && this.props.doubleClickHandler(),
    }
    if(this.player.player_ && this.player.player_.error()){
      maskProps.onClick = () => {
        this.clickRetryPlay()
      }
    }

    return (
      <div ref={el => (this.container = el)} style={contStyle}>
        <video
          ref={node => (this.videoNode = node)}
          className="vjs-yunli video-js vjs-default-skin"
          data-session={this.state.sessionID}
          data-id={this.state.channelID}
        ></video>

        <div className="video-mask" {...maskProps} ></div>
        {error ? <div style={errStyle}>{error}</div> : null}
      </div>
    )
  }
}
