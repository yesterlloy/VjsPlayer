支持主要浏览器及其版本如下：  
Chrome（>57）  
Safari (>11)  
Firefox (>52)

本项目是一个公开的基础可用版本，并不含有具体的业务代码。业务可基于此项目进行具体业务实现。

# 安装与使用

```shell
* mkdir universal
* cd universal
* git clone https://code.aliyun.com/universal/demuxer.git
* cd demuxer
* npm install
* npm run production
* cd ..
* git clone https://code.aliyun.com/universal/h265player.git
* cd h265player
* npm install
* npm install ../demuxer

* 以下命令根据需要四选一
* npm run dev # 运行开发环境
* npm run test # 运行测试环境
* npm run build # 打包正式环境
* rollup -c # 打包csj与esm版本
```

## 目录结构

```
├─universal
│  ├─demuxer
│  ├─h265player
```

## Nginx 配置：

```
    server {
        listen       8000;
        location / {
            root   <path of universal>/h265player;
            index  index.html index.htm;
            autoindex on;
        }
    }
```

## 测试页面：

```
http://localhost:8000/demo/demo.html
```

# 主要模块结构

## 整体架构图

![](./docs/h265player-Architecture.png)
播放器主要分为 UI、Loader、数据处理、数据渲染四个部分和 3 个线程。一个是主线程，包括界面控制、下载控制、数据流控制、音视频控制等功能；数据加载线程，完成元数据和数据片段的请求；数据处理线程，完成数据解封装和解码。

- UI：播放器显示成，包括 screen 和 controlbar 两部分，screen 包括视频图像展示、弹窗、海报图等。controlbar 包括进度条、播放按钮、音量控制等组件。
- Loader：负责媒体数据的加载和解析，目前仅支持 HLS 协议。通过 worker 实现数据的请求，加载完成后，根据设置缓存大小，存储请求的 ts 数据，当达到缓存上限后停止加载。解码器从 ts 数据队列获取 ts 后，Hls Loader 会把请求过的 ts 释放，继续加载下一个 ts，达到最大缓存限制后停止加载
- 数据处理：主要包括数据解封装和 H265 解码，解封装通过 demuxe.js 这个类库实现，H265 解码通过 ffmpeg 打包生成的 wasm 软解来实现，cpu 使用率较高。
- 数据渲染：包括视屏渲染和音频渲染，视频渲染通过 ImagePlayer 把解码后的 yuv 数据直接渲染到 canvas，音频通过 AudioPlayer 把 AAC 数据解码后进行音频播放，最后通过 pts 实现音视频的同步。同步策略是以音频为参考，判断当前视频 pts 与获取到的音频 pts 的差值来调整视频显示时间来达到音视频同步。

## 流程图

播放器主要流程如下图所示：

<div align=center>
<img src="./docs/simple-flowchart.png" width="450" align=center />
</div>

具体流程如下：

![](./docs/H265player-flowchart.png)

## 解封装器

通过 demuxer.js 实现媒体数据的解封装，从而获取到独立的视频（H265）数据和音频（AAC）数据。详细信息请参考 demuxer.js

## ImagePlayer

![](./docs/ImagePlayer.png)
通过[yuv-canvas](https://github.com/brion/yuv-canvas)实现 YUV 数据渲染，ImagePlayer 中会有一个队列存储 YUV 数据，并计算当前 yuv 数据的时间长度，大于等于 readybufferLength 的值时，会触发 ImagePlayerReady 事件。当音视频播放器都处于 ready 状态时，H265 播放器触发 dataReady 事件，开始调用 play 方法进行视频播放。

## AudioPlayer

![Audio Player](./docs/audioPlayer.png '基于Web Audio API的Audio Player')

### Web Audio API

Audio Player 的实现基于 Web Audio API, 包括 AAC 音频流的解码与 PCM 数据的播放。

- 解码：Audio Player 模块接收解封装模块发过来的 AAC 数据流，通过 AudioContext 的 decodeAudioData API，解码为待后续播放的 PCM 数据。
- 音频节点：音频节点（AudioNode）是 Web Audio API 中的音频数据＂处理器＂，Web Audio API 通过不同“处理器”对音频数据做串行处理，最终通过扬声器（audioContext.destination）播放。
  - ScriptProcessorNode：音频源节点。Web Audio API 提供多种音频源节点以提供音频数据，如 AudioBufferSourceNode， MediaElementAudioSourceNode 等。考虑到倍速播放的需求，我们用的是 ScriptProcessorNode， 通过 onaudioprocess 回调函数请求音频数据。
  - GainNode：音量控制节点。
