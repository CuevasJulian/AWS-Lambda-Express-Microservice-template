const path = require('path');
const nodeExternals = require('webpack-node-externals');

module.exports = (env, argv) => {
  return {
    entry: './handler.ts', // tu entrypoint
    target: 'node', // porque es backend Node
    externals: [nodeExternals()], // excluye node_modules
    module: {
      rules: [
        {
          test: /\.ts$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
      ],
    },
    resolve: {
      extensions: ['.ts', '.js'],
      alias: {
        '@utils': path.resolve(__dirname, 'src/utils/'),
        '@graphql': path.resolve(__dirname, 'src/graphql/'),
        '@middleware': path.resolve(__dirname, 'src/middleware/'),
        '@services': path.resolve(__dirname, 'src/services/'),
        '@models': path.resolve(__dirname, 'src/models/'),
      },
    },
    output: {
      libraryTarget: 'commonjs2',
      filename: 'handler.js',
      path: path.resolve(__dirname, 'build'),
    },
  };
};
