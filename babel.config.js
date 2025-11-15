// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // SDK 50+ ya incluye expo-router dentro de este preset,
      // y aquí además le decimos que use nativewind para JSX.
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // NADA de "expo-router/babel" aquí, ya es deprecated en SDK 50+
      "react-native-reanimated/plugin", // SIEMPRE al final
    ],
  };
};