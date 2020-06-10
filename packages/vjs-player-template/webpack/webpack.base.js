const webpack = require('webpack')
const path = require('path')

/*
 * Webpack Plugins
 */
// problem with copy-webpack-plugin
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const utils = require('./utils')
const autoprefixer = require('autoprefixer')
/*
 * Webpack Constants
 */
const htmlOption = require('./options/html')
const babelOption = require('./options/babel')

/*
 * Webpack configuration
 *
 * See: http://webpack.github.io/docs/configuration.html#cli
 */
module.exports = function (options, config) {
  DEBUG = options.env !== 'production';
  return {
    context: path.join(__dirname, '..'),

    entry: {
      'index': config.entry,
    },

    optimization: {
      usedExports: true,
    },
    externals: {
      "react": "React",
      "react-dom": "ReactDOM",
      "@yl/dataq-ui": "dataqUi",
    },
    /*
     * Options affecting the resolving of modules.
     *
     * See: http://webpack.github.io/docs/configuration.html#resolve
     */
    resolve: {

      extensions: ['.jsx', '.js', '.css', '.scss', '.json', '.ts', '.tsx'],

      alias: {
        '@': utils.root('src'),
        '~': utils.root('node_modules'),
      },

      // An array of directory names to be resolved to the current directory
      modules: [utils.root('src'), 'node_modules'],

    },

    /*
     * Options affecting the normal modules.
     *
     * See: http://webpack.github.io/docs/configuration.html#module
     */
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        {
          test: /\.jsx?$/,
          exclude: /(node_modules|bower_components)/,
          use: {
            loader: "babel-loader",
            options: babelOption,
          }
        },
        // {
        //   test: /\.css$/,
        //   loader: ExtractTextPlugin.extract({use:'css-loader'})
        // },
        // {
        //   test: /\.scss$/,
        //   loaders: ExtractTextPlugin.extract({use:'css-loader?url=false!sass-loader?url=false'})
        // },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader']
        },
        {
          test: /\.scss$/,
          use: [
            DEBUG ? 'style-loader' : {
              loader: MiniCssExtractPlugin.loader,
              options: {
                // you can specify a publicPath here
                // by default it uses publicPath in webpackOptions.output
                // publicPath: path.resolve(__dirname, '../src'),
                // hmr: process.env.NODE_ENV === 'development',
              },
            },
            'css-loader?url=false',
            'sass-loader',
          ],
        },

        {
          test: /\.html/,
          loader: 'raw!html-minify',
          exclude: [utils.root('src/' + config.index)],
          include: [
            path.resolve(__dirname, '../src'),
          ]
        },
        {
          test: /\.less$/,
          oneOf: [
            {
              exclude: /antd/ ,
              use: [
                'style-loader',
                'css-loader?modules',
                'less-loader'
              ]
            },
            {
              include: /antd/ ,
              use: [
                DEBUG ? 'style-loader' : {
                  loader: MiniCssExtractPlugin.loader,
                  options: {
                    // you can specify a publicPath here
                    // by default it uses publicPath in webpackOptions.output
                    //publicPath: path.resolve(__dirname, '../build'),
                    // hmr: process.env.NODE_ENV === 'development',
                  },
                },
                'css-loader',
                {
                  loader: 'postcss-loader',
                  options: {
                    ident: 'postcss', // https://webpack.js.org/guides/migrating/#complex-options
                    plugins: () => [
                      require('postcss-flexbugs-fixes'),
                      autoprefixer({
                        /*
                        browsers: [
                          '>1%',
                          'last 4 versions',
                          'Firefox ESR',
                          'not ie < 9', // React doesn't support IE8 anyway
                        ],
                        */
                        flexbox: 'no-2009',
                      }),
                    ],
                  },
                },
                {
                  loader: 'less-loader',
                  options: {
                    javascriptEnabled: true,
                    modifyVars: {
                      /*
                      'primary-color': '#18CAF8',
                      'link-color': '#75DFFB',
                      */
                     'hack': `true; @import "${utils.root('src')}/assets/theme.less";`,
                    },
                  },
                },
              ]
            }
          ]

        },
        //{ test: /\.(jpg|jpeg|png|svg|gif|woff|woff2|otf|ttf|eot)$/, use: 'ignore-loader'},
        {
          test: /\.(woff|woff2|otf|ttf|eot)$/,
          use: [
            {
              loader: 'file-loader',
              options: {
                outputPath: 'assets/fonts',
              },
            },
          ],
        },
        /*
        {
          test: /\.(jpg|jpeg|png|svg|gif)$/,
          use: [
            {
              loader: 'file-loader',
              options: {
                context: path.join(__dirname, '../src'),
                publickPath: './yzassets',
                outputPath: 'assets/images',
              },
            },
          ],
        }
         */
      ]
    },

    /*
     * Add additional plugins to the compiler.
     *
     * See: http://webpack.github.io/docs/configuration.html#plugins
     */
    plugins: [
      new MiniCssExtractPlugin({
        filename: '[name].[hash].css',
      }),

      new webpack.IgnorePlugin({
        //contextRegExp: /src\/assets\/images/,
        /*
        checkContext (context) {
          // console.log('IgnorePlugin context', context, /src\/yzbox\/styles/.test(context))
          const reg_1 = /src\/yzbox\/styles/
          const reg_2 = /src\/components/
          //return reg_1.test(context) || reg_2.test(context)
          return true
        },
        */
        // resourceRegExp: /\.(jpg|jpeg|png|svg|gif)$/,
        checkResource(resource, context) {
          // console.log('IgnorePlugin resource', resource, /\.(jpg|jpeg|png|svg|gif)$/.test(resource))
          return /\.(jpg|jpeg|png|svg|gif)$/.test(resource)
        },
      }),



      /*
       * Plugin: HtmlWebpackPlugin
       * Description: Simplifies creation of HTML files to serve your webpack bundles.
       * This is especially useful for webpack bundles that include a hash in the filename
       * which changes every compilation.
       *
       * See: https://github.com/ampedandwired/html-webpack-plugin
       */
      new HtmlWebpackPlugin(htmlOption(config.index)),


    ],

    /*
     * Include polyfills or mocks for various node stuff
     * Description: Node configuration
     *
     * See: https://webpack.github.io/docs/configuration.html#node
     */
    node: {
      global: true,
      crypto: 'empty',
      process: true,
      // module: false,
      clearImmediate: false,
      setImmediate: false
    }

  };
}
