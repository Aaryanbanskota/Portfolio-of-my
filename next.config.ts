import type { NextConfig } from "next"

const isStaticExport =
  process.env.CF_PAGES === "1" || process.env.STATIC_EXPORT === "1"

const acceptsMarkdown = {
  type: "header" as const,
  key: "accept",
  value: "(?<accept>.*text/markdown.*)",
}

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const } : {}),
  env: {
    BUILD_TIMESTAMP: new Date().toISOString(),
  },
  reactStrictMode: true,
  typedRoutes: true,
  transpilePackages: ["next-mdx-remote"],
  allowedDevOrigins: ["localhost", "127.0.0.1"],
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["@hugeicons/react", "@hugeicons/core-free-icons"],
    agentUpgrade: "latest",
  },
  images: {
    ...(isStaticExport ? { unoptimized: true } : {}),
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
    ],
    qualities: [75, 100],
  },
  compiler:
    process.env.NODE_ENV === "production"
      ? {
          removeConsole: {
            exclude: ["error"],
          },
        }
      : undefined,
  ...(isStaticExport
    ? {}
    : {
        async redirects() {
          return [
            {
              source: "/llms-full.txt",
              destination: "/llms.txt",
              permanent: true,
            },
            {
              source: "/:doc(awards|certifications).md",
              destination: "/recognition.md",
              permanent: true,
            },
            {
              source: "/blog/:slug.mdx",
              destination: "/blog/:slug.md",
              permanent: true,
            },
          ]
        },
        async rewrites() {
          return {
            beforeFiles: [
              {
                source: "/blog/:slug.md",
                destination: "/doc.md/:slug",
              },
              {
                source: "/blog/:slug",
                destination: "/doc.md/:slug",
                has: [acceptsMarkdown],
              },
              {
                source: "/index.md",
                destination: "/llms.txt",
              },
              {
                source: "/",
                destination: "/llms.txt",
                has: [acceptsMarkdown],
              },
            ],
            afterFiles: [
              {
                source: "/rss",
                destination: "/blog/rss",
              },
            ],
            fallback: [
              {
                source: "/doc.md/:slug",
                destination: "/not-found.md",
              },
              {
                source: "/:path*",
                destination: "/not-found.md",
                has: [acceptsMarkdown],
              },
            ],
          }
        },
      }),
}

export default nextConfig
