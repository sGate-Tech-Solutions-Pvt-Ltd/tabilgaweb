import { getAttributes, getAttributeTerms, getCollectionData } from "./woocommerce.js";
import { HIDDEN_FILTERS, SIDEBAR_FILTERS, attributeFamily } from "./catalogConfig.js";

/*
 * Sidebar filters for a category (or tag), as on tabilga.kg: every attribute
 * filter that has products here, with only the terms that have products,
 * minus the filters the live site hides by hand (HIDDEN_FILTERS).
 * All counts come from /products/collection-data:
 *
 * 1. one count request per product type (pa_fridges_*, pa_tv_*, ...): which
 *    types have products here (all ~100 attributes in one URL → 414)
 * 2. term lists only for those types, to put names on the counted term ids
 *
 * → { groups: [{ attribute, label, terms: [{ id, name, slug, count }] }], priceRange, stockStatusCounts }
 */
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

  const scope = { category: categoryId, tag: tagId };
  const [collection, ...familyCounts] = await Promise.all([
    getCollectionData({ ...scope, withPrice: true, withStock: true }, signal),
    ...families.map((f) =>
      getCollectionData({ ...scope, taxonomies: f.filters.map(([taxonomy]) => taxonomy) }, signal),
    ),
  ]);

  const groupLists = await Promise.all(
    families.map(async ({ filters }, i) => {
      const counts = new Map(
        (familyCounts[i].attribute_counts || []).map((c) => [c.term, Number(c.count)]),
      );
      if (counts.size === 0) return []; // no products of this type here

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

  return {
    groups: groupLists.flat(),
    priceRange: collection.price_range,
    stockStatusCounts: collection.stock_status_counts ?? [],
  };
}
