/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Настройка для нового сборщика Turbopack
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

module.exports = nextConfig;
