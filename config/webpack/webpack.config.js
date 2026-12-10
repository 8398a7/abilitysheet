const { generateWebpackConfig } = require('shakapacker');
const { EnvironmentPlugin } = require('webpack');

const config = generateWebpackConfig();

config.optimization.splitChunks = false;
config.optimization.runtimeChunk = false;
config.plugins.push(new EnvironmentPlugin({ SENTRY_JS_DSN: '', RELEASE: null }));

module.exports = config;
