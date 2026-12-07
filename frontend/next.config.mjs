/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    formats: ['image/webp'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/images/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5000',
        pathname: '/images/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.onrender.com',
        pathname: '/images/uploads/**',
      }
    ],
  },
  async rewrites() {
    const defaultBackendUrl =
      process.env.NODE_ENV === 'production'
        ? 'https://pinterest-ejs-clone.onrender.com'
        : 'http://localhost:5000';
    const rawApiUrl = (
      process.env.BACKEND_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      defaultBackendUrl
    ).replace(/\/+$/, '');
    const API_URL = /^https?:\/\//i.test(rawApiUrl) ? rawApiUrl : `https://${rawApiUrl}`;
    return [
      {
        source: '/api/:path*',
        destination: `${API_URL}/api/:path*`, // Proxy to Backend
      },
      {
        source: '/auth/me',
        destination: `${API_URL}/auth/me`, // Proxy to Backend auth
      },
      {
        source: '/images/uploads/:path*',
        destination: `${API_URL}/images/uploads/:path*`, // Proxy only legacy uploaded images
      }
    ];
  },
};

export default nextConfig;
