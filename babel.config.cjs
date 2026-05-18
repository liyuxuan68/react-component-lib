/** @type {import('@babel/core').TransformOptions} */
module.exports = {
  presets: [
    ['@babel/preset-env', { bugfixes: true, modules: false }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
}
