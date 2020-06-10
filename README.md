# 云粒 videojs 视频播放器

## 项目描述

  基于videojs视频播放器定制化开发，包括自定义ui和事件处理。
  事件主要是历史视频播放为hls格式，并且支持进度条拖拽。
	目前只支持h264的播放，h265的支持正在开发中
	支持的视频格式为mp4、hls和http-flv(flv.js插件)
	项目支持普通js调用和react组件调用，详情见使用说明


## 相关资源
  [云粒自有视频系统的接口文档](https://yunlizhihui.yuque.com/docs/share/55399540-a14c-44de-9aee-ef4458cdef14?#)

  [videojs文档](https://docs.videojs.com/index.html)

  [flvjs文档](https://github.com/bilibili/flv.js/blob/master/docs/api.md)

## 使用说明

### 依赖

```
  video.js
  flv.js
  vjs-flvjs
```

### 普通js使用说明
  
  ```html
  <link rel="stylesheet" href="../common/video-js.css">
  <link rel="stylesheet" href=“../common/yunli-vjs-skin.css">
	<script src="../common/video.js"></script>
  <script src="../common/flv.js"></script>
  <script src="../common/videojs-flvjs.js"></script>
 	<script src="../common/yunli-vjs-player.js"></script>
  <script>
    var options = {}
    var player = new YunliVjsPlayer(videoContainer, options, function playerReady(){
      this.play()
    })
  </script>
  ```

### react组件使用
  ```js
  import YunliVjsPlayer from ‘@yl/vjs-player-react’
	const options = {
	  //配置项
	}
	
	<YunliVjsPlayer {…options} />
  ```

### 封装了api的react组件
  跟云粒自有视频系统深度结合，可以传入频道标识直接播放频道的视频流
  ```js
  import YunliVjsPlayer from ‘@yl/vjs-player-react-yunli’
	const options = {
	  //云粒自有视频配置项
	}
	
	<YunliVjsPlayer {…options} />

  ```

### 通用配置项

#### yunliMode
  `yunliMode?: boolean|'live'|'history' `
  是否使用云粒模式，主要差别：回放为hls流，带倍速和进度条,跟duration属性配合使用
	不传或者值为false就是通用的videojs播放器

#### duration
  `duration?: number`
  进度条的持续时间，单位秒，只有yunliMode=‘history'的时候有效
	需要跟yunliMode配合使用

#### yunliApiRoot
  `yunliApiRoot?: string`
  云粒视频控制系统接口前缀，比如：’http://192.168.1.102:8060'

#### snap
  截屏配置
  | 字段    |    类型      | 默认值      |   描述                         |
| ----------- | -------- | ---------------------------------------- |
| `width?`  | `number` | video元素的宽  | 截屏的宽度                     |
| `height?`  | `number` | video元素的高  | 截屏的高度                     |
| `onSuccess?`  | `(base64) => {}` | 无 | 截屏成功的回调函数,参数为图片的base64数据    | 
| `onError?`  | `(error) => {}` | 无 | 截屏失败的回调函数，参数为错误信息       | 
| `autoSave?`  | `boolean` | true | 是否自动保存截屏      | 

#### sources 
  `sources?: {src: string, type: string}[ ]`
  视频播放地址，多个的话会播放第一个可以播放的源 

#### changePlayRate
  `changePlayRate?: function(rate:number, player){}`
  播放器切换播放速率的事件函数，如果在options中传入，将会替换默认的函数

#### jumpVideoTime
  `jumpVideoTime?: function(time:number, player){}`
  播放器跳播的事件函数，如果在options中传入，将会替换默认的函数

#### getSnapShot
  `getSnapShot?: () => base64: string`
  获取截屏的图片数据，格式为base64编码

#### beginTime
  `beginTime?: string`
  开始时间，格式"YYYY-MM-DDTHH:MM:SS" 年月日时分秒; 注意补全0
	备注：beginTime和endTime只有在yunliMode=‘history’时，同时设置beginTime和endTime并且没有设置duration的时候才会触发；也就是说如果设置了duration，优先使用duration

#### endTime
  `endTime?: string`
  结束时间，格式"YYYY-MM-DDTHH:MM:SS" 年月日时分秒; 注意补全0

#### errorTexts
  播放器错误信息中的文字信息
| 字段    |    类型      |   默认值                        |
| ----------- | -------- | ---------------------------------------- |
| `timeout`  | `string` | 连接超时                     |
| `offline`  | `string` | 无网络                     |
| `shutdown`  | `string` | 视频中断       |
| `notfound`  | `string` | 视频未找到       |

#### autoRetry
  `autoRetry?: boolean`
  是否一直重试并尝试重新播放{player.src(this.options_.sources)}，适合监控场景使用



### 云粒自有视频配置项

#### channelID
  `channelID？: string`
  云粒视频系统的频道标识

#### beginTime
  `beginTime?: string`
  开始时间，格式"YYYY-MM-DDTHH:MM:SS" 年月日时分秒; 注意补全0

#### endTime
  `endTime?: string`
  结束时间，格式"YYYY-MM-DDTHH:MM:SS" 年月日时分秒; 注意补全0


#### useCahe
  `useCache?: bool, 默认false`
  是否使用sessionStorage缓存播放地址；使用场景是在九宫格之类的多播放器共存，并且需要频繁切换摄像头的场景时，缓存当前频道的播放地址，避免多次请求删除播放地址，造成延时和资源浪费。如需开启，必须在组件外手动管理sessionStorage的内容，具体内容是key=channelID, value={ src: ‘’, type: ‘’, session: ‘’},播放器接受到channelID后会去sessionStorage中查找，如果有的话则不请求直接使用。


#### beforeRetry
  `beforeRetry?: function(player){}`
  历史视频播放完成后，再次播放前的钩子，可以重置播放地址

### 资源下载

### js 中使用

```html
<link rel="stylesheet" href="<path to>/video-js.css" />
<link rel="stylesheet" href="<path to>/yunli-vjs-skin.css" />
<script src="<path to >/video.js"></script>
<script src="<path to >/flv.js"></script>
<script src="<path to >/videojs-flvjs.js"></script>
<script src="<path to >/yunli-vjs-player.js"></script>
<script>
  var player = new YunliVjsPlayer(
    string | HtmlElement, //videojs容器，支持id和html元素
    {
      yunliMode: boolean | 'live' | 'history', // 是否跟云粒视频后台整合,false或者不写为通用播放器
      duration: number, // yunliMode='history'时进度条的时长
      yunliApiRoot: 'http://192.168.1.102:8060', //云粒视频控制后台api地址
    },
    () => {}
  ) //ready函数,同videojs
</script>
```

### react 中使用

```html
<link rel="stylesheet" href="<path to>/video-js.css" />
<link rel="stylesheet" href="<path to>/yunli-vjs-skin.css" />
<script src="<path to >/video.js"></script>
<script src="<path to >/flv.js"></script>
<script src="<path to >/videojs-flvjs.js"></script>
```

```js
  import YunliVjsPlayer from '@yl/vjs-player-react'

  export default (props) => {
    const videoProps = {
      controls: true,
      autoplay: false,
      yunliMode: boolean|'live'|'history', // 是否跟云粒视频后台整合,false或者不写为通用播放器
      duration: number, // yunliMode='history'时进度条的时长
      yunliApiRoot: 'http://192.168.1.102:8060', //云粒视频控制后台api地址
      ...{} //其他的videojs配置
    }

    return <YunliVjsPlayer {...videoProps} />
  }
  </script>
```
