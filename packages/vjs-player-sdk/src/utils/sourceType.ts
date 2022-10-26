export function endWith(str: string, endStr: string) {
  const reg = new RegExp(`${endStr}$`)
  return reg.test(str)
}

export function startWith(str: string, startStr: string) {
  const reg = new RegExp(`^${startStr}`)
  return reg.test(str)
}

export function contains(str: string, containStr: string) {
  const reg = new RegExp(`${containStr}`)
  return reg.test(str)
}


export function getSourceType(url: string, isLive = false) {
  const types = {
    m3u8: 'application/x-mpegURL',
    mp4: 'video/mp4',
    flv: 'video/x-flv',
    rtmp: 'rtmp/flv',
  }
  let type = ''
  if (contains(url, '.m3u8')) {
    type = types['m3u8']
  }
  if (contains(url, '.mp4')) {
    type = types['mp4']
  }
  if (contains(url, '.flv')) {
    type = types['flv']
  }
  if (contains(url, 'rtmp')) {
    type = types['rtmp']
  }

  if(type === '') {
    type = isLive ? types['m3u8'] : types['mp4']
  }

  return type
}
