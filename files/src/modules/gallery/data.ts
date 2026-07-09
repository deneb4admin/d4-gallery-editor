/** Server-only accessors for the galleries collection. */
import { readCollection, writeCollection } from "@/lib/cms/data-store";
import type { Galleries, GalleryImage } from "./types";

export function getGalleries(): Galleries {
  return readCollection<Galleries>("galleries", {});
}

export function getGallery(slug: string): GalleryImage[] {
  return getGalleries()[slug] ?? [];
}

export function saveGallery(slug: string, images: GalleryImage[]): void {
  const all = getGalleries();
  all[slug] = images;
  writeCollection("galleries", all);
}

export function deleteGallery(slug: string): void {
  const all = getGalleries();
  delete all[slug];
  writeCollection("galleries", all);
}
