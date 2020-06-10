export function endWith(str: string, endStr: string) {
  const reg = new RegExp(`${endStr}$`)
  return reg.test(str)
}

export function startWith(str: string, startStr: string) {
  const reg = new RegExp(`^${startStr}`)
  return reg.test(str)
}

export function getSourceType(url: string) {
  const types = {
    m3u8: 'application/x-mpegURL',
    mp4: 'video/mp4',
    flv: 'video/x-flv',
    rtmp: 'rtmp/flv',
  }
  let type = ''
  if (endWith(url, '.m3u8')) {
    type = types['m3u8']
  }
  if (endWith(url, '.mp4')) {
    type = types['mp4']
  }
  if (endWith(url, '.flv')) {
    type = types['flv']
  }
  if (startWith(url, 'rtmp')) {
    type = types['rtmp']
  }

  return type
}
