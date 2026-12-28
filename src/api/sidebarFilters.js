import { getAttributes, getAttributeTerms, getCollectionData } from "./woocommerce.js";
import { HIDDEN_FILTERS, SIDEBAR_FILTERS, attributeFamily } from "./catalogConfig.js";

/*
 * Sidebar filters for a category (or tag), as on tabilga.kg: every attribute
 * filter that has products here, with only the terms that have products,
 * minus the filters the live site hides by hand (HIDDEN_FILTERS).
 * All counts come from /products/collection-data:
 *
 * 1. a few count requests covering all product types (pa_fridges_*, pa_tv_*,
 *    ...): which types have products here. Term ids are unique across the
 *    whole site, so several product types can share one request — keep each
 *    one under ~30 taxonomies (~100 in one URL gets a 414) instead of firing
 *    one request per product type (17 on this site, almost all empty for any
 *    given category, which piles up on the slow WooCommerce origin).
 * 2. term lists only for the types that had products, to put names on the
 *    counted term ids
 *
 * → { groups: [{ attribute, label, terms: [{ id, name, slug, count }] }], priceRange }
 */
const MAX_TAXONOMIES_PER_BATCH = 30;

export async function loadSidebarFilters({ categoryId, tagId }, signal) {
  const attributes = new Map((await getAttributes()).map((a) => [a.taxonomy, a]));
  const hidden = new Set(HIDDEN_FILTERS[categoryId] ?? []);

  // [{ family, filters: [[taxonomy, label], ...] }] in sidebar order
  const families = [];
  for (const filter of SIDEBAR_FILTERS) {
    if (!attributes.has(filter[0]) || hidden.has(filter[0])) continue;
    const family = attributeFamily(filter[0]);
    let entry = families.find((f) => f.family === family);
    if (!entry) families.push((entry = { family, filters: [] }));
    entry.filters.push(filter);
  }

  // Group families into a handful of batches, each under the taxonomy cap.
  const batches = [];
  let batch = [];
  let batchSize = 0;
  for (const family of families) {
    if (batch.length > 0 && batchSize + family.filters.length > MAX_TAXONOMIES_PER_BATCH) {
      batches.push(batch);
      batch = [];
      batchSize = 0;
    }
    batch.push(family);
    batchSize += family.filters.length;
  }
  if (batch.length > 0) batches.push(batch);

  const scope = { category: categoryId, tag: tagId };
  const [collection, ...batchResults] = await Promise.all([
    getCollectionData({ ...scope, withPrice: true }, signal),
    ...batches.map((b) =>
      getCollectionData(
        { ...scope, taxonomies: b.flatMap((f) => f.filters.map(([taxonomy]) => taxonomy)) },
        signal,
      ),
    ),
  ]);

  // Term ids are unique site-wide, so one shared map covers every family.
  const counts = new Map(
    batchResults.flatMap((r) => (r.attribute_counts || []).map((c) => [c.term, Number(c.count)])),
  );

  const groupLists = await Promise.all(
    families.map(async ({ filters }) => {
      const termLists = await Promise.all(
        filters.map(([taxonomy]) => getAttributeTerms(attributes.get(taxonomy).id)),
      );
      return filters
        .map(([taxonomy, label], j) => ({
          attribute: attributes.get(taxonomy),
          label,
          // keep the store's term order: it is the order tabilga.kg shows
          // (Latin names first, then Cyrillic: … VOX, Бирюса, Морозко)
          terms: termLists[j]
            .filter((t) => counts.get(t.id) > 0)
            .map((t) => ({ ...t, count: counts.get(t.id) })),
        }))
        .filter((g) => g.terms.length > 0);
    }),
  );

  return { groups: groupLists.flat(), priceRange: collection.price_range };
}
