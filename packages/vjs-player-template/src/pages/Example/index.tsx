import * as React from 'react'
import { toJS } from 'mobx'
import { Row, Col, Card, Select, Radio, DatePicker, Button } from 'antd'
import { inject, observer } from 'mobx-react'
import { IPageProps } from '../../types/page'
import YunliVjsPlayer from '@yl/vjs-player-react'
import '@yl/vjs-player-react/dist/vjs-yunli-skin.css'

const { Option } = Select

interface UIFormPageProps extends IPageProps {
  HomeStore: any
  UserStore: any
}
interface UIFormPageState {
  showGroupSelect: boolean
}

@inject('HomeStore')
@observer
class HomePage extends React.PureComponent<UIFormPageProps, UIFormPageState> {
  constructor(props) {
    super(props)
  }

  componentDidMount() {
    const { HomeStore } = this.props
    HomeStore.getChannels()
  }

  render() {
    console.log('home render', this.props)
    const { HomeStore } = this.props

    const selectProps = {
      placeholder: '请选择设备',
      style: {
        width: '100%',
      },
      onChange: v => {
        console.log('change', v)
        HomeStore.changeValue('currentChannel', v)
      },
    }

    const devices = toJS(HomeStore.devices)
    const channels = toJS(HomeStore.channels)
    const streamCode = toJS(HomeStore.streamCode)
    const streamType = toJS(HomeStore.streamType)
    const startTime = toJS(HomeStore.startTime)
    const endTime = toJS(HomeStore.endTime)
    console.log('devices', devices, channels)

    let innerLeft = 6
    let innerRight = 18

    const videoSrc = toJS(HomeStore.videoSrc)
    let videoOpt = {
      controls: true,
      sources: [
        {
          src: videoSrc,
          type: 'application/x-mpegURL',
          sessionId: toJS(HomeStore.sessionId),
        },
      ],
      autoplay: true,
      yunliMode: 'history',
      duration: 800,
      width: 800,
      height: 600,
      techOrder: ['html5', 'flvjs'],
      yunliApiRoot: 'http://192.168.1.102:8060',
      flvjs: {
        enableWorker: false,
      },
    }

    const left: React.CSSProperties = {
      textAlign: 'left',
    }

    return (
      <div style={{ padding: '20px' }}>
        <div className="yl-page-header">
          <span className="yl-page-header-tit">资源下载</span>
        </div>
        <div>
          <a href="./vjs-player-resources.zip">视频播放器资源</a>
        </div>

        <div className="yl-page-header" style={{ paddingTop: '20px' }}>
          <span className="yl-page-header-tit">视频播放</span>
        </div>
        <Row>
          <Col span={6}>
            <Card title="">
              <Row gutter={4}>
                <Col span={innerLeft} style={left}>
                  频道
                </Col>
                <Col span={innerRight}>
                  <Select {...selectProps}>
                    {channels.length > 0 &&
                      channels.map(dv => (
                        <Option value={dv.gbID}>{dv.name}</Option>
                      ))}
                  </Select>
                </Col>
              </Row>

              <Row gutter={4}>
                <Col span={innerLeft} style={left}>
                  格式
                </Col>
                <Col span={innerRight}>
                  <Radio.Group
                    defaultValue={streamCode}
                    onChange={e =>
                      HomeStore.changeValue('streamCode', e.target.value)
                    }
                  >
                    <Radio value="h264">H264</Radio>
                    <Radio value="h265" disabled>
                      H265
                    </Radio>
                  </Radio.Group>
                </Col>
              </Row>
              <Row gutter={4}>
                <Col span={innerLeft} style={left}>
                  格式
                </Col>
                <Col span={innerRight}>
                  <Radio.Group
                    defaultValue={streamType}
                    onChange={e =>
                      HomeStore.changeValue('streamType', e.target.value)
                    }
                  >
                    <Radio value="history">点播</Radio>
                    <Radio value="realplay">直播</Radio>
                  </Radio.Group>
                </Col>
              </Row>
              {streamType === 'history' ? (
                <>
                  <Row gutter={4}>
                    <Col span={innerLeft} style={left}>
                      开始时间
                    </Col>
                    <Col span={innerRight}>
                      <DatePicker
                        showTime={true}
                        defaultValue={startTime}
                        format="YYYY-MM-DDTHH:mm:ss"
                        onChange={v =>
                          HomeStore.changeValue(
                            'startTime',
                            v && v.format('YYYY-MM-DDTHH:mm:SS')
                          )
                        }
                      />
                    </Col>
                  </Row>
                  <Row gutter={4}>
                    <Col span={innerLeft} style={left}>
                      结束时间
                    </Col>
                    <Col span={innerRight}>
                      <DatePicker
                        defaultValue={endTime}
                        showTime={true}
                        format="YYYY-MM-DDTHH:mm:ss"
                        onChange={v =>
                          HomeStore.changeValue(
                            'endTime',
                            v && v.format('YYYY-MM-DDTHH:mm:SS')
                          )
                        }
                      />
                    </Col>
                  </Row>
                </>
              ) : null}

              <Row>
                <Col
                  span={24}
                  style={{ textAlign: 'center', marginTop: '20px' }}
                >
                  <Button onClick={() => HomeStore.getVideoSrc()}>提交</Button>
                </Col>
              </Row>
              <Row>
                <Col span={4} style={{ textAlign: 'right', marginTop: '20px' }}>
                  {videoSrc ? (
                    <Button onClick={() => HomeStore.stopStream()}>停止</Button>
                  ) : null}
                </Col>
                <Col span={20} style={{ textAlign: 'left', marginTop: '20px' }}>
                  {videoSrc}
                </Col>
              </Row>
            </Card>
          </Col>
          <Col span={18} style={{ textAlign: 'center' }}>
            {videoSrc ? <YunliVjsPlayer {...videoOpt} /> : null}
          </Col>
        </Row>
      </div>
    )
  }
}

export default HomePage
