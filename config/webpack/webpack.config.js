const path = require('node:path');
const { generateWebpackConfig } = require('shakapacker');
const { EnvironmentPlugin } = require('webpack');

const config = generateWebpackConfig();

// React UJS declares React as a dependency. Render app components with the same React instance.
config.resolve.alias = {
  ...config.resolve.alias,
  react: path.dirname(require.resolve('react/package.json')),
  'react-dom': path.dirname(require.resolve('react-dom/package.json')),
};

config.optimization.splitChunks = false;
config.optimization.runtimeChunk = false;
config.plugins.push(new EnvironmentPlugin({ SENTRY_JS_DSN: '', RELEASE: null }));

module.exports = config;
