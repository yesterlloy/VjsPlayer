module.exports = {
  presets: [
    ['@babel/preset-env', {
      loose: true,
      targets: "> 0.25%, not dead",
    }],
    ['@babel/preset-typescript', {
      isTSX: true,
      allExtensions: true,
    }],
    '@babel/preset-react',
  ],
  plugins: [
    '@babel/plugin-proposal-export-default-from',
    '@babel/plugin-proposal-export-namespace-from',
    '@babel/plugin-proposal-object-rest-spread',
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-class-properties', { loose: true }],
    '@babel/plugin-syntax-dynamic-import',
  ]
}
