const utils = require('../utils')

module.exports = function (index) {
  return {
    template: index || utils.root('public/index.html'),
    title: 'UI配置平台',
    description: 'UI配置平台',
    baseUrl: '/',
    chunksSortMode: 'dependency',
    inject: 'body',
    meta: {
      viewport: 'width=device-width, initial-scale=1, shrink-to-fit=no',
    }
  }
}
