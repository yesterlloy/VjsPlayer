import * as Dom from '../utils/dom'
import { startWith } from '../utils/sourceType'
import videojs from 'video.js'

const dfApiSettings = {
  getRealplayUrl: {
    url: '/ylv/v1/realplay/${channelID}',
    method: 'POST'
  },
  getHistoryUrl: {
      url: '/ylv/v1/history/${channelID}',
      method: 'POST'
  },
  realplayKeepAlive: {
    url:  '/ylv/v1/realplay/${sessionID}',
    method: 'PUT'
  },
  changePlayRate: {
    url:  '/ylv/v1/history/${sessionID}',
    method: 'PUT'
  },
  jumpPlayTime: {
    url:  '/ylv/v1/history/${sessionID}',
    method: 'PUT'
  },
  stopRealPlay: {
    url:  '/ylv/v1/realplay/${sessionID}',
    method: 'DELETE'
  },
  stopHistory: {
    url:  '/ylv/v1/history/${sessionID}',
    method: 'DELETE'
  }
}

/**
 *  跟云粒视频后台绑定的一些设置，回放使用hls视频流，
 *  拖动、倍速播放由后台接口控制
 *
 * @param YunliVjsPlayer 云粒播放器实例
 *
 */
export function yunliMixin(YunliVjsPlayer: any) {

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
  YunliVjsPlayer.prototype.getApiUrl = function(type: string) {
    let apiSettings = this.options_.apiSettings || {} 
    apiSettings = {
      ...dfApiSettings,
      ...apiSettings,
    }
    const channelID = this.options_.channelID

    let sources = this.options_.sources || this.player_.sources
    if (sources && sources.length > 0 && sources[0].sessionID) {
      let sessionID = sources[0].sessionID

      let apiUrl = apiSettings[type]

      apiUrl.url = apiUrl.url.replace(/\$\{sessionID\}/g, sessionID )
      if(channelID) {
        apiUrl.url = apiUrl.url.replace(/\$\{channelID\}/g, channelID)
      }
      if(startWith(apiUrl.url, '/')) {
        apiUrl.url = this.options_.yunliApiRoot + apiUrl.url
      }
      return apiUrl
    }

  }


  /**
   * 实时视频保活
   */
  YunliVjsPlayer.prototype._keepAlive = function () {
    if (this._keepAliveTimer) {
      window.clearTimeout(this._keepAliveTimer)
    }

    const playUrlType = 'realplayKeepAlive'

    this._keepAliveTimer = setTimeout(() => {
      let sources = this.options_.sources || this.player_.sources
      try {
      if (sources && sources.length > 0 && sources[0].sessionID) {
        let sessionID = sources[0].sessionID
        let api = this.getApiUrl(playUrlType)
        let opt = {
          // method: 'PUT',
          // url: `${this.options_.yunliApiRoot}/ylv/v1/realplay/${sessionID}`,
          withCredentials: true,
          json: true,
          headers: {
            Accept: 'application/json',
          },
          body: {
            sessionID,
          },
          ...api,
        }

        const this_ = this

        // 调用xhr中的beforeFetch钩子
        if(this.options_?.xhr?.beforeFetch) {
          opt = this.options_.xhr.beforeFetch.call(this, opt, playUrlType)
        }

        videojs.xhr(opt, function (error, resp) {
          console.log('keepalive', error, resp)
          // 调用xhr中的afterFetch钩子
          if(this_.options_?.xhr?.afterFetch) {
            resp = this_.options_.xhr.afterFetch.call(this_, resp, playUrlType)
          }
          /*
          if((error || resp.body.code !== 0) && sources[0].channelID){
            this_._retryPlay.call(this_, sources[0].channelID)
          }
          */
          if(error || resp.statusCode !== 200) {
            console.log('keepalive error trigger')
            this_.player_.trigger('keepAliveError')
          } else {

          }
          this_._keepAlive()
        })

      }
      } catch (err) {
        console.error(err)
      }
    }, this._keepAliveInterval)

  }

  /**
   * 从新获取播放地址后播放
   * 主要场景是历史视频完成后，再次播放需要重新请求播放地址和sessionId
   */
  YunliVjsPlayer.prototype._refetchPlay = function(channelID) {
    channelID = channelID || this.options_.channelID
    if(this.isRetryingRequest){
      return
    }
    this.isRetryingRequest = true
    let param: any = {
      channelID, 
      outputType: this.options_.outputType,
    }

    let playRate = this.options_.playRate || 1
    if(playRate) {
      param.speed = playRate
    } 

    let playType = 'realplay'
    if(this.options_.yunliMode === 'history'){
      playType = 'history'
      param.beginTime = this.options_.beginTime
      param.endTime = this.options_.endTime
    }

    let playUrlType = playType === 'realplay' ? 'getRealplayUrl' : 'getHistoryUrl'

    let api = this.getApiUrl(playUrlType)

    let opt = {
      // method: 'POST',
      // url: `${this.options_.yunliApiRoot}/ylv/v1/${playType}/${channelID}`,
      withCredentials: true,
      json: true,
      headers: {
        Accept: 'application/json',
      },
      body: param,
      ...api
    }
    const this_ = this

    // 调用xhr中的beforeFetch钩子
    if(this.options_?.xhr?.beforeFetch) {
      opt = this.options_.xhr.beforeFetch.call(this, opt, playUrlType)
    }

    videojs.xhr(opt, function (error, resp) {
      // 调用xhr中的afterFetch钩子
      if(this_.options_?.xhr?.afterFetch) {
        resp = this_.options_.xhr.afterFetch.call(this_, resp, playUrlType)
      }
      console.log('keepalive retry', error, resp)
      this_.isRetryingRequest = false
      const types = {
        hls: 'application/x-mpegURL',
        mp4: 'video/mp4',
        flv: 'video/x-flv',
        rtmp: 'rtmp/flv',
      }
      let source = {
        src: resp.body.result.outputUrl,
        type: types[this_.options_.outputType] || '',
        sessionID: resp.body.result.sessionID,
        channelID: channelID,
      }
      this_.src(source)
    })

  }

  /**
   * 切换播放倍率,走后台播放接口控制视频播放
   * 只有yunliMode='history’且duration>0的时候有效
   */
  YunliVjsPlayer.prototype._changePlayRate = function() {
    const rate = this.player_.playbackRate() || 1
    // 如果options传入了changePlayRate函数，替换现有函数
    if (this.options_.changePlayRate) {
      this.options_.changePlayRate.call(this, rate, this.player_)
      return
    }
    try {

    let params = {
      ctrlType: 'play',
      param: `${rate}`,
    }

    let playUrlType = 'changePlayRate'
    let api = this.getAPiUrl(playUrlType)

    let opt = {
      // method: 'PUT',
      // url: `${this.options_.yunliApiRoot}/ylv/v1/history/${this.options_
      //   .sources[0].sessionID || ''}`,
      withCredentials: true,
      json: true,
      headers: {
        Accept: 'application/json',
      },
      body: params,
      ...api,
    }

    // 调用xhr中的beforeFetch钩子
    if(this.options_?.xhr?.beforeFetch) {
      opt = this.options_.xhr.beforeFetch.call(this, opt, playUrlType)
    }

    const this_ = this
    videojs.xhr(opt, function(resp) {
      console.log('resp', resp)
      // 调用xhr中的afterFetch钩子
      if(this_.options_?.xhr?.afterFetch) {
        resp = this_.options_.xhr.afterFetch.call(this_, resp, playUrlType)
      }
    })
    } catch (err) {
      console.error(err)
    }
  }

  /**
   * 视频跳转到指定时间
   * 只有yunliMode='history’且duration>0的时候有效
   */
  YunliVjsPlayer.prototype._jumpVideoTime = function(time: number) {
    //this.player_.pause()
    // 如果options传入了jumpVideoTime函数，替换现有函数
    if (this.options_.jumpVideoTime) {
      this.options_.jumpVideoTime.call(this, time, this.player_)
      return
    }
    try {

    let params = {
      ctrlType: 'jump',
      param: `${time || 1}`,
    }

    let playUrlType = 'jumpPlayTime'
    let api = this.getApiUrl(playUrlType)

    let opt = {
      // method: 'PUT',
      // url: `${this.options_.yunliApiRoot}/ylv/v1/history/${this.options_
      //   .sources[0].sessionID || ''}`,
      withCredentials: true,
      headers: {
        Accept: 'application/json',
      },
      body: JSON.stringify(params),
      ...api
    }
    console.log('jum in sdk', params)
    const this_ = this
    //this_.player_.currentTime(time)

    // 调用xhr中的beforeFetch钩子
    if(this.options_?.xhr?.beforeFetch) {
      opt = this.options_.xhr.beforeFetch.call(this, opt, playUrlType)
    }

    videojs.xhr(opt, function(err, resp) {
      console.log('resp', err, resp, this_)
      // 调用xhr中的afterFetch钩子
      if(this_.options_?.xhr?.afterFetch) {
        resp = this_.options_.xhr.afterFetch.call(this_, resp, playUrlType)
      }
      const data = JSON.parse(resp.body)
      if(data.code === 0 || data.code === 200){
        this_.src(this_.options_.sources)
        this_.ylJumpTime = time
        
        this_.player_.one('play', function(){
          //this_.player_.currentTime(time)
          //this_.updateBarAfterJump() 
        })
      }
    })
    } catch(err) {
      console.error(err)
    }

  }

  /**
   * 调用停止视频播放接口
   */
  YunliVjsPlayer.prototype._destroyVideo = function() {
    let sources = this.options_.sources || this.player_.sources
    try {
      if (sources && sources.length > 0 && sources[0].sessionID) {
        let sessionID = sources[0].sessionID
        let mode = this.options_.mode === 'history' ? 'history' : 'realplay'

        let playUrlType = mode === 'history' ? 'stopHistory' : 'stopRealPlay'
        let api = this.getApiUrl(playUrlType)
      
        let opt = {
          // method: 'DELETE',
          // url: `${this.options_.yunliApiRoot}/ylv/v1/${mode}/${sessionID}`,
          withCredentials: true,
          json: true,
          headers: {
            Accept: 'application/json',
          },
          ...api,
        }

        // 调用xhr中的beforeFetch钩子
        if(this.options_?.xhr?.beforeFetch) {
          opt = this.options_.xhr.beforeFetch.call(this, opt, playUrlType)
        }

        const this_ = this
        videojs.xhr(opt, function(resp) {
          // 调用xhr中的afterFetch钩子
          if(this_.options_?.xhr?.afterFetch) {
            resp = this_.options_.xhr.afterFetch.call(this_, resp, playUrlType)
          }
          console.log('resp', resp)
        })
      }
    } catch(err) {
      console.error(err)
    }
  }

  /**
   * 更改进度条的默认事件，包括拖动和点击
   * 只有yunliMode='history’且duration>0的时候有效
   */
  YunliVjsPlayer.prototype.replaceControlBarEvent = function () {
    //视频进度条
    const progressControl = this.player_.controlBar.getChild('progressControl')
    //视频进度条的拖动条
    const seekBar = progressControl.getChild('seekBar')

    //已播放进度条
    const playProgressBar_ = progressControl.seekBar.getChild('playProgressBar')
    console.log('progressControl ', progressControl, this)
    const this_ = this

    //历史视频处理跳播后时间展示问题
    playProgressBar_.update = function (seekBarRect, seekBarPoint) {
      const timeTooltip = this.getChild('timeTooltip');

      if (!timeTooltip) {
        return;
      }

      let time = (this.player_.scrubbing()) ?
        this.player_.getCache().currentTime :
        this.player_.currentTime();
      if (this_.isJumping) {
        time = this_.ylJumpTime || 0
      } else {
        time = time + (this_.ylJumpTime || 0)
      }
      timeTooltip.updateTime(seekBarRect, seekBarPoint, time);
    }

    seekBar.getCurrentTime_ = function () {
      let time = (this.player_.scrubbing()) ?
        this.player_.getCache().currentTime :
        this.player_.currentTime();
      if(this_.isJumping){
        time = this_.ylJumpTime || 0
      } else {
        time = time + (this_.ylJumpTime || 0)
      }
      return time
    }


    seekBar.handleMouseMove = function(event) {
      if (!Dom.isSingleLeftClick(event)) {
        return
      }
      this_.isJumping = true
      console.log('handleMouseMove', event)
      let newTime
      const distance = this.calculateDistance(event)
      const liveTracker = this.player_.liveTracker

      if (!liveTracker || !liveTracker.isLive()) {
        newTime = distance * this.player_.duration()

        // Don't let video end while scrubbing.
        if (newTime === this.player_.duration()) {
          newTime = newTime - 0.1
        }
        this_.ylJumpTime = Math.floor(newTime)
        const duration = this.player_.duration() 
        let percent = ((newTime / duration) * 100).toFixed(2)
        playProgressBar_.el_.style.width = `${percent}%`
      } else {
        if (distance >= 0.99) {
          liveTracker.seekToLiveEdge()
          return
        }
        const seekableStart = liveTracker.seekableStart()
        const seekableEnd = liveTracker.liveCurrentTime()

        newTime = seekableStart + distance * liveTracker.liveWindow()

        // Don't let video end while scrubbing.
        if (newTime >= seekableEnd) {
          newTime = seekableEnd
        }

        // Compensate for precision differences so that currentTime is not less
        // than seekable start
        if (newTime <= seekableStart) {
          newTime = seekableStart + 0.1
        }

        // On android seekableEnd can be Infinity sometimes,
        // this will cause newTime to be Infinity, which is
        // not a valid currentTime.
        console.log('newtime', newTime)
        if (newTime === Infinity) {
          return
        }


      this_.ylJumpTime = Math.floor(newTime)
      const duration = this.player_.duration() 
      let percent = ((newTime / duration) * 100).toFixed(2)
      playProgressBar_.el_.style.width = `${percent}%`
    }
  }
    

    //鼠标点击事件
    seekBar.on('click', function (event) {
      console.log('click', this_.ylJumpTime)
      if (event) {
        event.stopPropagation()
      }
      this_.jumpVideoTime(this_.ylJumpTime)
    })
    


  }
}
