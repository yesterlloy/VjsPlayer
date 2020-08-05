/**
 * 录制功能
 *
 * @param YunliVjsPlayer
 *
 * @param width number 截屏宽度 默认视频的宽度
 *
 * @param height number 截屏高度 默认视频的高度
 *
 */
import videojs from 'video.js'
import { startRecording, stopRecording } from '../utils/recorder'
import formatTime from '../utils/format-time'

export function recordMixin(YunliVjsPlayer) {
  let recordTime = 0
  let recordTimer = null

  //录像状态提示
  const recordFlag: any = document.createElement('div')
  recordFlag.innerHTML = `<div class="vjs-recording-text">REC:</div>
    <div class="vjs-recording-count">00:00</div>
    <div class="vjs-recording-dot"></div>`
  recordFlag.classList.add('vjs-recording-flag')

  //控制按钮对象
  let recordBtn 


  /**
   * 控制条中添加录制按钮
   */
  YunliVjsPlayer.prototype._addRecordButton = function() {
    const this_ = this
    this_.recording = false
    const Button = videojs.getComponent('Button')
    recordBtn = videojs.extend(Button, {
      constructor: function() {
        Button.apply(this, arguments)
        this.controlText('Record')
      },
      handleClick: function () {
        console.log('el', this.el_.querySelector('.vjs-control-text'))

        if(this_.recording) {
          this_.stopRecording()
        } else {
          this_.startRecording()  
        }
      },

      buildCSSClass: function() {
        return 'vjs-yunli-record vjs-control vjs-button'
      },
    })

    videojs.registerComponent('recordButton', recordBtn)
  }

  YunliVjsPlayer.prototype._updateRecordTime = function() {
    if(!this.recording){
      clearTimeout(recordTimer)
      return
    }
    recordTime += 200

    recordFlag.querySelector('.vjs-recording-count').innerHTML = formatTime(recordTime / 1000)

    recordTimer = setTimeout(() => {
      this._updateRecordTime() 
    }, 200)
  }

  /**
   * 开始录像，仅支持保存为webm格式
   */
  YunliVjsPlayer.prototype.startRecording = function() {
    this.recording = true
    this._updateRecordTime()

    //获取video标签的视频流
    const stream = this.el_.captureStream()

    recordBtn.el_ && recordBtn.el_.classList.add('recording')
    recordBtn.el_ && (recordBtn.el_.querySelector('.vjs-control-text').title = '录制')
    this.player_.el_.appendChild(recordFlag)
    startRecording(stream)
  }

  /**
   * 停止录像，同时弹出保存框
   */
  YunliVjsPlayer.prototype.stopRecording = function() {
    this.recording = false
    recordTime = 0
    recordBtn.el_ && recordBtn.el_.classList.remove('recording')
    recordBtn.el_ && (recordBtn.el_.querySelector('.vjs-control-text').title = '停止录制')
    this.player_.el_.removeChild(recordFlag)
    stopRecording()
  }

}
