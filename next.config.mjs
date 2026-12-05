/** @type {import('next').NextConfig} */
const nextConfig = {
  // patnir.com now points people to foundingengineer.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://foundingengineer.com",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
