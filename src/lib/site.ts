import type { Metadata } from "next";

export const SITE_URL = "https://ferar.tagcodi.com";
export const SITE_DESCRIPTION =
  "Send packages, food, groceries and documents across Addis Ababa. See the price first, add up to 6 drop-offs, and follow your Tolo rider live to the door.";

/** Title, description and canonical for one page, carried into the share card too. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page-level openGraph replaces the root one, so the shared card is named again here.
    openGraph: { title: `${title} | Tolo`, description, url: path, images: ["/opengraph-image"] },
  };
}

export const pages = ["/", "/customer", "/rider", "/business", "/safety", "/support"];
