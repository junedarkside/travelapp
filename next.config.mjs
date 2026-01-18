/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'www.travelzeed.com',
                pathname: '/**',
                port: '',
                search: '',
            },
        ],
    },
};

export default nextConfig;
