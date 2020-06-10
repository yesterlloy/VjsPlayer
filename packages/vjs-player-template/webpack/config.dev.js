const root = require('./utils').root

var config = {
  entry: root('src/main.tsx'),
  index: root('public/index.html'),
  outputDir: root('dist'),
  filename: '[name].bundle.[hash].js',
  hot: true,
  mock: true,
  app: {
    apiRoot: '/api/uistyle/',
    modelingRoot: '/api/modeling/',
  },
  port: 8000,
}

module.exports = config
