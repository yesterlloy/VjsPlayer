import React from 'react'
import YunliVjsPlayer from '@yl/vjs-player-sdk'
console.log('pppp', YunliVjsPlayer)
import '@yl/vjs-player-sdk/dist/yunli-vjs-skin.css'

export default class YunliReactPlayer extends React.Component<any, any> {
  player: any
  videoNode: any

  componentDidMount() {
    // instantiate Video.js
    let { getInstance, ...options } = this.props 
    this.player = new YunliVjsPlayer(this.videoNode, options, function() {
      console.log('onPlayerReady', this)
    })
    console.log('this player', this.player)
    if(getInstance) {
      getInstance(this.player)
    }
  }

  // destroy player on unmount
  componentWillUnmount() {
    if (this.player.player_) {
      this.player.dispose()
    }
  }

  componentDidUpdate(prevProps) {
    if (this.player.player_) {
      this.player.src(prevProps.sources)
    }
  }

  // wrap the player in a div with a `data-vjs-player` attribute
  // so videojs won't create additional wrapper in the DOM
  // see https://github.com/videojs/video.js/pull/3856
  render() {
    console.log('vjs-player-react render', this.props)
    return (
      <div data-vjs-player>
        <video
          crossOrigin="use-credentials"
          ref={node => (this.videoNode = node)}
          className="vjs-yunli video-js"
        ></video>
      </div>
    )
  }
}
