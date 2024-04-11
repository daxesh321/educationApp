module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        extensions: [
          '.ios.ts',
          '.android.ts',
          '.ts',
          '.ios.tsx',
          '.android.tsx',
          '.tsx',
          '.jsx',
          '.js',
          '.json',
        ],
        alias: {
          '@shared': './src/shared',
          '@components': './src/shared/components',
          '@constant': './src/shared/constant',
          '@theme': './src/shared/theme',
          '@fonts': './src/shared/theme/fonts',
          '@colors': './src/shared/theme/colors',
          '@theme': './src/shared/theme',
          '@services': './src/services',
          '@screens': './src/screens',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@navigation': './src/navigation',
          '@redux': './src/redux',
          '@appState': './src/redux/appState',
        },
      },
    ],
  ],
};
