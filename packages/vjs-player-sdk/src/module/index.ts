import { initMixin } from './init'
import { eventsMixin } from './events'
import { yunliMixin } from './yunli'
import { snapMixin } from './snap'
import { recordMixin } from './record'
import { lifecircleMixin } from './lifecircle'
import './index.scss'
import pkg from '../../package.json'

function YunliVjsPlayer(el: any, options: any, readyCallback?: any) {
  if(typeof el === 'string'){
    el = document.getElementById(el)
  }
  this._init(el, options, readyCallback)
}
YunliVjsPlayer.prototype.version = pkg.version

initMixin(YunliVjsPlayer)
snapMixin(YunliVjsPlayer)
recordMixin(YunliVjsPlayer)
eventsMixin(YunliVjsPlayer)
yunliMixin(YunliVjsPlayer)
lifecircleMixin(YunliVjsPlayer)

export default YunliVjsPlayer
