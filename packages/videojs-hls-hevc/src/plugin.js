import videojs from 'video.js';

import GoldPlay from 'goldplay'
console.log('Goldplay', GoldPlay)


const Tech = videojs.getComponent('Tech');

/**
 * HlsHevc Media Controller - Wrapper for Ogvjs Media API
 *
 * @param {Object=} options Object of option names and values
 * @param {Function=} ready Ready callback function
 * @extends Tech
 * @class HlsHevc
 */
class HlsHevc extends Tech {

  constructor(options, ready) {
    super(options, ready);
    console.log('constructor', options)
    console.log('videojs.options', videojs.options)

    if(!this.player) {
      let players = videojs.getPlayers()
      let player = Object.values(players)[0]
      this.player = player
    }

    console.log('players', this.player)

    this.player.controlBar.show()

    if(options.autoplay){
      this.player.bigPlayButton.hide()
    }
      this.trigger('loadstart')

    this.triggerReady();
  }

  /**
   * Dispose of HlsHevc media element
   *
   * @method dispose
   */
  dispose() {
    //this.el_.removeEventListener('framecallback', this.onFrameUpdate);
    this.player.dispose()
    super.dispose();
  }

  /**
   * Create the component's DOM element
   *
   * @return {Element}
   * @method createEl
   */
  createEl() {
    let options = this.options_;
    let players = videojs.getPlayers()
    let player = Object.values(players)[0]
    this.player = player
    console.log('createEl options', this.player.options_)

    /*
    if (options.base) {
      OGVLoader.base = options.base;
    } else {
      throw new Error('Please specify the base for the ogv.js library');
    }
    */
    if(!this.player.options_.libPath){
      throw new Error('no swam lib  path set')
      return
    } 

    let playerOption = {
        // sourceURL: Config.src,
        sourceURL: options.source.src,
        type: 'HLS',
        libPath: this.player.options_.libPath,
        playBackRate: 1,
        monitorMode: true,
        playerMode: "LIVE"
    }
    let container = document.getElementById(options.playerId)
    let playerEl = document.createElement('div')
    playerEl.id = 'goldPlayer'
    playerEl.style.height = '100%'
    container.appendChild(playerEl)

    let goldPlay = new GoldPlay(playerEl, playerOption);

    /*
    if (!goldPlay.hasOwnProperty('preload')) {
      // simulate timeupdate events for older ogv.js versions pre 1.1 versions
      // needed for subtitles. preload is only defined in 1.1 and later,
      this.lastTime = 0;
      el.addEventListener('framecallback', this.onFrameUpdate.bind(this));
    }
    */

    playerEl.className += ' vjs-tech';
    this._player = goldPlay;
    options.tag = playerEl

    return playerEl;
  }

  onFrameUpdate(event) {
    let timeupdateInterval = 0.25;
    let now = this.el_ ? this.el_.currentTime : this.lastTime;

    // Don't spam time updates on every frame
    if (Math.abs(now - this.lastTime) >= timeupdateInterval) {
      this.lastTime = now;
      this.trigger('timeupdate');
      this.trigger('durationchange');
    }
  }

  /**
   * Play for HlsHevc tech
   *
   * @method play
   */
  play() {
    //this.el_.play();
    this._player && this._player.play()
    console.log('play', this)
    this.player.bigPlayButton.hide()
  }

  /**
   * Pause for HlsHevc tech
   *
   * @method pause
   */
  pause() {
    //this.el_.pause();
    this._player && this._player.pause()
    this.player.bigPlayButton.show()
  }

  /**
   * Paused for HlsHevc tech
   *
   * @return {Boolean}
   * @method paused
   */
  paused() {
    //return this.el_.paused;
    console.log('paused', this._player.paused, this)
    return this._player && this._player.paused;
  }

  /**
   * Get current time
   *
   * @return {Number}
   * @method currentTime
   */
  currentTime() {
    //return this.el_.currentTime;
    return this._player && this._player.currentTime;
  }

