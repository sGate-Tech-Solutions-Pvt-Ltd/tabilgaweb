import { categoryTrail, decodeHtml } from "./woocommerce.js";

/*
 * Sidebar filters, as on tabilga.kg: every attribute filter the live site has,
 * in its order and with its title. A category page shows the ones that have
 * products in that category (the live site does the same, per page).
 * Attributes are split per product type (pa_fridges_*, pa_tv_*, ...).
 * Live titles cleaned where broken ("Выбрать..." on freezers, "Брэнд Брэнд").
 */
export const SIDEBAR_FILTERS = [
  ["pa_freezers_brand", "Брэнд"],
  ["pa_freezers_product_sub_type", "Вид"],
  ["pa_freezers_v_total", "Объем камеры"],
  ["pa_freezers-color", "Цвет"],
  ["pa_freezers-cooling-sys", "Система охлаждения"],
  ["pa_freezers-decor", "Фишиншное покрытие"],

  ["pa_fridges_brand", "Брэнд"],
  ["pa_fridges_product_sub_type", "Вид"],
  ["pa_fridges_v_total", "Объем камеры"],
  ["pa_fridges_color", "Цвет"],
  ["pa_fridges_cooling_system", "Система охлаждения"],
  ["pa_fridges-decor", "Фишиншное покрытие"],

  ["pa_tv_brand", "Брэнд"],
  ["pa_tv_color", "Цвет"],
  ["pa_tv_diagonal", "Диагональ экрана"],
  ["pa_tv_resolution", "Разрешение экрана"],
  ["pa_tv_smart_function", "Смарт-система"],

  ["pa_cooking_brand", "Брэнд"],
  ["pa_cooking_volume", "Объем"],
  ["pa_cooking_color", "Цвет"],
  ["pa_cooking_consumption", "Потребляемая мощность"],
  ["pa_cooking_internalcover", "Внутреннее покрытие"],
  ["pa_cooking_decor", "Внешнее покрытие"],

  ["pa_beverages_brand", "Брэнд"],
  ["pa_beverages_subtype", "Подтип товара"],
  ["pa_beverages_volume", "Объем"],
  ["pa_beverages_color", "Цвет"],
  ["pa_beverages_consumption", "Потребляемая мощность"],
  ["pa_beverages_internalcover", "Внутреннее покрытие"],
  ["pa_beverages_decor", "Внешнее покрытие"],

  ["pa_dishwasher_brand", "Брэнд"],
  ["pa_dishwasher_subtype", "Форм-фактор"],
  ["pa_dishwasher_color", "Цвет"],
  ["pa_dishwasher_peopleq", "Число персон"],
  ["pa_dishwasher_power", "Потребляемая мощность"],
  ["pa_dishwasher_watherr", "Потребление воды"],

  ["pa_boven_brand", "Брэнд"],
  ["pa_boven_subtype", "Режим питания"],
  ["pa_boven_-volume", "Объем духовки"],
  ["pa_boven_color", "Цвет"],
  ["pa_boven_consumption", "Потребляемая мощность"],
  ["pa_boven_decor", "Декор"],

  ["pa_moven_brand", "Брэнд"],
  ["pa_moven_volume", "Объем духовки"],
  ["pa_moven_color", "Цвет"],
  ["pa_moven_internalcover", "Внутренее покрытие"],
  ["pa_moven_consumption", "Потребляемая мощность"],

  ["pa_waterheater_brand", "Брэнд"],
  ["pa_waterheater_subtype", "Вид"],
  ["pa_waterheater_consumption", "Потребляемая мощность"],

  ["pa_heater_brand", "Брэнд"],
  ["pa_heater_subtype", "Тип нагрева"],
  ["pa_heater_consumption", "Потребляемая мощность"],
  ["pa_heater_form-factor", "Форм-фактор"],

  ["pa_hob_brand", "Брэнд"],
  ["pa_hob_subtype", "Форм-фактор"],
  ["pa_hob_color", "Цвет"],
  ["pa_hob_powermode", "Режим питания"],
  ["pa_hob_gasburner", "Количество газовых конфорок"],
  ["pa_hob_gasplate", "Количество электрических конфорок"],

  ["pa_microwave_brand", "Брэнд"],
  ["pa_microwave_subtype", "Форм-фактор"],
  ["pa_microwave_volume", "Объем камеры"],
  ["pa_microwave_externalcolor", "Цвет"],
  ["pa_microwave_internalcolor", "Цвет внутреннего покрытия"],
  ["pa_microwave_consumption", "Потребляемая мощность"],
  ["pa_microwave_internalcover", "Внутреннее покрытие"],

  ["pa_vc_brand", "Брэнд"],
  ["pa_vc_subtype", "Вид"],
  ["pa_vc_color", "Цвет"],
  ["pa_vc_consumption", "Потребляемая мощность"],
  ["pa_vc_decor", "Декор"],
  ["pa_vc_cleaning-type", "Тип уборки"],

  ["pa_hood_brand", "Брэнд"],
  ["pa_hood_subtype", "Подтип продукта"],
  ["pa_hood_color", "Цвет"],
  ["pa_hood_filler", "Фильтр"],
  ["pa_hood_telescopic", "Телескопическая"],

  ["pa_ac_brand", "Брэнд"],
  ["pa_ac_subtype", "Вид"],
  ["pa_ac_color", "Цвет"],
  ["pa_ac_eclass", "Класс электропотребления"],
  ["pa_ac_imverter", "Инвертор"],
  ["pa_ac_area", "Охлаждаемая площадь"],
  ["pa_ac_splitsys", "Сплит-система"],

  ["pa_stove_brand", "Брэнд"],
  ["pa_stove_subtype", "Форм-фактор"],
  ["pa_stove_color", "Цвет"],
  ["pa_stove_decor", "Фишиншное покрытие"],
  ["pa_stove_connectionsys", "Конвекция"],
  ["pa_stove_eoven", "Объем духовки"],
  ["pa_stove_gasburner", "Количество газовых конфорок"],
  ["pa_stove_hotplate", "Количество электрических конфорок"],
  ["pa_stove_powermode", "Режим питания"],

  ["pa_cooker_brand", "Брэнд"],
  ["pa_cooker_volume", "Объем чаши"],
  ["pa_cooker_color", "Цвет"],
  ["pa_cooker_consumption", "Потребляемая мощность"],
  ["pa_cooker_bowlmat", "Материал чаши"],
  ["pa_cooker_bodymat", "Материал корпуса"],
];

