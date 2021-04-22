import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import babel from 'rollup-plugin-babel'
import postcss from 'rollup-plugin-postcss'
import json from 'rollup-plugin-json'
import { terser } from 'rollup-plugin-terser'
import babelOptions from './babelOptions'
import url from 'postcss-url'
import pkg from '../package.json'
import _ from 'lodash'
import fs from 'fs'
import copy from 'rollup-plugin-copy'
import path from 'path'

const compiledLicense = _.template(fs.readFileSync('./license-header.txt', 'utf8'));
const bannerData = _.pick(pkg, ['version', 'copyright']);
const banner = compiledLicense(Object.assign({includesVtt: true}, bannerData));


const extensions = ['.js', '.ts', '.tsx']

const plugins = (cssName, isMin = false) => [
  resolve({
    extensions,
  }),
  babel(babelOptions),
  commonjs({
    include: /node_modules/,
  }),
  postcss({
    modules: false, //只有dev-panel使用了less，需要开启模块
    extract: cssName,
    extensions: ['.css', '.less', '.scss'],
    use: [['less', { javascriptEnabled: true }], ['sass', {}]],
    minimize: isMin,

    //css中的图片转为base64格式
    plugins: [url({
      url: 'inline',
      basePath: '../../public/',
    })]
  }),
  json(),
  isMin && terser({
    compress: {
      drop_console: true,
      drop_debugger: true,
    },
  }),
  isMin && copy({

  }),
]

const entry = 'src/plugin.js'

export default [{
  input: entry,
  external: ['video.js'],
  output: {
    file: `dist/videojs-hls-hevc.js`,
    format: 'umd',
    name: pkg.uimodule,
    fileName: pkg.uimodule,
    sourcemap: false,
    banner,
    globals: {
      'video.js': 'videojs',
    },
  },
  plugins: plugins('dist/yunli-vjs-skin.css'),
}, {
  input: entry,
  external: ['video.js'],
  output: {
    file: `dist/videojs-hls-hevc-v${pkg.version}.min.js`,
    format: 'umd',
    name: pkg.uimodule,
    fileName: pkg.uimodule,
    sourcemap: false,
    banner,
    globals: {
      'video.js': 'videojs',
    },
  },
  plugins: plugins('dist/yunli-vjs-skin.min.css', true),
}, {
    input: entry,
    external: ['video.js'],
    output: {
      file: `dist/videojs-hls-hevc.esm.js`,
      format: 'esm',
      banner,
      globals: {
        'video.js': 'videojs',
      },
    },
    plugins: plugins('esm/yunli-vjs-skin.css'),
  }]
