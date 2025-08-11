// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   async redirects() {
//     return [
//         {
//           source: "/account",
//           destination: "http://localhost:3001/account",
//           permanent: false,
//           basePath:false,


//         },
//         {
//           source: "/account/:path*",
//           destination: "http://localhost:3001/account/:path*",
//           permanent: false,
//           basePath:false,

//         },
//         {
//           source: "/tech",
//           destination: "http://localhost:3002/tech",
//           permanent: false,
//           basePath:false,
//         },
//         {
//           source: "/tech/:path*",
//           destination: "http://localhost:3002/tech/:path*",
//           permanent: false,
//           basePath:false,

//         },
//       ]
//   },
// };

// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  async rewrites() {
    return [
      {
        source: "/account",
        destination: "http://localhost:3001/account/",
      },
      {
        source: "/account/:path*",
        destination: "http://localhost:3001/account/:path*",
      },
      {
        source: "/tech",
        destination: "http://localhost:3002/tech/",
      },
      {
        source: "/tech/:path*",
        destination: "http://localhost:3002/tech/:path*",
      },
    ];
  },
};
module.exports = nextConfig;

// Shell App next.config.js
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   assetPrefix: process.env.ASSET_PREFIX || '', // Allows override in dev
// };

// module.exports = nextConfig;