  /**
   * Set current time
   *
   * @param {Number} seconds Current time of video
   * @method setCurrentTime
   */
  setCurrentTime(seconds) {
    try {
      //this.el_.currentTime = seconds;
      this._player && (this._player.currentTime = seconds);
    } catch (e) {
      videojs.log(e, 'Video is not ready. (Video.js)');
    }
  }

  /**
   * Get duration
   *
   * @return {Number}
   * @method duration
   */
  duration() {
    return (this._player && this._player.duration) || 0;
  }

  /**
   * Get a TimeRange object that represents the intersection
   * of the time ranges for which the user agent has all
   * relevant media
   *
   * @return {TimeRangeObject}
   * @method buffered
   */
  buffered() {
    return this.el_.buffered;
  }

  /**
   * Get volume level
   *
   * @return {Number}
   * @method volume
   */
  volume() {
    return this.options_.volume || 1;
  }

  /**
   * Set volume level
   *
   * @param {Number} percentAsDecimal Volume percent as a decimal
   * @method setVolume
   */
  setVolume(percentAsDecimal) {
    this.options_.volume = percentAsDecimal
  }

  /**
   * Get if muted
   *
   * @return {Boolean}
   * @method muted
   */
  muted() {
    return this.options_.muted;
  }

  /**
   * Set muted
   *
   * @param {Boolean} If player is to be muted or note
   * @method setMuted
   */
  setMuted(muted) {
    this.options_.muted = !!muted;
  }

  /**
   * Get player width
   *
   * @return {Number}
   * @method width
   */
  width() {
    return this._player.$screen.offsetWidth;
  }

  /**
   * Get player height
   *
   * @return {Number}
   * @method height
   */
  height() {
    return this._player.$screen.offsetHeight;
  }

  /**
   * Get/set video
   *
   * @param {Object=} src Source object
   * @return {Object}
   * @method src
   */
  src(src) {
    if (typeof src === 'undefined') {
      return this.el_.src;
    }
    // Setting src through `src` instead of `setSrc` will be deprecated
    this.setSrc(src);
  }

  /**
   * Set video
   *
   * @param {Object} src Source object
   * @deprecated
   * @method setSrc
   */
  setSrc(src) {
    this.el_.src = src;
  }

  /**
   * Load media into player
   *
   * @method load
   */
  load() {
    //this.el_.load();
    this._player.lodaData()
  }

  /**
   * Get current source
   *
   * @return {Object}
   * @method currentSrc
   */
  currentSrc() {
    if (this.currentSource_) {
      return this.currentSource_.src;
    }
    return this.options_.currentSrc;
  }

  /**
   * Get poster
   *
   * @return {String}
   * @method poster
   */
  poster() {
    return this.options_.poster;
  }

  /**
   * Set poster
   *
   * @param {String} val URL to poster image
   * @method
   */
  setPoster(val) {
    this.options_.poster = val;
  }

  /**
   * Get preload attribute
   *
   * @return {String}
   * @method preload
   */
  preload() {
    return this.options_.preload || 'none';
  }

  /**
   * Set preload attribute
   *
   * @param {String} val Value for preload attribute
   * @method setPreload
   */
  setPreload(val) {
    this.options_.preload = val;
  }

  /**
   * Get autoplay attribute
   *
   * @return {Boolean}
   * @method autoplay
   */
  autoplay() {
    return this.options_.autoplay || false;
  }

  /**
   * Set autoplay attribute
   *
   * @param {Boolean} val Value for preload attribute
   * @method setAutoplay
   */
  setAutoplay(val) {
    this.options_.autoplay = !!val 
  }

  /**
   * Get controls attribute
   *
   * @return {Boolean}
   * @method controls
   */
  controls() {
    return this.options_.controls || false;
  }

