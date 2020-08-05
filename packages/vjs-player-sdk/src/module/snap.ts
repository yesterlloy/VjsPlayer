/**
 * 截屏功能
 *
 * @param YunliVjsPlayer
 *
 * @param width number 截屏宽度 默认视频的宽度
 *
 * @param height number 截屏高度 默认视频的高度
 *
 */
import videojs from 'video.js'

export function snapMixin(YunliVjsPlayer) {
  YunliVjsPlayer.prototype._addSnapButton = function() {
    const this_ = this
    const snapOptions = this.options_.snap || { autoSave: true }
    const Button = videojs.getComponent('Button')
    const snapButton = videojs.extend(Button, {
      constructor: function() {
        Button.apply(this, arguments)
        this.controlText('Snap')
      },
      handleClick: function () {
        const base64 = this_.getSnapShot()
        if (snapOptions.autoSave) {
          this_.saveImage(base64)
        }
        //截屏成功
        this_.snapSuccess(base64)
      },

      buildCSSClass: function() {
        return 'vjs-yunli-snap vjs-control vjs-button'
      },
    })

    videojs.registerComponent('snapButton', snapButton)
  }

  YunliVjsPlayer.prototype.getSnapShot = function () {

    const snapOptions = this.options_.snap || {}
    console.log('snap button click 111', this)
    const this_ = this
    try {
      let video: any = this.player_.el_.getElementsByTagName('video')
      if (video) {
        console.log('video', video)
        video = video[0]
      }

      const w = snapOptions.width || video.videoWidth || video.offsetWidth
      const h =
        snapOptions.height || video.videoHeight || video.offsetHeight

      let canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h

      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0, w, h)
      const base64 = canvas.toDataURL('images/png')
      console.log('img', this_)

      return base64
      
    } catch (e) {
      this_.snapError(e)
      return e
    }
  }

  YunliVjsPlayer.prototype.saveImage = function(base64) {
    let link = document.createElement('a')
    link.href = base64
    link.download = `${new Date().getTime()}.jpg`
    link.click()
  }

  //截屏成功
  YunliVjsPlayer.prototype.snapSuccess = function(base64) {
    console.log('11111', this.options_)
    const snapOptions = this.options_.snap || {}
    if (snapOptions.onSuccess) {
      snapOptions.onSuccess(base64)
    }
  }

  //截屏失败
  YunliVjsPlayer.prototype.snapError = function(err) {
    console.log('1111', err)
    const snapOptions = this.options_.snap || {}
    if (snapOptions.onError) {
      snapOptions.onError(err)
    }
  }
}
