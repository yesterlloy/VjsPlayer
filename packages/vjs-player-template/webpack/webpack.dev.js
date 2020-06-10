const path = require("path");
const webpackMerge = require("webpack-merge"); // used to merge webpack configs
const commonConfig = require("./webpack.base"); // the settings that are common to prod and dev
const config = require("./config.dev");
const utils = require("./utils");
/**
 * Webpack Plugins
 */
const DefinePlugin = require("webpack/lib/DefinePlugin");
const NamedModulesPlugin = require("webpack/lib/NamedModulesPlugin");
const WriteFilePlugin = require("write-file-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

/**
 * Webpack Constants
 */
const ENV = (process.env.ENV = process.env.NODE_ENV = "development");
const mock = (process.env.MOCK = process.env.MOCK = config.mock);

/**
 * Webpack configuration
 *
 * See: http://webpack.github.io/docs/configuration.html#cli
 */
module.exports = function(options) {
  let webpackConfig = webpackMerge(commonConfig({ env: ENV }, config), {
    mode: "development",

    /**
     * Developer tool to enhance debugging
     *
     * See: http://webpack.github.io/docs/configuration.html#devtool
     * See: https://github.com/webpack/docs/wiki/build-performance#sourcemaps
     */
    devtool: "cheap-module-source-map",

    /**
     * Options affecting the output of the compilation.
     *
     * See: http://webpack.github.io/docs/configuration.html#output
     */
    output: {
      /**
       * The output directory as absolute path (required).
       *
       * See: http://webpack.github.io/docs/configuration.html#output-path
       */
      path: utils.root(config.outDir || "dist"),

      publicPath: "/",

      /**
       * Specifies the name of each output file on disk.
       * IMPORTANT: You must not specify an absolute path here!
       *
       * See: http://webpack.github.io/docs/configuration.html#output-filename
       */
      filename: "[name].bundle.js",

      /**
       * The filename of the SourceMaps for the JavaScript files.
       * They are inside the output.path directory.
       *
       * See: http://webpack.github.io/docs/configuration.html#output-sourcemapfilename
       */
      sourceMapFilename: "[name].map",

      /** The filename of non-entry chunks as relative path
       * inside the output.path directory.
       *
       * See: http://webpack.github.io/docs/configuration.html#output-chunkfilename
       */
      chunkFilename: "[id].chunk.js",

      library: "ac_[name]",
      libraryTarget: "var"
    },

    plugins: [
      // 在webpack-dev-server中使用copy-webpack-plugin,需要先引入write-file-plugin
      /*
      new WriteFilePlugin(),
      new CopyWebpackPlugin([
        {
          from: 'public/assets/*',
          to: utils.root('.tmp/assets/'),
        }
      ]),
      */

      /**
       * Plugin: DefinePlugin
       * Description: Define free variables.
       * Useful for having development builds with debug logging or adding global constants.
       *
       * Environment helpers
       *
       * See: https://webpack.github.io/docs/list-of-plugins.html#defineplugin
       */
      // NOTE: when adding more properties, make sure you include them in custom-typings.d.ts
      new DefinePlugin({
        HMR: config.hot,
        DEBUG: JSON.stringify(true),
        TARGET: JSON.stringify("sim"),
        "process.env": {
          NODE_ENV: JSON.stringify(ENV),
          HMR: config.hot,
          APP: JSON.stringify(config.app),
          MOCK: mock
        }
      }),

      /**
       * Plugin: NamedModulesPlugin (experimental)
       * Description: Uses file names as module name.
       *
       * See: https://github.com/webpack/webpack/commit/a04ffb928365b19feb75087c63f13cadfc08e1eb
       */
      new NamedModulesPlugin()
    ],

    /**
     * Webpack Development Server configuration
     * Description: The webpack-dev-server is a little node.js Express server.
     * The server emits information about the compilation state to the client,
     * which reacts to those events.
     *
     * See: https://webpack.github.io/docs/webpack-dev-server.html
     */
    devServer: {
      port: config.port || "8080",
      host: config.host || "localhost",
      historyApiFallback: {
        index: config.index
      },
      watchOptions: {
        aggregateTimeout: 300,
        poll: 1000
      },

      // 配置联调环
      proxy: {
        "/ylv": {
          target: "http://192.168.1.102:8060"
          //target: 'http://mid-dev.player.com'
        },
        "/video": {
          target: "http://192.168.1.102:8080"
        }
      },
      index: config.outIndex,
      contentBase: [utils.root("src"), utils.root("public")]
    },

    /*
     * Include polyfills or mocks for various node stuff
     * Description: Node configuration
     *
     * See: https://webpack.github.io/docs/configuration.html#node
     */
    node: {
      global: true,
      crypto: "empty",
      process: true,
      module: false,
      clearImmediate: false,
      setImmediate: false
    }
  });
  //console.log('webpackConfig', JSON.stringify(webpackConfig))
  return webpackConfig;
};
