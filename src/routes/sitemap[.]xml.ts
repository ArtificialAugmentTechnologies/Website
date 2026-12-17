import { createFileRoute } from "@tanstack/react-router";

import { company } from "@/data/company";
import { partners, products, solutions } from "@/data/offerings";

const staticPaths = [
  { path: "/", priority: "1.0" },
  { path: "/about", priority: "0.8" },
  { path: "/solutions", priority: "0.9" },
  { path: "/internships", priority: "0.9" },
  { path: "/team", priority: "0.7" },
  { path: "/contact", priority: "0.7" },
  { path: "/services", priority: "0.8" },
  { path: "/collaborations", priority: "0.6" },
  { path: "/careers", priority: "0.7" },
  { path: "/faq", priority: "0.6" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = company.siteUrl;
        const urls = [
          ...staticPaths.map((p) => ({ loc: origin + p.path, priority: p.priority })),
          ...solutions.map((s) => ({ loc: `${origin}/solutions/${s.slug}`, priority: "0.8" })),
          ...products.map((p) => ({ loc: `${origin}/products/${p.slug}`, priority: "0.8" })),
          ...partners.map((p) => ({ loc: `${origin}/partners/${p.slug}`, priority: "0.7" })),
        ];

        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>`;

        return new Response(body, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
