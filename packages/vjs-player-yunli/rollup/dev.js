import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import babel from 'rollup-plugin-babel'
import postcss from 'rollup-plugin-postcss'
import serve from 'rollup-plugin-serve-proxy'
import livereload from 'rollup-plugin-livereload'
import json from 'rollup-plugin-json'
import babelOptions from './babelOptions'
import pkg from '../package.json'

const extensions = ['.js', '.ts', '.tsx']

export default {
  input: 'src/index.tsx',
  external: ['video.js', 'videojs-flvjs', 'react-dom', 'react'],
  output: {
    file: 'public/index.js',
    format: 'umd',
    name: pkg.uimodule,
    fileName: pkg.uimodule,
    globals: {
      'video.js': 'videojs',
      'videojs-flvjs': 'Flvjs',
      'react': 'React',
      'react-dom': 'ReactDOM',
    }
  },
  plugins: [
    resolve({
      extensions,
    }),
    babel(babelOptions),
    commonjs({
      include: /node_modules/,
    }),
    postcss({
      modules: false, 
      extract: 'public/index.css',
      extensions: ['.css', '.less', '.scss'],
      use: [['less', { javascriptEnabled: true }], ['sass', {}]],
      minimize: false,
    }),
    json(),

    serve({
      host: 'localhost',
      port: 3001,
      open: false,
      verbose: true,
      contentBase: ['public'],
      proxy: {
        changeOrigin: true,
        ylv: 'http://192.168.1.105:8060'
      }, 
    }),
    livereload({
      watch: ['public', 'src', 'rollup'],
    }),
  ],
}
