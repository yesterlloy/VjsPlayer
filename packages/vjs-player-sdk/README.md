## 云粒 videojs 视频播放器 SDK

### 依赖

```
  video.js
  flv.js
  vjs-flvjs
```

### 资源下载

### 使用方法

```html
<link rel="stylesheet" href="<path to>/video-js.css" />
<link rel="stylesheet" href="<path to>/yunli-vjs-skin.css" />
<script src="<path to >/video.js"></script>
<script src="<path to >/flv.js"></script>
<script src="<path to >/videojs-flvjs.js"></script>
<script src="<path to >/yunli-vjs-player.js"></script>
<script>
  var player = new YunliVjsPlayer({
    container: string | HtmlElement, //videojs容器，支持id和html元素
    yunliMode: boolean | 'live' | 'history', // 是否跟云粒视频后台整合,false或者不写为通用播放器
    duration: number, // yunliMode='history'时进度条的时长
  })
</script>
```
