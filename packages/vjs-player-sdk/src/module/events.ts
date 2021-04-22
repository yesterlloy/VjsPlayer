import { silencePromise } from '../utils/promise'
import formatTime from '../utils/format-time'

export function eventsMixin(YunliVjsPlayer) {
  YunliVjsPlayer.prototype.errorHandler = function(
    type: 'timeout' | 'offline' | 'notfound' | 'shutdown' | 'neterror'
  ) {
    const player = this.player_

    window.clearTimeout(this.waitingTimer)
    if(type !== 'timeout' && this.autoRetry){
      this._handleWaiting.call(this)
    }
    silencePromise(player.pause())
    let typeTips = {
      timeout: '连接超时',
      offline: '无网络',
      shutdown: '视频中断',
      notfound: '视频未找到',
      neterror: '网络错误',
    }
    if(this.options_.errorTexts) {
      typeTips = Object.assign({}, typeTips, this.options_.errorTexts)
    }
    const vjsModalContent = this.player_.el_.querySelector('.vjs-modal-dialog-content')
    player.error(type)
    if (vjsModalContent) {
      if (this.retryTime < this.maxRetryTime) {
        vjsModalContent.innerHTML = `
          <div class="vjs-loading-spinner" dir="ltr">
            <i class="yl-spin-dot-item"></i>
            <i class="yl-spin-dot-item"></i>
            <i class="yl-spin-dot-item"></i>
            <i class="yl-spin-dot-item"></i>
          </div>`
      } else {
        vjsModalContent.innerHTML = `
        <div class="vjs-yunli-error">
          <div class="vjs-yunli-${type}"></div>
          <div class="vjs-yunli-tip">${typeTips[type]}</div>
        </div>
      `
      }

    }
  }

  // 替换loading图标
  YunliVjsPlayer.prototype.replaceSpinner = function() {
    let el = (this.player_.el_ || document).querySelector('.vjs-loading-spinner')
    el.innerHTML = ''
    for (let i = 0; i < 4; i++) {
      let it = document.createElement('i')
      it.classList.add('yl-spin-dot-item')
      el.appendChild(it)
    }
  }

  YunliVjsPlayer.prototype._handleWaiting = function () {
    if(this.options_.eventMode === 'monitor'){
      return
    }
    console.log('retry', this.retryTime, this.player_.id_, this.waitingTimer, this)
    if (this.waitingTimer) {
      window.clearTimeout(this.waitingTimer)
    }

    if (this.retryTime < this.maxRetryTime) {

      //silencePromise(this.player_.play())
      this.waitingTimer = setTimeout(() => {
        if(!this.player_.paused() && this.isPlaying) {
          return
        }
        console.log('retry in timeout', this.player_.id_, this.waitingTimer)

        //let sources = this.player_.currentSources() 
        //sources = sources.length === 0 ? this.player_.options_.sources : sources
        if (this.player_.techName_ === 'Flash') {
          this.player_.reset()
        }
        if (this.player_.techName_ !== 'Flash') {
          this.src(this.options_.sources)
        }
        if (this.player_.techName_ === 'Flash') {
          this.player_.play()
        }
       /*
       try{
         if (this.options_.sources[0].src !== this.player_.currentSources()[0].src) {
            console.log('retry in timeout',this.options_.sources, this.player_.currentSources())
            this.src(this.options_.sources)
         } else {
          this.player_.play()
         }
       } catch(err){
        console.log('err', err)
       }
       */

        //this.player_.play()
        this._handleWaiting.call(this)
        this.retryTime += 1
      }, this.waitingInterval)
    } else {
      //超时
      this.errorHandler('timeout')
    }
  }

  YunliVjsPlayer.prototype.replaceEvents = function () {
    console.log('bindEvent')
    const { duration, eventMode, yunliMode } = this.options_
    const player_ = this.player_
    const this_ = this
    if(eventMode === 'monitor'){
      return
    }

    //回放模式
    if (yunliMode === 'history' && duration) {
      //设置进度条
      player_.duration = function () {
        return duration
      }

      //当前播放时间
      function _currentTime(seconds) {
        //console.log('currentTIme', seconds, this)
        if (typeof seconds !== 'undefined') {
          console.log('currentTIme ii', seconds, this)
          if (seconds < 0) {
            seconds = 0;
          }
          if (!this.isReady_ || this.changingSrc_ || !this.tech_ || !this.tech_.isReady_) {
            this.cache_.initTime = seconds;
            this.off('canplay', this.applyInitTime_);
            this.one('canplay', this.applyInitTime_);
            return;
          }
          this.techCall_('setCurrentTime', seconds);
          this.cache_.initTime = seconds;
          this.cache_.currentTime = seconds;
          this_.ylJumpTime = seconds
          return;
        }

        // cache last currentTime and return. default to 0 seconds
        //
        // Caching the currentTime is meant to prevent a massive amount of reads on the tech's
        // currentTime when scrubbing, but may not provide much performance benefit afterall.
        // Should be tested. Also something has to read the actual current time or the cache will
        // never get updated.
        this.cache_.currentTime = (this.techGet_('currentTime') || 0);
        return this.cache_.currentTime;
      }
      player_.currentTime = _currentTime



      player_.tech_.setCurrentTime = function (time) {
        console.log('tech set currentTime', time, this)
        //this.lastSeekTarget_ = time
        if (this.el_.vjs_setProperty) {
          this.el_.vjs_setProperty('currentTime', time);
        }
      }


      player_.controlBar.currentTimeDisplay.updateTextNode_ = function (time: any = 0) {
        if(this_.isJumping){
          time = this_.ylJumpTime || 0
        } else {
          time = time + (this_.ylJumpTime || 0)
        }
        time = formatTime(time);

        if (this.formattedTime_ === time) {
          return;
        }

        this.formattedTime_ = time;

        this.requestAnimationFrame(() => {
          if (!this.contentEl_) {
            return;
          }

          const oldNode = this.textNode_;

          this.textNode_ = document.createTextNode(this.formattedTime_);

          if (!this.textNode_) {
            return;
          }

          if (oldNode) {
            this.contentEl_.replaceChild(this.textNode_, oldNode);
          } else {
            this.contentEl_.appendChild(this.textNode_);
          }
        });
      }


      player_.on('play', function () {
        this_.isJumping = false
        //clearTimeout(this_.waitingTimer)
        console.log('play', player_.id_, this_.options_.sources)
        if (this_.waitingTimer) {
          window.clearTimeout(this_.waitingTimer)
        }

        setTimeout(() => {
          player_.el_.classList.remove('vjs-loading-data')
        }, 200)

      })

      //播放倍率
      player_.on('ratechange', (e) => {
        if (e) {
          e.preventDefault()
          e.stopPropagation()
        }
        console.log('ratechange', e, this.player_.playbackRate())
        //
        this._changePlayRate()
      })

      player_.on('timeupdate', (e) => {
        let currentTime = player_.currentTime()
        const duration = player_.duration() || 0
        if (player_.options_.yunliMode === 'history') {
          if (this_.isJumping) {
            currentTime = this_.ylJumpTime || 0
          } else {
            currentTime += (this_.ylJumpTime || 0)
          }
        }
        if (currentTime > duration) {
          //时间超过时长，强制关闭
          player_.reset()
          this_.ylJumpTime = 0
          this_.ylReset = true
          if (this_.onEnd && typeof this_.onEnd === 'function') {
            this_.onEnd.call(this_)
          }

          if(player_.options_.loop) {
            /*
            let sources = player_.currentSources()
            if(sources.length === 0){
              sources = this_.options_.sources
            }
            this_.src(sources)
            */
           this_._refetchPlay()
          } else {
            setTimeout(() => {
              player_.el_.classList.add('vjs-paused')
              player_.pause()
            }, 500)
          }
        }
        //console.log('timeupdate', player_.currentTime())
      })

      player_.bigPlayButton.el_.onclick = function(){
        //console.log('play onclick', this_.ylReset)
        if(this_.ylReset){
          this_.ylReset = false
          const func = this_.options_.beforeRetry || this_.beforeRetry
          if(func){
            func.call(this_, this_)
          } else {
            this_.src(this_.options_.sources)
          }
        }
      }
    }
    //player_.scrubbing(true)

    // 点击错误界面，重新尝试播放
    player_.errorDisplay.el_.onclick = e => {
      if (e) {
        e.preventDefault()
      }
      this_.src(this_.options_.sources || player_.currentSources())
    }


    player_.on('waiting', e => {
      console.log('waiting', player_.el_.classList.contains('vjs-loading-data'))
      this.isPlaying = false
      // 离线
      if (!navigator.onLine) {
        this_.errorHandler('offline')
        return
      }
      window.clearTimeout(this_.waitingTimer)
      this_._handleWaiting.call(this_) 
      if(!player_.el_.classList.contains('vjs-loading-data')){
        player_.el_.classList.add('vjs-loading-data')
      }
    })

    player_.on('loadstart', e => {
      console.log('load start', player_.id_, this_.waitingTimer)
      window.clearTimeout(this_.waitingTimer)
      if (this_.player_.techName_ === 'Flash') {
        this_._handleWaiting.call(this_)
      }
      if(!player_.el_.classList.contains('vjs-loading-data')){
        player_.el_.classList.add('vjs-loading-data')
      }
    })

    player_.on('loadeddata', e => {
      console.log('loaded data', player_.id_, this_.waitingTimer)
      window.clearTimeout(this_.waitingTimer)
      setTimeout(() => {
        player_.el_.classList.remove('vjs-loading-data')
      }, 20)
    })

  

    //数据加载成功，清除定时器
    player_.on('playing', e => {
      console.log('playing', player_.id_, this_.options_.sources)
      this.isPlaying = true
      this_.retryTime = 0
      window.clearTimeout(this_.waitingTimer)

      setTimeout(() => {
        player_.el_.classList.remove('vjs-loading-data')
      }, 20)

    })


    player_.on('ended', function() {
      if(this_.onEnd && typeof this_.onEnd === 'function') {
        this_.onEnd.call(this_)
      }
    })

  }
}
