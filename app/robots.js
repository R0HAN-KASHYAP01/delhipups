const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Admin pages and internal search results should not appear in Google
        disallow: ["/admin", "/search"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}