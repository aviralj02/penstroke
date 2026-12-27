import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, images: [`${SITE.url}/opengraph-image.png`] }];
}
