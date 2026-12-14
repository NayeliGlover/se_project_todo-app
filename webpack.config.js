const path = require("path");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  entry: "./pages/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "main.js",
    publicPath: "/dist/",
  },
  target: ["web", "es5"],
  module: {
    rules: [
      {
        test: /\.js$/,
        loader: "babel-loader",
        exclude: /node_modules\/(?!uuid\/)/,
      },
    ],
  },
  plugins: [new CleanWebpackPlugin()],
  mode: "development",
  devServer: {
    static: {
      directory: path.resolve(__dirname),
      watch: {
        ignored: ["**/node_modules/**", "**/.git/**"],
      },
    },
    devMiddleware: {
      publicPath: "/dist/",
    },
    compress: true,
    port: 8080,
    open: true,
    liveReload: true,
    hot: false,
  },
};
