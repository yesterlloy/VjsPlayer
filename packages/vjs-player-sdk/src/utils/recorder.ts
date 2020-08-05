
const { MediaRecorder } = window as any

let mediaRecorder
let recordedBlobs

//const mimeType = 'video/mp4 codecs="avc1.424028, mp4a.40.2"'
const mimeType = 'video/webm'
const fileName = 'test.webm'


function handleDataAvailable(event) {
  if (event.data && event.data.size > 0) {
    recordedBlobs.push(event.data)
  }
}

function handlerError (e) {
  console.log('error', e)
}

export function download() {
  const blob = new Blob(recordedBlobs, {type: mimeType})
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.style.display = 'none'
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }, 100)
}

// The nested try blocks will be simplified when Chrome 47 moves to Stable
export function startRecording(stream) {
  let options: any = { mimeType }
  recordedBlobs = []
  try {
    mediaRecorder = new MediaRecorder(stream, options)
  } catch (e0) {
    console.log('Unable to create MediaRecorder with options Object: ', e0)
    try {
      options = {mimeType: 'video/webm,codecs=vp9'}
      mediaRecorder = new MediaRecorder(stream, options)
    } catch (e1) {
      console.log('Unable to create MediaRecorder with options Object: ', e1)
      try {
        options = 'video/vp8' // Chrome 47
        mediaRecorder = new MediaRecorder(stream, options)
      } catch (e2) {
        console.error('浏览器不支持MediaRecorder \n\n' +
          '请使用火狐浏览器29以上版本, 或者谷歌浏览器47以上版本。 ')
        console.error('Exception while creating MediaRecorder:', e2)
        return
      }
    }
  }
  console.log('Created MediaRecorder', mediaRecorder, 'with options', options)
  mediaRecorder.onerror = handlerError
  mediaRecorder.onstop = download
  mediaRecorder.ondataavailable = handleDataAvailable
  try {
    mediaRecorder.start(100) // collect 100ms of data
  } catch(e) {
    console.error('录制失败:', e.message)
  }
  console.log('MediaRecorder started', mediaRecorder)
}

export function stopRecording() {
  mediaRecorder.stop()
  console.log('Recorded Blobs: ', recordedBlobs)
}

