// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
let config = getDefaultConfig(__dirname);

// Alias para que Metro use la build ES6 de tslib (arregla el __extends undefined)
const ALIASES = {
  tslib: require.resolve("tslib/tslib.es6.js"),
};

config = {
  ...config,
  resolver: {
    ...config.resolver,
    resolveRequest(context, moduleName, platform) {
      const mapped = ALIASES[moduleName] ?? moduleName;
      return context.resolveRequest(context, mapped, platform);
    },
  },
};

// Integrar NativeWind (Tailwind RN)
module.exports = withNativeWind(config, { input: "./global.css" });
