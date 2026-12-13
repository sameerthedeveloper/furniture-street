import type { NextConfig } from "next";

// Concept build: keep every page out of search engines until the shop approves it.
// Photos uploaded from the admin panel live in Supabase Storage now, and in S3 / CloudFront after a move to AWS.
const mediaHost = (() => {
  try {
    return process.env.MEDIA_BASE_URL ? new URL(process.env.MEDIA_BASE_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "*.cloudfront.net" },
      ...(mediaHost ? [{ protocol: "https" as const, hostname: mediaHost }] : []),
    ],
  },
  experimental: {
    // Photo uploads go through a server action. Vercel caps request bodies at 4.5 MB.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
