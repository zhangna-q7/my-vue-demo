const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  // 仅转译必要依赖，避免整包转译带来的体积与构建时间开销
  transpileDependencies: [],
  productionSourceMap: false,
  parallel: true,
  configureWebpack: config => {
    if (process.env.NODE_ENV === 'production') {
      config.optimization = config.optimization || {}
      config.optimization.runtimeChunk = 'single'
      config.optimization.splitChunks = {
        chunks: 'all',
        minSize: 20000,
        maxAsyncRequests: 30,
        maxInitialRequests: 10,
        automaticNameDelimiter: '.',
        cacheGroups: {
          vue: {
            test: /[\\/]node_modules[\\/](vue|@vue)[\\/]/,
            name: 'vendor.vue',
            priority: 20,
            chunks: 'all'
          },
          capacitor: {
            test: /[\\/]node_modules[\\/]@capacitor[\\/]/,
            name: 'vendor.capacitor',
            priority: 15,
            chunks: 'all'
          },
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendor',
            priority: 10,
            chunks: 'all'
          }
        }
      }
    }
  },
  chainWebpack: config => {
    // 关闭预取/预加载，减少首屏无关请求（移动端更友好）
    config.plugins.delete('prefetch')
    config.plugins.delete('preload')

    if (process.env.NODE_ENV === 'production') {
      // 移除生产环境中的 console/debugger，进一步缩减包体积
      config.optimization.minimizer('terser').tap(args => {
        const opts = args[0] || {}
        opts.terserOptions = opts.terserOptions || {}
        opts.terserOptions.compress = Object.assign({}, opts.terserOptions.compress, {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log']
        })
        return [opts]
      })
    }
  }
})
