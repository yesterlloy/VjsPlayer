import videojs from 'video.js/src/js/index';
import './plugin'

var player = videojs('videojs-gold-player', {
  techOrder: ['HlsHevc'],
  controls: true,
  autoSetup: false,
  autoplay: true,
  muted: true,
  playbackRates: [0.5, 1, 1.5, 2],
  hlsHevc: {
    libPath: 'src/player/lib/',
  },

});
player.ready(function () {
  console.log('player ready')
  player.tech_.on('play', function () {
    console.log('index tech_ play')
  })
})
player.on('error', function (err) {
  console.log('error', err, err.message)
})

console.log('player inst', player)