/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    distDir: 'out',
    basePath: '/portfolio',
    images: {
        unoptimized: true,
    },
}

module.exports = nextConfig