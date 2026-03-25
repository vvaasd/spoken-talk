/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  output: 'standalone',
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
