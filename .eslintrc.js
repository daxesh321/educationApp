module.exports = {
  "env": {
    "es6": true,
    "node": true,
    "react-native/react-native": true
  },
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-native/all"
  ],
  "parser": "babel-eslint",
  "parserOptions": {
    "ecmaFeatures": {
      "jsx": true
    },
    "ecmaVersion": 2021,
    "sourceType": "module"
  },
  "plugins": [
    "react",
    "react-native"
  ],
  "rules": {
    "react/prop-types": "off", // Disable prop-types validation (optional)
    "react-native/no-color-literals": "off", // Allow color literals in styles (optional)
    "react-native/no-raw-text": "error" // Enforce using <Text> component for text elements
  }
}