// Product type of an attribute: pa_fridges_brand / pa_fridges-decor → "fridges"
export const attributeFamily = (taxonomy) => taxonomy.replace(/^pa_/, "").split(/[_-]/)[0];

/*
 * Filters hidden by hand on some category pages of tabilga.kg
 * (its CSS: .term-65 #wpfBlock_21 {display:none} ...), keyed by category id.
 * Everything else with products in the category is shown, as on the live
 * site — even when it comes from a misfiled product (the one gas stove among
 * the washing machines adds stove filters there, live does the same).
 */
const STOVE = ["brand", "subtype", "color", "connectionsys", "eoven", "gasburner", "hotplate", "powermode"].map(
  (k) => `pa_stove_${k}`,
);
const without = (list, ...drop) => list.filter((t) => !drop.includes(t));

export const HIDDEN_FILTERS = {
  45: STOVE, // Встраиваемые поверхности
  48: [
    // Техника для приготовления блюд (live keeps "Количество газовых конфорок")
    ...["brand", "volume", "color", "internalcover", "consumption"].map((k) => `pa_moven_${k}`),
    ...["brand", "subtype", "volume", "externalcolor", "internalcolor", "consumption", "internalcover"].map(
      (k) => `pa_microwave_${k}`,
    ),
    ...without(STOVE, "pa_stove_gasburner"),
    ...["brand", "volume", "color", "consumption", "bowlmat", "bodymat"].map((k) => `pa_cooker_${k}`),
  ],
  52: ["pa_freezers-color", "pa_freezers-cooling-sys"], // Купить Холодильник в Бишкеке
  65: ["brand", "volume", "color", "consumption", "internalcover", "decor"].map((k) => `pa_cooking_${k}`), // Мультиварки
  67: without(STOVE, "pa_stove_gasburner"), // Мини духовки (live keeps "Количество газовых конфорок")
  138: ["brand", "subtype", "color", "powermode", "gasburner"].map((k) => `pa_hob_${k}`), // Газовые Плиты
  150: STOVE, // Телевизоры
};

