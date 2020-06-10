import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "rollup-plugin-babel";
import postcss from "rollup-plugin-postcss";
import json from "rollup-plugin-json";
import { terser } from "rollup-plugin-terser";
import babelOptions from "./babelOptions";
import url from "postcss-url";
import pkg from "../package.json";

const extensions = [".js", ".ts", ".tsx"];

const plugins = (cssPath, isMin) => [
  resolve({
    extensions
  }),
  babel(babelOptions),
  commonjs({
    include: /node_modules/
  }),
  postcss({
    modules: false, //只有dev-panel使用了less，需要开启模块
    extract: cssPath,
    extensions: [".css"],
    minimize: isMin,

    //css中的图片转为base64格式
    plugins: [
      url({
        url: "inline",
        basePath: "../../public/"
      })
    ]
  }),
  json(),
  isMin && terser({
    compress: {
      drop_console: true,
    },
  })
];

export default [
  {
    input: "src/module.tsx",
    external: ["video.js", "react", "react-dom"],
    output: {
      file: `dist/yunli-vjs-player-with-api.js`,
      format: "umd",
      name: pkg.uimodule,
      fileName: pkg.uimodule,
      globals: {
        "video.js": "videojs",
        react: "React",
        "react-dom": "ReactDOM"
      }
    },
    plugins: plugins("dist/vjs-yunli-skin.css")
  }, {
    input: "src/module.tsx",
    external: ["video.js", "react", "react-dom"],
    output: {
      file: `dist/yunli-vjs-player-with-api-v${pkg.version}.min.js`,
      format: "umd",
      name: pkg.uimodule,
      fileName: pkg.uimodule,
      globals: {
        "video.js": "videojs",
        react: "React",
        "react-dom": "ReactDOM"
      }
    },
    plugins: plugins("dist/vjs-yunli-skin.min.css", true)
  },
  {
    input: "src/module.tsx",
    external: ["video.js", "react", "react-dom"],
    output: {
      file: "esm/index.js",
      format: "esm",
      globals: {
        "video.js": "videojs",
        react: "React",
        "react-dom": "ReactDOM"
      }
    },
    plugins: plugins("esm/vjs-yunli-skin.css")
  }
];