  /**
   * Set controls attribute
   *
   * @param {Boolean} val Value for controls attribute
   * @method setControls
   */
  setControls(val) {
    /*
    if (this.el_.hasOwnProperty('controls')) {
      this.el_.controls = !!val;
    }
    */
    this.options_.controls = !!val
  }

  /**
   * Get loop attribute
   *
   * @return {Boolean}
   * @method loop
   */
  loop() {
    return this.options_.loop || false;
  }

  /**
   * Set loop attribute
   *
   * @param {Boolean} val Value for loop attribute
   * @method setLoop
   */
  setLoop(val) {
    this.options_.loop = !!val;
  }

  /**
   * Get error value
   *
   * @return {String}
   * @method error
   */
  error() {
    return this.el_.error;
  }

  /**
   * Get whether or not the player is in the "seeking" state
   *
   * @return {Boolean}
   * @method seeking
   */
  seeking() {
    return this.el_.seeking;
  }

  /**
   * Get a TimeRanges object that represents the
   * ranges of the media resource to which it is possible
   * for the user agent to seek.
   *
   * @return {TimeRangeObject}
   * @method seekable
   */
  seekable() {
    return this.el_.seekable;
  }

  /**
   * Get if video ended
   *
   * @return {Boolean}
   * @method ended
   */
  ended() {
    return this.el_.ended;
  }

  /**
   * Get the value of the muted content attribute
   * This attribute has no dynamic effect, it only
   * controls the default state of the element
   *
   * @return {Boolean}
   * @method defaultMuted
   */
  defaultMuted() {
    return this.el_.defaultMuted || false;
  }

  /**
   * Get desired speed at which the media resource is to play
   *
   * @return {Number}
   * @method playbackRate
   */
  playbackRate() {
    return this.options_.playbackRate || 1;
  }

  /**
   * Returns a TimeRanges object that represents the ranges of the
   * media resource that the user agent has played.
   * @return {TimeRangeObject} the range of points on the media
   * timeline that has been reached through normal playback
   * @see https://html.spec.whatwg.org/multipage/embedded-content.html#dom-media-played
   */
  played() {
    return this.el_.played;
  }

  /**
   * Set desired speed at which the media resource is to play
   *
   * @param {Number} val Speed at which the media resource is to play
   * @method setPlaybackRate
   */
  setPlaybackRate(val) {
    /*
    if (this.el_.hasOwnProperty('playbackRate')) {
      this.el_.playbackRate = val;
    }
    */
    if(this._player) {
      //this._player.dispose()
      this.options_.playBackRate = val
    }
    console.log('setPlaybackRate')
  }

  /**
   * Get the current state of network activity for the element, from
   * the list below
   * NETWORK_EMPTY (numeric value 0)
   * NETWORK_IDLE (numeric value 1)
   * NETWORK_LOADING (numeric value 2)
   * NETWORK_NO_SOURCE (numeric value 3)
   *
   * @return {Number}
   * @method networkState
   */
  networkState() {
    return this.el_.networkState;
  }

  /**
   * Get a value that expresses the current state of the element
   * with respect to rendering the current playback position, from
   * the codes in the list below
   * HAVE_NOTHING (numeric value 0)
   * HAVE_METADATA (numeric value 1)
   * HAVE_CURRENT_DATA (numeric value 2)
   * HAVE_FUTURE_DATA (numeric value 3)
   * HAVE_ENOUGH_DATA (numeric value 4)
   *
   * @return {Number}
   * @method readyState
   */
  readyState() {
    return this.el_.readyState;
  }

  /**
   * Get width of video
   *
   * @return {Number}
   * @method videoWidth
   */
  videoWidth() {
    return this.el_.videoWidth;
  }

  /**
   * Get height of video
   *
   * @return {Number}
   * @method videoHeight
   */
  videoHeight() {
    return this.el_.videoHeight;
  }

