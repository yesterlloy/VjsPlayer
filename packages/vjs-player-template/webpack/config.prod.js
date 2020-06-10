const root = require('./utils').root

var config = {
  entry: root('src/main.tsx'),
  index: root('public/deploy.html'),
  app: {
    //apiRoot: 'http://172.30.1.143:9930/',
    apiRoot: '/api/uistyle/',
    modelingRoot: '/api/modeling/',
  },
}
module.exports = config
