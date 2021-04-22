export default {
  extensions: ['.js', '.ts', '.tsx'],
  exclude: /node_modules/,
  babelrc: false,
  runtimeHelpers: true,
  presets: [
    '@babel/preset-env',
  ],
  plugins: [
    'react-require',
    '@babel/plugin-syntax-dynamic-import',
    '@babel/plugin-proposal-class-properties',
    [
      '@babel/plugin-proposal-object-rest-spread',
      {
        useBuiltIns: true,
      },
    ],
  ],
}