  /**
   * The technology has no native fullscreen
   * This is important on iOS, where we have to fallback to
   * fullWindow mode due to lack of HTML5 fullscreen api
   */
  supportsFullScreen() {
    return true;
  }

  enterFullScreen() {
    return this._player.fullscreen();
  }

}

/*
 * Only set a value on an element if it has that property
 *
 * @param {Element} el
 * @param {String} name
 * @param value
 */
HlsHevc.setIfAvailable = function(el, name, value) {
  if (el.hasOwnProperty(name)) {
    el[name] = value;
  }
};

HlsHevc.formats = {
  'application/x-mpegURL': 'hls',
  'video/MP2T': 'hls',
}

/*
 * Check if HlsHevc video is supported by this browser/device
 *
 * @return {Boolean}
 */
HlsHevc.isSupported = function() {
  console.log('supported')
  return true;
};

/*
 * Determine if the specified media type can be played back
 * by the Tech
 *
 * @param  {String} type  A media type description
 * @return {String}         'probably', 'maybe', or '' (empty string)
 */
HlsHevc.canPlayType = function(type) {
  console.log('canPlayType', type, type in HlsHevc.formats)
  if (type in HlsHevc.formats) {
    return 'maybe';
  }

  return '';
};

/*
 * Check if the tech can support the given source
 * @param  {Object} srcObj  The source object
 * @return {String}         'probably', 'maybe', or '' (empty string)
 */
HlsHevc.canPlaySource = function(srcObj) {
  console.log('canPlaySource', srcObj)
  return HlsHevc.canPlayType(srcObj.type);
};

/*
 * Check if the volume can be changed in this browser/device.
 * Volume cannot be changed in a lot of mobile devices.
 * Specifically, it can't be changed from 1 on iOS.
 *
 * @return {Boolean}
 */
HlsHevc.canControlVolume = function() {
  console.log('canControlVolume', this.el_)
  /*
  let p = this.el_ || (new GoldPlay())

  return p.hasOwnProperty('volume');
  */
  return true 
};

/*
 * Check if playbackRate is supported in this browser/device.
 *
 * @return {Number} [description]
 */
HlsHevc.canControlPlaybackRate = function() {
  return true;
};

/*
 * Check to see if native text tracks are supported by this browser/device
 *
 * @return {Boolean}
 */
HlsHevc.supportsNativeTextTracks = function() {
  return false;
};

/**
 * An array of events available on the HlsHevc tech.
 *
 * @private
 * @type {Array}
 */
HlsHevc.Events = [
  'loadstart',
  'suspend',
  'abort',
  'error',
  'emptied',
  'stalled',
  'loadedmetadata',
  'loadeddata',
  'canplay',
  'canplaythrough',
  'playing',
  'waiting',
  'seeking',
  'seeked',
  'ended',
  'durationchange',
  'timeupdate',
  'progress',
  'play',
  'pause',
  'ratechange',
  'volumechange'
];

/*
 * Set the tech's volume control support status
 *
 * @type {Boolean}
 */
HlsHevc.prototype.featuresVolumeControl = HlsHevc.canControlVolume();

/*
 * Set the tech's playbackRate support status
 *
 * @type {Boolean}
 */
HlsHevc.prototype.featuresPlaybackRate = HlsHevc.canControlPlaybackRate();

/*
 * Set the the tech's fullscreen resize support status.
 * HTML video is able to automatically resize when going to fullscreen.
 * (No longer appears to be used. Can probably be removed.)
 */
HlsHevc.prototype.featuresFullscreenResize = true;

/*
 * Set the tech's progress event support status
 * (this disables the manual progress events of the Tech)
 */
HlsHevc.prototype.featuresProgressEvents = true;

/*
 * Sets the tech's status on native text track support
 *
 * @type {Boolean}
 */
HlsHevc.prototype.featuresNativeTextTracks = HlsHevc.supportsNativeTextTracks();

Tech.registerTech('HlsHevc', HlsHevc);
export default HlsHevc;

