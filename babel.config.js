const presets = [
  [
    "@babel/preset-env",
    {
      targets: "defaults, IE 11, not dead",
    },
  ],
];

const plugins = [
  [
    "polyfill-corejs3",
    {
      method: "entry-global",
      version: "3",
    },
  ],
];

module.exports = { presets, plugins };
