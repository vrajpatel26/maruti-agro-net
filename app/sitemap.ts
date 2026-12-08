
import type { MetadataRoute } from "next";
import { products } from "../data/products";
import { applications } from "../data/applications";

const baseUrl = "https://www.marutiagronet.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages = [
    "",
    "/about-us",
    "/products",
    "/products/shade-density",
    "/applications",
    "/contact-us",
  ];

  const productPages = products.map((product) => `/products/${product.slug}`);

  const applicationPages = applications.map(
    (application) => `/applications/${application.slug}`
  );

  const shadeDensityPages = [
    "35-shade-net",
    "50-shade-net",
    "75-shade-net",
    "90-shade-net",
  ].map((slug) => `/products/shade-density/${slug}`);

  const allPages = [
    ...staticPages,
    ...productPages,
    ...applicationPages,
    ...shadeDensityPages,
  ];

  return allPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified,
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
