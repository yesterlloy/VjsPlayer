export const randomStr = (n: number = 16) => {
  let charts = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(
    ''
  )
  let arr: string[] = []
  for (let i = 0; i < n; i++) {
    let key = Math.floor(Math.random() * charts.length)
    arr.push(charts[key])
  }
  return arr.join('')
}
