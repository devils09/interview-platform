const withImages = require('next-images');
const withMonacoEditor = require('next-monaco-editor');

module.exports = withImages(withMonacoEditor({
  webpack: (config, { isServer }) => {
    // Add Monaco editor configuration
    config.module.rules.push({
      test: /\.css$/,
      use: 'style-loader!css-loader',
    });

    // Add additional configurations as needed
    if (isServer) {
      // Server-specific settings
    }
    return config;
  },
  images: {
    domains: ['example.com'], // Replace with your allowed domains for image optimization
  },
}));
