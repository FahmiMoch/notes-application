const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: './app/main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
      {
        test: /\.css$/, // Loader untuk CSS
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: 'index.html',
      filename: 'index.html',
    }),
    new MiniCssExtractPlugin({
      filename: './styles/styles.css',
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: path.resolve(__dirname, 'app', 'header-component.js'), to: 'header-component.js' },
        { from: path.resolve(__dirname, 'app', 'note-form.js'), to: 'note-form.js' },
        { from: path.resolve(__dirname, 'app', 'note-data.js'), to: 'note-data.js' },
        { from: path.resolve(__dirname, 'app', 'footer-component.js'), to: 'footer-component.js' },
        { from: path.resolve(__dirname, 'app', 'main.js'), to: 'main.js' },
        { from: path.resolve(__dirname, 'app', 'feedback.js'), to: 'feedback.js' },
        { from: path.resolve(__dirname, 'styles', 'styles.css'), to: './styles/styles.css' },
        { from: path.resolve(__dirname, 'favicon', 'favicon-image.png'), to: 'favicon' },
      ],
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 8080,
    open: true,
    hot: true,
  },
  mode: process.env.NODE_ENV || 'development',
};