/*
 * Sub-category tiles (picture, name, count) above the product list: tabilga.kg
 * shows them on every category page except these, where its CSS hides them
 * (.term-214 … ul.products.columns-4 {display:none}). The first five show a
 * brand logo strip instead (BRAND_LOGOS).
 */
export const HIDE_SUBCATEGORIES = [52, 101, 112, 138, 150, 214];

/*
 * Tiles come in the Store API's order, which is tabilga.kg's order everywhere
 * except Мебель: there the live site uses a hand-set order the API does not
 * return. Sub-category ids in that order, keyed by category id.
 */
export const SUBCATEGORY_ORDER = {
  // Диваны, Спальные гарнитуры, Столы, Кухонные гарнитуры, Кухонные уголки,
  // Кресла, Кровати двухъярусные, Кровати, Стенки, Шкафы
  100: [278, 282, 288, 285, 286, 280, 279, 283, 287, 281],
};

// Picture tabilga.kg shows for a sub-category without one.
export const CATEGORY_PLACEHOLDER = "https://www.tabilga.kg/wp-content/uploads/woocommerce-placeholder.png";

/*
 * Brand logo strip shown above the product list, keyed by category id.
 * On tabilga.kg these are hand-made blocks (.bandicon … .bandicon5) with wide
 * logos in a fixed order, each shown only on its category page
 * (.term-52 .bandicon, .term-101 .bandicon2, ...). They are not in the Store
 * API, so they are listed here. Links use the categories' current paths
 * (some links in the live blocks are outdated).
 */
const UPLOADS = "https://www.tabilga.kg/wp-content/uploads";

// [name, sub-category slug, logo file under /wp-content/uploads/]
const strip = (base, items) =>
  items.map(([name, slug, file]) => ({ name, to: `${base}/${slug}/`, logo: `${UPLOADS}/${file}` }));

