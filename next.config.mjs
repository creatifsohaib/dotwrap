/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage route reads home/index.html at runtime; make sure Vercel ships it with the function.
  outputFileTracingIncludes: { '/': ['./home/**/*'] },
};

export default nextConfig;
