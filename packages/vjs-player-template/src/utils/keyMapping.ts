/**
 *
 * @param mapping object 字段映射 key为系统内字段，value为外部字段
 *
 * @param params 需要映射的内容
 *
 * @param direction 数据进入系统(get获取数据)还是数据走出系统(保存数据)
 *
 * @return func
 *
 *
 */
import _ from 'lodash'

const keyMapping = (mapping: any = {}) => {
  return (params: object | object[], direction: 'in' | 'out') => {
    params = _.cloneDeep(params)
    let returnVal: any = null

    //键值倒置
    if (direction === 'in') {
      mapping = _.invert(mapping)
    }

    if (Array.isArray(params)) {
      returnVal = []
      params.forEach(obj => {
        let tmp = {}
        _.keys(obj).forEach((k: string) => {
          tmp[mapping[k] || k] = obj[k] //如果没有映射，使用原来的key
        })
        returnVal.push(tmp)
      })
    } else {
      let tmp = {}
      _.keys(params).forEach((k: string) => {
        tmp[mapping[k] || k] = params[k] //如果没有映射，使用原来的key
      })
      returnVal = tmp
    }

    return returnVal
  }
}

export default keyMapping