export const BRAND_LOGOS = {
  // Купить Холодильник в Бишкеке (.bandicon)
  52: strip("/tehnika-kuhni/holodilniki-i-morozilnye-kamery/dvuhkamernye-holodilniki", [
    ["Indesit", "indesit-dvuhkamernye-holodilniki", "2020/04/tab-indesit.png"],
    ["Бирюса", "biryusa", "2020/04/tab-aqpico.png"],
    ["Атлант", "atlant", "2020/04/tab-atlant.png"],
    ["Samsung", "samsung-dvuhkamernye-holodilniki", "2020/04/tab-samsung.png"],
    ["LG", "lg", "2020/04/tab-lg.png"],
    ["BEKO", "beko", "2020/06/beko.png"],
    ["Artel", "artel", "2020/06/artel.png"],
    ["Blesk", "blesk-dvuhkamernye-holodilniki", "2020/06/блеск-blesk.png"],
  ]),

  // Стиральные Машины (.bandicon2)
  101: strip("/stiralnyye-mashiny", [
    ["Atlant", "atlant-stiralnyye-mashiny", "2020/04/tab-atlant.png"],
    ["Avangard", "avangard-stiralnyye-mashiny", "2020/07/avangard-machine.png"],
    ["Blesk", "blesk-stiralnyye-mashiny", "2020/06/блеск-blesk.png"],
    ["BOSCH", "bosch", "2020/07/bosch-logo.jpg"],
    ["Indesit", "indesit-stiralnyye-mashiny", "2020/04/tab-indesit.png"],
    ["LG", "lg-stiralnyye-mashiny", "2020/04/tab-lg.png"],
    ["Midea", "midea", "2020/07/midea-machine.png"],
    ["Samsung", "samsung-stiralnyye-mashiny", "2020/04/tab-samsung.png"],
  ]),

  // Газовые Плиты (.bandicon4)
  138: strip("/tehnika-kuhni/gazovyye-plity", [
    ["Artel", "artel-gazovyye-plity", "2020/08/stove-logo-artel.jpg"],
    ["BEKO", "beko-gazovyye-plity", "2020/08/stove-logo-beko.jpg"],
    ["Boscher", "boscher", "2020/08/stove-logo-boscher.jpg"],
    ["Ferre", "ferre", "2020/08/stove-logo-ferre.jpg"],
    ["Hanza", "hanza", "2020/08/stove-logo-hanza.jpg"],
    ["Itimat", "itimat", "2020/08/stove-logo-itimat.jpg"],
    ["Leqasy", "leqasy", "2020/08/stove-logo-leqasy.jpg"],
    ["Oscar", "oscar", "2020/08/stove-logo-oscar.jpg"],
    ["Osten", "osten", "2020/08/stove-logo-osten.jpg"],
    ["Red Line", "red-line", "2020/08/stove-logo-red-line-.jpg"],
    ["Simfer", "simfer", "2020/08/stove-logo-simfer-.jpg"],
  ]),

  // Кондиционеры (.bandicon3)
  112: strip("/air-konditsionery", [
    ["AVA", "ava", "2020/08/ac-ava-logo.jpg"],
    ["Avangard", "avangard-konditsionery", "2020/08/ac-avangard-logo.jpg"],
    ["Almacom", "almacom", "2020/08/ac-almcom-logo.jpg"],
    ["Artel", "artel-konditsionery", "2020/08/ac-artel-logo.png"],
    ["AUX", "aux", "2020/08/ac-aux-logo.jpg"],
    ["BEKO", "beko-konditsionery", "2020/08/ac-beko-logo.png"],
    ["Gree", "gree", "2020/08/ac-gree-logo.jpg"],
    ["MDV", "mdv", "2020/08/ac-mdv-logo.jpg"],
    ["Midea", "midea-konditsionery", "2020/08/ac-midea-logo.jpg"],
    ["Snowcap", "snowcap", "2020/08/ac-snowcap-logo.jpg"],
    ["Toshiba", "toshiba", "2020/08/ac-toshiba-logo.jpg"],
    ["TCL", "tcl-air-konditsionery", "2020/08/ac-tcl-logo.jpg"],
    ["Chigo", "chigo", "2020/08/ac-chigo-logo.jpg"],
    ["Elenberg", "elenberg", "2020/08/ac-elenberg-logo.jpg"],
  ]),

  // Телевизоры (.bandicon5); the live "Skyword" logo links to no category, so it is left out
  150: strip("/televizory", [
    ["Artel", "artel-televizory", "2020/08/tv-logo-artel.jpg"],
    ["Golder", "golder", "2020/08/tv-logo-golder.jpg"],
    ["Hisense", "hisense-tv", "2020/08/tv-logo-hiense.jpg"],
    ["Osten", "osten-televizory", "2020/08/tv-logo-osten.jpg"],
    ["Rekord", "rekord", "2020/08/tv-logo-rekord.jpg"],
    ["Samsung", "samsung-televizory", "2020/08/tv-logo-samsung.png"],
    ["Skyworth", "skyworth", "2020/08/tv-logo-skyworth.jpg"],
    ["TCL", "tcl", "2020/08/tv-tcl-logo.jpg"],
    ["Toshiba", "toshiba-televizory", "2020/08/tv-toshiba-logo.jpg"],
    ["Yasin", "yasin", "2020/08/tv-logo-yasin.jpg"],
  ]),
};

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
