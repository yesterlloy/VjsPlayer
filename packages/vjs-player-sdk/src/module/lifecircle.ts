import { silencePromise } from '../utils/promise'
import pkg from '../../package.json'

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
    console.log('dispose after', this.waitingTimer, this._keepAliveTimer)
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
    console.log('src in sdk', sources[0].src)
    this.options_.sources = sources
    if (this.player_) {
      this.player_.src(sources)
    }
  }

  /**
   * 改变播放倍率
   */
  YunliVjsPlayer.prototype.changePlayRate = function(rate){
    console.log('rate in', rate)
    if(this.player_){
      this.player_.playbackRate(rate)
      this.player_.trigger('ratechange',rate)
    }
  }

  YunliVjsPlayer.prototype.jumpVideoTime = function (time: number) {
    console.log('tt', this)
    if(this.player_){
      this._jumpVideoTime(time)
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
