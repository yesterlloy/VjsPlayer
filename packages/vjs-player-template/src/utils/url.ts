export const parseUrl = (url: string) => {
  let obj = {}
  url.replace(/[\?&]?(\w+)=(\w+)&?/g, function(
    match?: any,
    key?: any,
    value?: any
  ): any {
    obj[key] = value
    console.log('match', match, key, value)
  })
  return obj
}
