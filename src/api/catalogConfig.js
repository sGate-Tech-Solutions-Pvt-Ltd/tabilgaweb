import { categoryTrail, decodeHtml } from "./woocommerce.js";

/*
 * Attributes on tabilga.kg are split per product type:
 * pa_fridges_brand, pa_tv_brand, pa_stove_color, ...
 * A category gets the attributes of the first rule whose `match` is found in
 * its name (or a parent's name, so brand sub-categories like "Midea" under
 * fridges inherit the fridge filters). More specific rules go first.
 */
const ATTRIBUTE_RULES = [
  { match: "морозильн", prefix: "freezers" },
  { match: "холодильник", prefix: "fridges" },
  { match: "телевизор", prefix: "tv" },
  { match: "пылесос", prefix: "vc" },
  { match: "микроволнов", prefix: "microwave" },
  { match: "мини духовк", prefix: "moven" },
  { match: "встраиваемые духовк", prefix: "boven" },
  { match: "электрические духовк", prefix: "boven" },
  { match: "мультиварк", prefix: "cooker" },
  { match: "поверхност", prefix: "hob" },
  { match: "вытяжк", prefix: "hood" },
  { match: "плит", prefix: "stove" },
  { match: "посудомоечн", prefix: "dishwasher" },
  { match: "водонагрев", prefix: "waterheater" },
  { match: "обогрев", prefix: "heater" },
  { match: "кондиционер", prefix: "ac" },
  { match: "приготовления напитков", prefix: "beverages" },
  { match: "приготовления блюд", prefix: "cooking" },
];

export function attributePrefixFor(categories, category) {
  const trail = categoryTrail(categories, category).reverse(); // self first, then parents
  for (const c of trail) {
    const name = decodeHtml(c.name).toLowerCase();
    const rule = ATTRIBUTE_RULES.find((r) => name.includes(r.match));
    if (rule) return rule.prefix;
  }
  return null;
}

export function attributesFor(attributes, prefix) {
  if (!prefix || !attributes) return [];
  return attributes.filter(
    (a) => a.taxonomy.startsWith(`pa_${prefix}_`) || a.taxonomy.startsWith(`pa_${prefix}-`),
  );
}

// Attribute names come back in English ("Fridges Brand"); show Russian labels.
const LABELS = [
  ["brand", "Брэнд"],
  ["sub_type", "Вид"],
  ["subtype", "Вид"],
  ["v_total", "Объем камеры"],
  ["volume", "Объем"],
  ["externalcolor", "Цвет корпуса"],
  ["internalcolor", "Цвет камеры"],
  ["color", "Цвет"],
  ["cooling", "Система охлаждения"],
  ["decor", "Фишиншное покрытие"],
  ["internalcover", "Внутреннее покрытие"],
  ["consumption", "Мощность"],
  ["diagonal", "Диагональ"],
  ["resolution", "Разрешение"],
  ["smart", "Smart TV"],
  ["area", "Площадь помещения"],
  ["eclass", "Класс энергопотребления"],
  ["imverter", "Инвертор"],
  ["splitsys", "Сплит-система"],
  ["gasburner", "Газовые конфорки"],
  ["hotplate", "Электроконфорки"],
  ["gasplate", "Газовые конфорки"],
  ["powermode", "Тип питания"],
  ["eoven", "Духовка"],
  ["connectionsys", "Подключение"],
  ["peopleq", "Комплектов посуды"],
  ["power", "Мощность"],
  ["watherr", "Расход воды"],
  ["cleaning-type", "Тип уборки"],
  ["form-factor", "Форм-фактор"],
  ["filler", "Фильтр"],
  ["telescopic", "Телескопическая"],
  ["bowlmat", "Материал чаши"],
  ["bodymat", "Материал корпуса"],
];

export function attributeLabel(attribute) {
  const taxonomy = attribute.taxonomy.toLowerCase();
  return LABELS.find(([key]) => taxonomy.includes(key))?.[1] ?? attribute.name;
}

/*
 * Shop (boutique) categories live under two parents:
 * 457 = Електроника (electronics shops), 309 = Мебель (furniture shops).
 */
export const SHOP_PARENTS = { electronics: 457, furniture: 309 };

export function shopParentFor(categories, category) {
  const trail = categoryTrail(categories, category);
  if (trail.some((c) => c.id === SHOP_PARENTS.electronics || c.id === SHOP_PARENTS.furniture)) {
    return trail[0].id; // already inside a shop tree
  }
  const isFurniture = trail.some((c) => decodeHtml(c.name).toLowerCase().includes("мебел"));
  return isFurniture ? SHOP_PARENTS.furniture : SHOP_PARENTS.electronics;
}
