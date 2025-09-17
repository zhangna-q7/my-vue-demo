const { defineConfig } = require('@vue/cli-service')
const CompressionWebpackPlugin = require('compression-webpack-plugin')

module.exports = defineConfig({
  transpileDependencies: true,
  productionSourceMap: false,
  configureWebpack: config => {
    const isProd = process.env.NODE_ENV === 'production'

    const plugins = []
    if (isProd) {
      plugins.push(
        new CompressionWebpackPlugin({
          filename: '[path][base].gz',
          algorithm: 'gzip',
          test: /\.(js|css|html|svg)$/i,
          threshold: 10240,
          minRatio: 0.8
        })
      )
    }

    return {
      plugins,
      optimization: {
        splitChunks: {
          chunks: 'all',
          maxInitialRequests: 10,
          cacheGroups: {
            vendors: {
              test: /[\\/]node_modules[\\/]/,
              name: 'chunk-vendors',
              chunks: 'all'
            }
          }
        },
        minimize: isProd,
      }
    }
  },
  chainWebpack: config => {
    // remove console in production
    if (process.env.NODE_ENV === 'production') {
      config.optimization.minimizer('terser').tap(args => {
        args[0].terserOptions.compress.drop_console = true
        args[0].terserOptions.compress.drop_debugger = true
        return args
      })
    }
  }
})
