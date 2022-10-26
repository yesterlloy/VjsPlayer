function endWith(str , endStr) {
  const reg = new RegExp(`${endStr}$`)
  return reg.test(str)
}

function startWith(str, startStr) {
  const reg = new RegExp(`^${startStr}`)
  return reg.test(str)
}

function contains(str, containStr) {
  const reg = new RegExp(`${containStr}`)
  return reg.test(str)
}

function getSourceType(url) {
  const types = {
    m3u8: 'application/x-mpegURL',
    mp4: 'video/mp4',
    flv: 'video/x-flv',
    rtmp: 'rtmp/flv',
  }
  let type = types['mp4']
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

  return type
}
