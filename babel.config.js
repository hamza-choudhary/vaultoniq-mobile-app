module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    'module:react-native-dotenv',
    [
      'module-resolver',
      {
        extensions: [
          '.ios.js',
          '.android.js',
          '.ios.jsx',
          '.android.jsx',
          '.js',
          '.jsx',
          '.json',
          '.ts',
          '.tsx',
        ],
        root: ['./src'],
        alias: {
          '@assets': './src/assets',
          '@services': './src/services',
          '@utils': './src/utils',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@common': './src/common',
          '@helpers': './src/helpers',
          '@constants': './src/constants',
          '@contexts': './src/contexts',
          '@api': './src/api',
          '@actionTypes': './src/actionTypes',
        },
      },
    ],
  ],
};
