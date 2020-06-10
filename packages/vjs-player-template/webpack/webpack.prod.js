const utils = require("./utils");
const webpackMerge = require("webpack-merge"); // used to merge webpack configs
const commonConfig = require("./webpack.base"); // the settings that are common to prod and dev
const config = require("./config.prod");

/**
 * Webpack Plugins
 */
const DefinePlugin = require("webpack/lib/DefinePlugin");
const BundleAnalyzerPlugin = require("webpack-bundle-analyzer")
  .BundleAnalyzerPlugin;
const TerserJSPlugin = require("terser-webpack-plugin");
const OptimizeCSSAssetsPlugin = require("optimize-css-assets-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");

/**
 * Webpack Constants
 */
const ENV = (process.env.NODE_ENV = process.env.ENV = "production");

module.exports = function(env) {
  var webpackConfig = webpackMerge(commonConfig({ env: ENV }, config), {
    externals: {
      react: "React",
      "react-dom": "ReactDOM",
      antd: "antd",
      "@yl/ui-platform-sdk": "UIPlatform",
      "@yl/ui-dev-panel": "DevPanel"
    },
    mode: "production",
    optimization: {
      splitChunks: {
        cacheGroups: {
          styles: {
            name: "main",
            test: /\.(css|sass|scss)$/,
            chunks: "all",
            enforce: true
          }
        }
      },
      minimizer: [
        /**
         * https://github.com/terser/terser#compress-options
         */
        new TerserJSPlugin({
          terserOptions: {
            ecma: 6,
            compress: {
              drop_console: true
            },
            output: {
              comments: false,
              beautify: false
            }
          }
        }),

        // minify css
        new OptimizeCSSAssetsPlugin({})
      ]
    },
    /**
     * Developer tool to enhance debugging
     *
     * See: http://webpack.github.io/docs/configuration.html#devtool
     * See: https://github.com/webpack/docs/wiki/build-performance#sourcemaps
     */
    devtool: "source-map",

    /**
     * Options affecting the output of the compilation.
     *
     * See: http://webpack.github.io/docs/configuration.html#output
     */
    output: {
      // publicPath: '/back',
      /**
       * The output directory as absolute path (required).
       *
       * See: http://webpack.github.io/docs/configuration.html#output-path
       */
      path: utils.root(config.outDir || "build"),
      publicPath: "./",

      /**
       * Specifies the name of each output file on disk.
       * IMPORTANT: You must not specify an absolute path here!
       *
       * See: http://webpack.github.io/docs/configuration.html#output-filename
       */
      filename: "[name].[chunkhash].bundle.js",

      /**
       * The filename of the SourceMaps for the JavaScript files.
       * They are inside the output.path directory.
       *
       * See: http://webpack.github.io/docs/configuration.html#output-sourcemapfilename
       */
      sourceMapFilename: "[name].[chunkhash].bundle.map",

      /**
       * The filename of non-entry chunks as relative path
       * inside the output.path directory.
       *
       * See: http://webpack.github.io/docs/configuration.html#output-chunkfilename
       */
      chunkFilename: "[id].[chunkhash].chunk.js"
    },

    /**
     * Add additional plugins to the compiler.
     *
     * See: http://webpack.github.io/docs/configuration.html#plugins
     */
    plugins: [
      /**
       * Plugin: DefinePlugin
       * Description: Define free variables.
       * Useful for having development builds with debug logging or adding global constants.
       *
       * Environment utils
       *
       * See: https://webpack.github.io/docs/list-of-plugins.html#defineplugin
       */
      // NOTE: when adding more properties make sure you include them in custom-typings.d.ts
      new DefinePlugin({
        ENV: JSON.stringify(ENV),
        TARGET: JSON.stringify("machine"),
        "process.env": {
          ENV: JSON.stringify(ENV),
          NODE_ENV: JSON.stringify(ENV),
          APP: JSON.stringify(config.app)
        }
      }),

      new CopyPlugin([
        {
          from: utils.root("public/assets"),
          to: utils.root("build/assets")
        }
      ]),

      /**
       * Plugin LoaderOptionsPlugin (experimental)
       *
       * See: https://gist.github.com/sokra/27b24881210b56bbaff7
       */

      new BundleAnalyzerPlugin({
        analyzerMode: "static",
        generateStatsFile: false,
        openAnalyzer: false
      })
    ],

    /*
     * Include polyfills or mocks for various node stuff
     * Description: Node configuration
     *
     * See: https://webpack.github.io/docs/configuration.html#node
     */
    node: {
      global: true,
      crypto: "empty",
      process: false,
      // module: false,
      clearImmediate: false,
      setImmediate: false
    }
  });
  return webpackConfig;
};
