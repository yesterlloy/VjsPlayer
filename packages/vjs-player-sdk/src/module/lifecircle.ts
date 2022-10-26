import pkg from '../../package.json'
import { getSourceType } from '../utils/sourceType'
import videojs from 'video.js'

export function lifecircleMixin(YunliVjsPlayer) {

  /**
   * 销毁videojs实例
   */
  YunliVjsPlayer.prototype.dispose = function() {
    console.log('dispose', this.waitingTimer, this._keepAliveTimer)
    if(this.waitingTimer) {
      window.clearTimeout(this.waitingTimer)
    }
    if(this._keepAliveTimer){
      window.clearTimeout(this._keepAliveTimer)
    }
    console.log('dispose after', this.options_)
    if(this.options_.closeVideo) {
      this._destroyVideo && this._destroyVideo()
    }
    if (this.player_) {
      this.player_.dispose()
    }

  }

  /**
   * 重置videojs实例
   */
  YunliVjsPlayer.prototype.reset = function () {
    if (this.player_) {
      this.player_.reset()
    }
  }

  /**
   * 开始播放
   */
  YunliVjsPlayer.prototype.play = function() {
    if (this.player_) {
      this.player_.play()
    }
  }

  /**
   * 播放器暂停
   */
  YunliVjsPlayer.prototype.pause = function() {
    if (this.player_) {
      this.player_.pause()
    }
  }

  /**
   * 重新播放sources  
   */ 
  YunliVjsPlayer.prototype.src = function(sources) {
    
    sources = this._parseSource(sources)
    console.log('handleupdate src', JSON.stringify(sources))

    this.options_.sources = sources
    if (this.player_) {
      this.player_.src(sources)
      setTimeout(() => {
        if (this.options_.playRate && parseFloat(this.options_.playRate) !== 1) {
          this.changePlayRate(this.options_.playRate)
        }
        }, 200)
    }
  }

  /**
   * 处理源的类型，
   * 统一转为[{ src: '', type: '' }]格式
   * 默认没有type时，直播流用m3u8,录播视频用mp4
   */
  YunliVjsPlayer.prototype._parseSource = function (sources) {
    let isLive = this.options_.yunliMode === 'live'
      
    //字符时默认为src，转成对象数组
    if (typeof sources === 'string') {
      sources = {
        src: sources,
        type: getSourceType(sources, isLive)
      }
    }


    //不是数组转为数组
    if (!Array.isArray(sources)) {
      sources = [sources]
    }

    //数组中的项为字符串时，转为对象
    //缺少type，补充type
    sources.forEach((source, i) => {
      if (typeof source === 'string') {
        sources[i] = {
          src: source,
          type: getSourceType(source, isLive),
        }
      } else if(source && source.src && !source.type) {
        source.type = getSourceType(source.src, isLive)
      }
    })

    return sources
  }

  /**
   * 改变播放倍率
   */
  YunliVjsPlayer.prototype.changePlayRate = function(rate){
    console.log('rate in', rate)
    if(this.player_){
      this.playbackRate = rate
      this.player_.playbackRate(rate)
      //this.player_.trigger('ratechange',rate)
    }
  }

  YunliVjsPlayer.prototype.jumpVideoTime = function (time: number) {
    console.log('tt', this)
    if(this.player_){
      this._jumpVideoTime(time)
    }
  }

  YunliVjsPlayer.prototype.currentTime = function() {
    let currentTime = 0
    if(this.player_){
      currentTime += this.player_.currentTime()
    }
    if(this.ylJumpTime){
      currentTime += this.ylJumpTime
    }

    return currentTime
  }

  YunliVjsPlayer.prototype.onError = function(error) {
    if( this.options_ && this.options_.onError) {
      this.options_.onError.call(this, error, this.player_)
    }
  }

  YunliVjsPlayer.prototype.onEnd = function() {
    if( this.options_ && this.options_.onEnd) {
      this.options_.onEnd.call(this, this.player_)
    }
  }


  /**
   * 获取videojs的实例对象
   */
  YunliVjsPlayer.prototype.getPlayer = function(){
    return this.player_
  }


  const ver = function() {
    return pkg.version || '测试版本，请使用正式版本'
  }

  YunliVjsPlayer.prototype.VERSION = ver
  YunliVjsPlayer.prototype.V = ver
}
