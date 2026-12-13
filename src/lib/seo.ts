export const SITE_DESCRIPTION = "រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល";

/** Head tags for a page titled "LostID Link – <page>". */
export function pageHead(page: string) {
  const title = `LostID Link – ${page}`;
  return {
    meta: [
      { title },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: title },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
