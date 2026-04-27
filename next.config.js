/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "logo.clearbit.com" },
      { protocol: "https", hostname: "meftii.com" },
      { protocol: "https", hostname: "travolyo.com" },
      { protocol: "https", hostname: "www.nauticsecure.nl" },
      { protocol: "https", hostname: "www.schepen-kring.nl" },
      { protocol: "https", hostname: "ogyloviz.ai" },
      { protocol: "https", hostname: "ogylo.ai" },
      { protocol: "https", hostname: "kosmomoney.com" },
      { protocol: "http", hostname: "netcontacts.com.ng" },
      { protocol: "https", hostname: "1.cardealerswebsites.co.uk" },
      { protocol: "https", hostname: "2.cardealerswebsites.co.uk" },
      { protocol: "https", hostname: "aureafides.co.uk" },
    ],
  },
};

module.exports = nextConfig;
