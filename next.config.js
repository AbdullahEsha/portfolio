/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: false,
  async headers() {
    return ["/resume.pdf", "/cv.pdf"].map((source) => ({
      source,
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=0, must-revalidate",
        },
      ],
    }));
  },
};

module.exports = nextConfig;
