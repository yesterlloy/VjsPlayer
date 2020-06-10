import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import babel from 'rollup-plugin-babel'
import postcss from 'rollup-plugin-postcss'
import json from 'rollup-plugin-json'
import { terser } from 'rollup-plugin-terser'
import babelOptions from './babelOptions'
import url from 'postcss-url'
import pkg from '../package.json'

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
    },
  }),
]

export default [{
  input: 'src/module/index.ts',
  external: ['video.js'],
  output: {
    file: `dist/yunli-vjs-player.js`,
    format: 'umd',
    name: pkg.uimodule,
    fileName: pkg.uimodule,
    sourcemap: false,
    globals: {
      'video.js': 'videojs',
    },
  },
  plugins: plugins('dist/yunli-vjs-skin.css'),
}, {
  input: 'src/module/index.ts',
  external: ['video.js'],
  output: {
    file: `dist/yunli-vjs-player-v${pkg.version}.min.js`,
    format: 'umd',
    name: pkg.uimodule,
    fileName: pkg.uimodule,
    sourcemap: false,
    globals: {
      'video.js': 'videojs',
    },
  },
  plugins: plugins('dist/yunli-vjs-skin.min.css', true),
}, {
    input: 'src/module/index.ts',
    external: ['video.js'],
    output: {
      file: `esm/index.js`,
      format: 'esm',
      globals: {
        'video.js': 'videojs',
      },
    },
    plugins: plugins('esm/yunli-vjs-skin.css'),
  }]
