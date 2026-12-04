const STORAGE_KEY = "keukenmaat-recipes-v1";
const RESCUE_KEY = "keukenmaat-recipes-v1-herstel";
const CATEGORIES = [
  { name: "Alle recepten", icon: "▦" },
  { name: "Hoofdgerechten", icon: "◒" },
  { name: "Voorgerechten", icon: "◉" },
  { name: "Bijgerechten", icon: "◌" },
  { name: "Soepen", icon: "◍" },
  { name: "Grillgerechten", icon: "♨" },
  { name: "Desserts", icon: "❋" },
  { name: "Gebak", icon: "◒" },
  { name: "Overig", icon: "＋" }
];

const IMAGE_DB_NAME = "keukenmaat-media";
const IMAGE_DB_VERSION = 1;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const EXAMPLE_PRICE_DATE = "2026-12-01";
const STARTER_RECIPES = [
  {
    id: "pumpkin-soup",
    name: "Romige pompoensoep",
    category: "Soepen",
    time: "40 min",
    times: { prep: 10, cook: 15, oven: 25, rest: null, overlap: 10 },
    servings: 4,
    description: "Een zachte, kruidige soep met geroosterde pompoen. Lekker met knapperig brood en een lepel crème fraîche.",
    image: "../assets/pompoensoep.svg",
    allergens: "melk",
    ingredients: [
      { amount: "1", unit: "kg", name: "pompoen, in blokjes" },
      { amount: "1", unit: "stuk", name: "ui, gesnipperd" },
      { amount: "2", unit: "teentjes", name: "knoflook" },
      { amount: "1", unit: "el", name: "olijfolie" },
      { amount: "1", unit: "liter", name: "groentebouillon" },
      { amount: "150", unit: "ml", name: "kookroom", product: { brand: "Huismerk", productName: "Kookroom 15%", store: "Voorbeeldwinkel", packSize: 250, packUnit: "ml", price: 1.19, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "1", unit: "tl", name: "komijn" },
      { amount: "", unit: "", name: "peper en zout" }
    ],
    steps: [
      "Verwarm de oven voor op 200 °C. Schep de pompoen om met olijfolie, peper en zout.",
      "Rooster de pompoen 25 minuten in de oven tot de randjes goudbruin zijn.",
      "Fruit de ui en knoflook in een ruime soeppan. Voeg de komijn toe en bak kort mee.",
      "Voeg de pompoen en bouillon toe. Laat 10 minuten zacht koken.",
      "Pureer glad met een staafmixer. Roer de room erdoor en breng op smaak."
    ]
  },
  {
    id: "apple-pie",
    name: "Oma's appeltaart",
    category: "Gebak",
    time: "1 uur 25 min",
    times: { prep: 25, cook: null, oven: 40, rest: 20, overlap: null },
    servings: 8,
    description: "Goudbruin, geurig naar kaneel en precies zoals je hoopt. Een huiselijke klassieker voor bij de koffie.",
    image: "../assets/appeltaart.svg",
    allergens: "gluten, melk, ei",
    ingredients: [
      { amount: "300", unit: "g", name: "bloem", product: { brand: "Huismerk", productName: "Tarwebloem", store: "Voorbeeldwinkel", packSize: 1, packUnit: "kg", price: 0.99, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "200", unit: "g", name: "koude roomboter", product: { brand: "Huismerk", productName: "Roomboter ongezouten", store: "Voorbeeldwinkel", packSize: 250, packUnit: "g", price: 2.79, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "150", unit: "g", name: "suiker", product: { brand: "Huismerk", productName: "Kristalsuiker", store: "Voorbeeldwinkel", packSize: 1, packUnit: "kg", price: 1.29, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "1", unit: "stuk", name: "ei", product: { brand: "", productName: "Scharreleieren", store: "Voorbeeldwinkel", packSize: 10, packUnit: "stuks", price: 3.29, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "6", unit: "stuks", name: "stevige appels" },
      { amount: "2", unit: "tl", name: "kaneel" },
      { amount: "", unit: "", name: "een snufje zout" }
    ],
    steps: [
      "Verwarm de oven voor op 180 °C. Vet een springvorm van 24 cm in.",
      "Kneed bloem, boter, suiker, ei en zout tot een soepel deeg. Houd een derde achter voor de bovenkant.",
      "Schil de appels en snijd ze in blokjes. Meng met kaneel en een eetlepel suiker.",
      "Bekleed de vorm met deeg en vul met het appelmengsel. Maak reepjes van het overige deeg en leg er een raster op.",
      "Bak in 40 minuten goudbruin. Laat minstens 20 minuten afkoelen voor je de taart aansnijdt."
    ]
  },
  {
    id: "sourdough",
    name: "Zondags zuurdesem",
    category: "Bijgerechten",
    time: "5 uur",
    times: { prep: 20, cook: null, oven: 40, rest: 240, overlap: null },
    servings: 1,
    description: "Een knapperige korst en luchtige binnenkant. Geef het deeg de tijd en je keuken ruikt heerlijk.",
    image: "../assets/vers-brood.svg",
    allergens: "gluten",
    ingredients: [
      { amount: "500", unit: "g", name: "tarwebloem", product: { brand: "Huismerk", productName: "Tarwebloem", store: "Voorbeeldwinkel", packSize: 1, packUnit: "kg", price: 0.99, priceDate: EXAMPLE_PRICE_DATE } },
      { amount: "350", unit: "ml", name: "lauwwarm water" },
      { amount: "100", unit: "g", name: "actieve zuurdesemstarter" },
      { amount: "10", unit: "g", name: "zout" }
    ],
    steps: [
      "Meng de bloem en het water. Laat 30 minuten rusten.",
      "Voeg de starter en het zout toe. Kneed tot een soepel deeg.",
      "Laat 3 uur rijzen. Vouw het deeg elk half uur een keer.",
      "Vorm een bol en laat 30 minuten rusten in een met bloem bestoven mandje.",
      "Bak 20 minuten op 240 °C met deksel en daarna 20 minuten zonder deksel."
    ]
  }
];

// Gezelschap: per persoon een eigen aantal porties.
const MAX_PEOPLE = 30;
const PORTION_STEP = 0.25;
const DEFAULT_PERSON_PORTION = 1;
// Alleen om een gezelschap uit de vorige versie (man/vrouw/jongen/meisje/baby) om te zetten.
const LEGACY_PROFILE_SIZES = { man: 1.2, woman: 1, boy: 0.75, girl: 0.75, baby: 0.25 };

const TIME_PARTS = [
  { key: "prep", label: "Voorbereiden", field: "timePrep" },
  { key: "cook", label: "Koken", field: "timeCook" },
  { key: "oven", label: "Oven", field: "timeOven" },
  { key: "rest", label: "Rusten of wachten", field: "timeRest" }
];

// Eenheid -> [soort, factor naar basiseenheid (g, ml of stuks)].
const UNIT_DEFINITIONS = {
  mg: ["gewicht", 0.001], g: ["gewicht", 1], gr: ["gewicht", 1], gram: ["gewicht", 1],
  kg: ["gewicht", 1000], kilo: ["gewicht", 1000], kilogram: ["gewicht", 1000], ons: ["gewicht", 100], pond: ["gewicht", 500],
  ml: ["inhoud", 1], milliliter: ["inhoud", 1], cl: ["inhoud", 10], dl: ["inhoud", 100],
  l: ["inhoud", 1000], ltr: ["inhoud", 1000], liter: ["inhoud", 1000], liters: ["inhoud", 1000],
  el: ["inhoud", 15], eetlepel: ["inhoud", 15], eetlepels: ["inhoud", 15],
  tl: ["inhoud", 5], theelepel: ["inhoud", 5], theelepels: ["inhoud", 5],
  "": ["stuks", 1], st: ["stuks", 1], stuk: ["stuks", 1], stuks: ["stuks", 1], x: ["stuks", 1]
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
// Wordt pas in init() geladen, als alle code en constanten klaar zijn.
let state = null;
let activeCategory = "Alle recepten";
let searchQuery = "";
let deferredInstallPrompt = null;
let cookingRecipeId = null;
let cookingStepIndex = 0;
let toastTimer;
let imageDbPromise;
const imageObjectUrls = new Map();
let selectedImageFile = null;
let selectedImageUrl = null;
let formImageRef = null;
let initialFormSnapshot = "";
let previewRequest = 0;
let ingredientRowCounter = 0;
// Weergavestatus van het geopende recept (niet opgeslagen, behalve via portionPlan).
let view = { recipeId: null };
// Huidige pagina: startpagina (keuken), categorie of recept. Bepaald door de #-route in de adresbalk.
let route = { page: "home" };
let routeKey = "";
let aiDraft = null;
// Intro alleen bij het eerste gebruik op dit apparaat (los van de receptgegevens).
const INTRO_KEY = "keukenmaat-intro-v1";
// Producten die binnen zoveel dagen over datum gaan, krijgen aandacht.
const EXPIRY_SOON_DAYS = 3;
let expiryContext = null;

function keepUnreadableData(saved) {
  // Vangnet: onleesbare gegevens apart bewaren, zodat een volgende opslag ze nooit wist.
  if (!saved) return;
  try {
    localStorage.setItem(RESCUE_KEY, saved);
  } catch (error) {
    console.error("Keukenmaat kon de onleesbare gegevens niet apart bewaren.", error);
  }
}

function loadState() {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return starterState();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.recipes) || !parsed.recipes.every(isValidRecipe)) {
      console.warn("De opgeslagen receptgegevens hebben een onbekend formaat; het voorbeeld wordt gestart.");
      keepUnreadableData(saved);
      return starterState();
    }
    const recipes = parsed.recipes.map(recipe => normalizeRecipe(recipe, parsed.settings?.portionSizes));
    return {
      recipes,
      activeRecipeId: recipes.some(recipe => recipe.id === parsed.activeRecipeId)
        ? parsed.activeRecipeId
        : recipes[0]?.id || null,
      settings: normalizeSettings(parsed.settings),
      menu: normalizeMenu(parsed.menu),
      shopping: normalizeShopping(parsed.shopping),
      pantry: normalizePantry(parsed.pantry)
    };
  } catch (error) {
    console.error("Keukenmaat kon de lokale recepten niet lezen.", error);
    keepUnreadableData(saved);
    return starterState();
  }
}

function starterState() {
  return {
    recipes: structuredClone(STARTER_RECIPES).map(recipe => normalizeRecipe(recipe)),
    activeRecipeId: STARTER_RECIPES[0].id,
    settings: normalizeSettings(),
    menu: [],
    shopping: {},
    pantry: []
  };
}

function isValidRecipe(recipe) {
  const allowedImages = ["../assets/appeltaart.svg", "../assets/pompoensoep.svg", "../assets/vers-brood.svg"];
  return Boolean(
    recipe &&
    typeof recipe.id === "string" &&
    typeof recipe.name === "string" &&
    typeof recipe.category === "string" &&
    (!recipe.image || (typeof recipe.image === "string" &&
      (allowedImages.includes(recipe.image) || /^idb:image-[a-z0-9-]+$/i.test(recipe.image)))) &&
    Array.isArray(recipe.ingredients) &&
    recipe.ingredients.every(item => item && typeof item.name === "string") &&
    Array.isArray(recipe.steps) &&
    recipe.steps.every(step => typeof step === "string")
  );
}

/* ---------- Normaliseren van optionele gegevens (oude recepten blijven werken) ---------- */

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanMinutes(value) {
  if (value === null || value === undefined || value === "") return null;
  const minutes = Number(value);
  return Number.isFinite(minutes) && minutes >= 0 && minutes <= 100000 ? Math.round(minutes) : null;
}

function normalizeTimes(times) {
  if (!times || typeof times !== "object") return null;
  const result = {};
  for (const key of ["prep", "cook", "oven", "rest", "overlap"]) result[key] = cleanMinutes(times[key]);
  return TIME_PARTS.some(part => result[part.key] > 0) ? result : null;
}

function cleanPortion(value) {
  const portion = Number(value);
  return Number.isFinite(portion) && portion >= 0 && portion <= 10 ? Math.round(portion * 100) / 100 : null;
}

function normalizePlan(plan, legacySizes) {
  if (!plan || typeof plan !== "object") return null;
  let people = [];
  if (Array.isArray(plan.people)) {
    // Een persoon is { member: id uit het huishouden of null, portion: eigen aantal of null = standaard }.
    people = plan.people.map(entry => {
      if (typeof entry === "number" || typeof entry === "string") {
        const portion = cleanPortion(entry);
        return portion === null ? null : { member: null, portion };
      }
      if (!entry || typeof entry !== "object") return null;
      const member = typeof entry.member === "string" && /^[a-z0-9-]{1,60}$/i.test(entry.member) ? entry.member : null;
      const portion = entry.portion === null || entry.portion === undefined || entry.portion === "" ? null : cleanPortion(entry.portion);
      return { member, portion: member ? portion : (portion ?? DEFAULT_PERSON_PORTION) };
    }).filter(Boolean);
  } else if (plan.counts && typeof plan.counts === "object") {
    // Oud formaat: aantallen per profiel -> één regel per persoon.
    for (const [profile, fallback] of Object.entries(LEGACY_PROFILE_SIZES)) {
      const count = Math.max(0, Math.min(MAX_PEOPLE, Math.round(Number(plan.counts[profile])) || 0));
      const size = cleanPortion(legacySizes?.[profile]) ?? fallback;
      for (let i = 0; i < count; i++) people.push({ member: null, portion: size });
    }
  }
  people = people.slice(0, MAX_PEOPLE);
  const manualValue = Number(plan.manual);
  const manual = plan.manual !== null && plan.manual !== undefined && plan.manual !== "" &&
    Number.isFinite(manualValue) && manualValue > 0 ? Math.min(manualValue, 500) : null;
  return people.length || manual !== null ? { people, manual } : null;
}

function normalizeProduct(product) {
  if (!product || typeof product !== "object") return null;
  const packSize = parseNumber(product.packSize);
  const price = parseNumber(product.price);
  const result = {
    brand: cleanText(product.brand, 60),
    productName: cleanText(product.productName, 80),
    store: cleanText(product.store, 60),
    packSize: Number.isFinite(packSize) && packSize > 0 ? packSize : null,
    packUnit: cleanText(product.packUnit, 20),
    price: Number.isFinite(price) && price >= 0 ? roundMoney(price) : null,
    priceDate: /^\d{4}-\d{2}-\d{2}$/.test(product.priceDate || "") ? product.priceDate : ""
  };
  const filled = result.brand || result.productName || result.store ||
    result.packSize !== null || result.price !== null || result.priceDate;
  return filled ? result : null;
}

function normalizeIngredient(item) {
  const result = {
    amount: item.amount === null || item.amount === undefined ? "" : String(item.amount),
    unit: item.unit === null || item.unit === undefined ? "" : String(item.unit),
    name: item.name
  };
  const product = normalizeProduct(item.product);
  if (product) result.product = product;
  return result;
}

function normalizeRecipe(recipe, legacySizes) {
  const { times: _times, portionPlan: _plan, ...rest } = recipe;
  const result = { ...rest, ingredients: recipe.ingredients.map(normalizeIngredient) };
  const times = normalizeTimes(recipe.times);
  if (times) result.times = times;
  const plan = normalizePlan(recipe.portionPlan, legacySizes);
  if (plan) result.portionPlan = plan;
  return result;
}

function normalizeSettings(settings) {
  // Huishouden: vaste personen met hun standaard eetpatroon (porties), te gebruiken in elk recept.
  const household = [];
  const seen = new Set();
  for (const member of Array.isArray(settings?.household) ? settings.household : []) {
    const id = typeof member?.id === "string" && /^[a-z0-9-]{1,60}$/i.test(member.id) ? member.id : null;
    const name = cleanText(member?.name, 40);
    if (!id || !name || seen.has(id)) continue;
    seen.add(id);
    household.push({ id, name, portion: cleanPortion(member.portion) ?? DEFAULT_PERSON_PORTION });
    if (household.length >= MAX_PEOPLE) break;
  }
  // askExpiry: bij het afvinken van een boodschap naar de houdbaarheidsdatum vragen (standaard aan).
  return { household, askExpiry: settings?.askExpiry !== false };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function normalizeMenu(menu) {
  // Weekmenu: één regel per geplande maaltijd.
  if (!Array.isArray(menu)) return [];
  return menu.map(entry => {
    const servings = Number(entry?.servings);
    if (!entry || typeof entry.recipeId !== "string" || !ISO_DATE.test(entry.date || "") ||
        !(servings > 0 && servings <= 500)) return null;
    return {
      id: typeof entry.id === "string" && /^[a-z0-9-]{1,60}$/i.test(entry.id) ? entry.id : createEntryId("meal"),
      date: entry.date,
      recipeId: entry.recipeId,
      servings: Math.round(servings * 100) / 100
    };
  }).filter(Boolean).slice(0, 2000);
}

function normalizeShopping(shopping) {
  // Per week: afgevinkte boodschappen en zelf toegevoegde items.
  const result = {};
  if (!shopping || typeof shopping !== "object" || Array.isArray(shopping)) return result;
  for (const [week, data] of Object.entries(shopping)) {
    if (!ISO_DATE.test(week) || !data || typeof data !== "object") continue;
    const checked = Array.isArray(data.checked)
      ? [...new Set(data.checked.filter(key => typeof key === "string" && key.length <= 300))].slice(0, 1000)
      : [];
    const extras = Array.isArray(data.extras) ? data.extras.map(item => {
      const text = cleanText(item?.text, 80);
      return text ? { id: typeof item.id === "string" ? item.id.slice(0, 60) : createEntryId("extra"), text, checked: Boolean(item.checked) } : null;
    }).filter(Boolean).slice(0, 200) : [];
    if (checked.length || extras.length) result[week] = { checked, extras };
  }
  return result;
}

function createEntryId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/* ---------- Getallen, bedragen en eenheden ---------- */

const numberFormat = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 2 });
const moneyFormat = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" });
const UNICODE_FRACTIONS = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };

function parseNumber(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  let text = String(value ?? "").trim().replace(/€/g, "").replace(/\s+/g, "");
  if (!text) return NaN;
  if (text.includes(",") && text.includes(".")) text = text.replace(/\./g, "");
  text = text.replace(",", ".");
  return /^\d*\.?\d+$/.test(text) ? Number(text) : NaN;
}

function parseAmount(value) {
  const text = String(value ?? "").trim();
  if (!text) return NaN;
  let match = /^(\d+)?\s*([½¼¾⅓⅔])$/.exec(text);
  if (match) return Number(match[1] || 0) + UNICODE_FRACTIONS[match[2]];
  match = /^(?:(\d+)\s+)?(\d+)\/(\d+)$/.exec(text);
  if (match && Number(match[3])) return Number(match[1] || 0) + Number(match[2]) / Number(match[3]);
  return parseNumber(text);
}

function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatNumber(value) {
  return numberFormat.format(Math.round(value * 100) / 100 + 0);
}

function formatMoney(value) {
  return moneyFormat.format(roundMoney(value) + 0);
}

function formatInputNumber(value) {
  return String(Math.round(value * 100) / 100);
}

function formatDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? isoDate
    : date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });
}

function unitInfo(unit) {
  const key = String(unit ?? "").trim().toLocaleLowerCase("nl").replace(/\.$/, "");
  if (Object.hasOwn(UNIT_DEFINITIONS, key)) {
    const [dimension, factor] = UNIT_DEFINITIONS[key];
    return { dimension, factor, label: key || "stuks" };
  }
  // Onbekende eenheden (teentje, blik, bos...) zijn alleen vergelijkbaar met dezelfde eenheid.
  return { dimension: `eigen:${key.replace(/s$/, "")}`, factor: 1, label: key };
}

/* ---------- Tijd ---------- */

function timeSummary(times) {
  if (!times) return null;
  const parts = TIME_PARTS.map(part => ({ ...part, minutes: times[part.key] })).filter(part => part.minutes > 0);
  if (!parts.length) return null;
  const sum = parts.reduce((total, part) => total + part.minutes, 0);
  const longest = Math.max(...parts.map(part => part.minutes));
  const requestedOverlap = times.overlap > 0 ? times.overlap : 0;
  // Gelijktijdige tijd wordt één keer geteld; het totaal is nooit korter dan de langste fase.
  const overlap = Math.min(requestedOverlap, sum - longest);
  return { parts, sum, overlap, requestedOverlap, total: sum - overlap };
}

function formatMinutes(minutes) {
  const rounded = Math.round(minutes);
  if (rounded < 60) return `${rounded} min`;
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  return rest ? `${hours} uur ${rest} min` : `${hours} uur`;
}

function recipeTimeLabel(recipe) {
  const summary = timeSummary(recipe.times);
  return summary ? formatMinutes(summary.total) : (recipe.time || "");
}

/* ---------- Porties ---------- */

function baseServings(recipe) {
  return Number(recipe.servings) || 1;
}

function scaleFactor(recipe, targetServings) {
  const base = baseServings(recipe);
  return (Number(targetServings) || base) / base;
}

function memberById(id) {
  return id ? state.settings.household.find(member => member.id === id) || null : null;
}

function personPortion(entry) {
  if (entry.portion !== null && entry.portion !== undefined) return entry.portion;
  return memberById(entry.member)?.portion ?? DEFAULT_PERSON_PORTION;
}

function partyPeople(plan) {
  return plan?.people?.length || 0;
}

function partyServings(plan) {
  return (plan?.people || []).reduce((total, entry) => total + personPortion(entry), 0);
}

function planServings(recipe) {
  const plan = recipe.portionPlan;
  if (!plan) return null;
  if (plan.manual !== null) return plan.manual;
  const calculated = partyServings(plan);
  return calculated > 0 ? calculated : null;
}

function ensureView(recipe) {
  if (view.recipeId !== recipe.id) {
    view = {
      recipeId: recipe.id,
      servings: planServings(recipe) ?? baseServings(recipe),
      checked: new Set(),
      openInfo: new Set(),
      timeOpen: false,
      partyOpen: false,
      costOpen: false
    };
  }
  return view;
}

/* ---------- Kosten ---------- */

function packMath(neededBase, packBase, price) {
  const ratio = neededBase / packBase;
  const packs = Math.max(1, Math.ceil(ratio - 1e-9));
  let leftoverBase = packs * packBase - neededBase;
  if (leftoverBase < packBase * 1e-9) leftoverBase = 0;
  const spend = roundMoney(packs * price);
  const usedRaw = ratio * price;
  // Verbruikt + over is altijd precies gelijk aan de uitgave, ook na afronden.
  const used = Math.min(spend, roundMoney(usedRaw));
  return { ratio, packs, leftoverBase, spend, usedRaw, used, leftoverValue: roundMoney(spend - used) };
}

function ingredientCost(item, recipe, targetServings) {
  const product = item.product;
  if (!product) return { status: "none" };
  if (!(product.packSize > 0) || product.price === null) return { status: "incomplete" };
  const amount = parseAmount(item.amount);
  if (!Number.isFinite(amount) || amount <= 0) return { status: "noAmount" };
  const need = unitInfo(item.unit);
  const pack = unitInfo(product.packUnit);
  if (need.dimension !== pack.dimension) return { status: "mismatch", need, pack };
  const neededBase = amount * scaleFactor(recipe, targetServings) * need.factor;
  const packBase = product.packSize * pack.factor;
  return { status: "ok", need, pack, neededBase, packBase, ...packMath(neededBase, packBase, product.price) };
}

function productKey(product, dimension) {
  if (!product.brand && !product.productName) return null;
  return [product.brand, product.productName, product.store, product.packSize, product.packUnit, product.price, dimension]
    .join("|").toLocaleLowerCase("nl");
}

function recipeCosts(recipe, targetServings) {
  const rows = recipe.ingredients.map((item, index) => ({ item, index, cost: ingredientCost(item, recipe, targetServings) }));
  // Hetzelfde product op meerdere regels (bijv. suiker voor deeg en vulling) komt uit dezelfde verpakking(en).
  const groups = [];
  const byKey = new Map();
  for (const row of rows.filter(entry => entry.cost.status === "ok")) {
    const key = productKey(row.item.product, row.cost.pack.dimension);
    let group = key ? byKey.get(key) : null;
    if (!group) {
      group = { product: row.item.product, pack: row.cost.pack, packBase: row.cost.packBase, neededBase: 0, rows: [] };
      groups.push(group);
      if (key) byKey.set(key, group);
    }
    group.neededBase += row.cost.neededBase;
    group.rows.push(row);
  }
  groups.forEach(group => Object.assign(group, packMath(group.neededBase, group.packBase, group.product.price)));
  const spend = roundMoney(groups.reduce((total, group) => total + group.spend, 0));
  const used = Math.min(spend, roundMoney(groups.reduce((total, group) => total + group.usedRaw, 0)));
  return {
    rows,
    groups,
    spend,
    used,
    leftover: roundMoney(spend - used),
    withProduct: rows.filter(row => row.item.product).length,
    skipped: rows.filter(row => row.item.product && row.cost.status !== "ok")
  };
}

function packAmountLabel(product, packs) {
  const unit = product.packUnit || "stuks";
  return `${packs} × ${formatNumber(product.packSize)} ${unit}`;
}

function quantityLabel(baseValue, info, unitText) {
  return `${formatNumber(baseValue / info.factor)} ${unitText || "stuks"}`;
}

function openImageDatabase() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("Deze browser ondersteunt geen lokale afbeeldingsopslag."));
  if (!imageDbPromise) {
    imageDbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(IMAGE_DB_NAME, IMAGE_DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("images")) database.createObjectStore("images", { keyPath: "id" });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("De afbeeldingsopslag kon niet worden geopend."));
      request.onblocked = () => reject(new Error("De afbeeldingsopslag is geblokkeerd door een ander geopend Keukenmaat-venster."));
    }).catch(error => {
      imageDbPromise = null;
      throw error;
    });
  }
  return imageDbPromise;
}

async function getStoredImage(id) {
  const database = await openImageDatabase();
  return new Promise((resolve, reject) => {
    const request = database.transaction("images", "readonly").objectStore("images").get(id);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("De afbeelding kon niet worden gelezen."));
  });
}

async function storeImage(id, blob) {
  const database = await openImageDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    transaction.objectStore("images").put({ id, blob, type: blob.type });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("De afbeelding kon niet worden opgeslagen."));
    transaction.onabort = () => reject(transaction.error || new Error("Het opslaan van de afbeelding is afgebroken."));
  });
}

async function deleteStoredImage(id) {
  const database = await openImageDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    transaction.objectStore("images").delete(id);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("De oude afbeelding kon niet worden verwijderd."));
  });
}

async function getImageObjectUrl(id) {
  if (imageObjectUrls.has(id)) return imageObjectUrls.get(id);
  const record = await getStoredImage(id);
  if (!record || !(record.blob instanceof Blob)) throw new Error("De afbeelding ontbreekt in de lokale afbeeldingsopslag.");
  const url = URL.createObjectURL(record.blob);
  imageObjectUrls.set(id, url);
  return url;
}

function recipeImageMarkup(image, alt, className = "") {
  if (!image) return `<div class="no-recipe-image ${className}" role="img" aria-label="Geen afbeelding toegevoegd"></div>`;
  if (image.startsWith("idb:")) {
    return `<img class="${className}" data-image-id="${escapeHtml(image.slice(4))}" alt="${escapeHtml(alt)}">`;
  }
  return `<img class="${className}" src="${escapeHtml(image)}" alt="${escapeHtml(alt)}">`;
}

async function hydrateRecipeImages() {
  const images = $$("img[data-image-id]");
  await Promise.all(images.map(async image => {
    try {
      const url = await getImageObjectUrl(image.dataset.imageId);
      if (image.isConnected) image.src = url;
    } catch (error) {
      console.error("Keukenmaat kon een receptafbeelding niet laden.", error);
      if (image.isConnected) image.replaceWith(Object.assign(document.createElement("span"), {
        className: "image-load-error",
        textContent: "Afbeelding niet beschikbaar"
      }));
    }
  }));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    $("#save-status").textContent = "Op dit apparaat opgeslagen";
    return true;
  } catch (error) {
    $("#save-status").textContent = "Opslaan mislukt";
    showToast("Opslaan is niet gelukt. Maak een reservekopie of verwijder ongebruikte recepten.");
    console.error("Keukenmaat kon recepten niet opslaan.", error);
    return false;
  }
}

function icon(name, className = "icon") {
  return `<svg class="${className}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function recipeById(id) {
  return state.recipes.find(recipe => recipe.id === id) || null;
}

function visibleRecipes() {
  const query = searchQuery.trim().toLocaleLowerCase("nl");
  return state.recipes.filter(recipe => {
    const categoryMatches = activeCategory === "Alle recepten" || recipe.category === activeCategory;
    const searchableText = [
      recipe.name,
      recipe.category,
      recipe.description,
      recipe.allergens,
      ...recipe.ingredients.map(item => item.name),
      ...recipe.ingredients.map(item => item.product ? [item.product.brand, item.product.productName, item.product.store].join(" ") : ""),
      ...recipe.steps
    ].join(" ").toLocaleLowerCase("nl");
    return categoryMatches && (!query || searchableText.includes(query));
  }).sort((a, b) => a.name.localeCompare(b.name, "nl"));
}

function formatAmount(amount, recipe, targetServings) {
  const parsed = parseAmount(amount);
  if (!Number.isFinite(parsed)) return escapeHtml(amount || "");
  const factor = scaleFactor(recipe, targetServings);
  if (Math.abs(factor - 1) < 1e-9) return escapeHtml(String(amount).trim());
  return escapeHtml(formatNumber(parsed * factor));
}

function renderCostDetail(item, cost) {
  if (cost.status === "incomplete") return '<p class="info-note">Vul verpakkingsgrootte en prijs in via <strong>Bewerken</strong> om de kosten te berekenen.</p>';
  if (cost.status === "noAmount") return '<p class="info-note">Het recept noemt geen meetbare hoeveelheid, dus de kosten zijn niet berekend.</p>';
  if (cost.status === "mismatch") {
    return `<p class="info-note">Het recept rekent in ${escapeHtml(cost.need.label || "stuks")}, de verpakking in ${escapeHtml(cost.pack.label || "stuks")}. Die zijn niet om te rekenen; gebruik dezelfde soort eenheid (gewicht, inhoud of stuks).</p>`;
  }
  const product = item.product;
  const boughtBase = cost.packs * cost.packBase;
  const usedPercent = Math.min(100, (cost.neededBase / boughtBase) * 100);
  const needLabel = `${cost.packs} ${cost.packs === 1 ? "verpakking" : "verpakkingen"} (${packAmountLabel(product, cost.packs)})`;
  const usedLabel = quantityLabel(cost.neededBase, cost.need, item.unit);
  const leftoverLabel = quantityLabel(cost.leftoverBase, cost.pack, product.packUnit);
  return `
    <div class="pack-bar" style="--packs:${Math.min(cost.packs, 24)}" role="img" aria-label="Nodig: ${escapeHtml(needLabel)}. Gebruikt: ${escapeHtml(usedLabel)}. Over: ${escapeHtml(leftoverLabel)}.">
      <span class="pack-used" style="width:${usedPercent.toFixed(2)}%"></span>
    </div>
    <ul class="pack-legend">
      <li><span class="legend-key key-need" aria-hidden="true"></span>Nodig <strong>${escapeHtml(needLabel)}</strong></li>
      <li><span class="legend-key key-used" aria-hidden="true"></span>Gebruikt <strong>${escapeHtml(usedLabel)}</strong></li>
      <li><span class="legend-key key-left" aria-hidden="true"></span>Over <strong>${escapeHtml(leftoverLabel)}</strong></li>
    </ul>
    <dl class="cost-lines">
      <div class="cost-line-strong"><dt>Je betaalt</dt><dd>${formatMoney(cost.spend)}</dd></div>
      <div><dt>Verbruikt in dit recept</dt><dd>≈ ${formatMoney(cost.used)}</dd></div>
      <div><dt>Waarde van wat overblijft</dt><dd>≈ ${formatMoney(cost.leftoverValue)}</dd></div>
    </dl>`;
}

function renderIngredientInfo(item, cost) {
  const product = item.product;
  const title = [product.brand, product.productName].filter(Boolean).join(" · ") || item.name;
  const meta = [];
  if (product.store) meta.push(`<div><dt>Winkel</dt><dd>${escapeHtml(product.store)}</dd></div>`);
  if (product.packSize) meta.push(`<div><dt>Verpakking</dt><dd>${formatNumber(product.packSize)} ${escapeHtml(product.packUnit || "stuks")}</dd></div>`);
  if (product.price !== null) meta.push(`<div><dt>Prijs per verpakking</dt><dd>${formatMoney(product.price)}</dd></div>`);
  if (product.priceDate) meta.push(`<div><dt>Prijs bijgewerkt</dt><dd>${escapeHtml(formatDate(product.priceDate))}</dd></div>`);
  return `<p class="info-title">${escapeHtml(title)}</p>${meta.length ? `<dl class="info-meta">${meta.join("")}</dl>` : ""}${renderCostDetail(item, cost)}`;
}

function renderIngredientItems(recipe, targetServings) {
  return recipe.ingredients.map((item, index) => {
    const amount = formatAmount(item.amount, recipe, targetServings);
    const unit = item.unit ? ` ${escapeHtml(item.unit)}` : "";
    const checked = view.checked?.has(index);
    const hasInfo = Boolean(item.product);
    const open = hasInfo && view.openInfo?.has(index);
    const cost = hasInfo ? ingredientCost(item, recipe, targetServings) : null;
    const buttonValue = cost?.status === "ok" ? formatMoney(cost.used) : "Info";
    return `<li class="ingredient-item${hasInfo ? " has-info" : ""}${open ? " info-open" : ""}">
      <div class="ingredient-line">
        <label class="ingredient-row${checked ? " checked" : ""}"><input type="checkbox" data-ingredient-check="${index}"${checked ? " checked" : ""}><span class="ingredient-text"><span class="ingredient-amount">${amount}${unit}</span>${escapeHtml(item.name)}</span></label>
        ${hasInfo ? `<button type="button" class="ingredient-info-button" data-ingredient-info="${index}" aria-expanded="${open}" aria-controls="ingredient-info-${index}" aria-label="Product en kosten: ${escapeHtml(item.name)}" title="Product, winkel en kosten"><span aria-hidden="true">ⓘ</span> ${buttonValue}</button>` : ""}
      </div>
      ${hasInfo ? `<div class="ingredient-info" id="ingredient-info-${index}">${renderIngredientInfo(item, cost)}</div>` : ""}
    </li>`;
  }).join("");
}

function renderIngredients(recipe, targetServings = recipe.servings) {
  if (!recipe.ingredients.length) return '<p class="empty-ingredients">Nog geen ingrediënten toegevoegd.</p>';
  return `<ul class="ingredient-list">${renderIngredientItems(recipe, targetServings)}</ul>`;
}

function renderTimeBreakdown(recipe) {
  const summary = timeSummary(recipe.times);
  if (!summary) {
    return `<p class="popover-title">Totale tijd</p><p class="popover-text">${recipe.time ? `Opgegeven als “${escapeHtml(recipe.time)}”. ` : ""}Er is nog geen uitsplitsing ingevuld. Voeg die toe via <strong>Bewerken</strong>.</p>`;
  }
  return `<p class="popover-title">Zo is de tijd opgebouwd</p>
    <dl class="time-breakdown">
      ${summary.parts.map(part => `<div><dt>${part.label}</dt><dd>${formatMinutes(part.minutes)}</dd></div>`).join("")}
      ${summary.overlap ? `<div class="time-overlap"><dt>Tegelijk, niet dubbel geteld</dt><dd>− ${formatMinutes(summary.overlap)}</dd></div>` : ""}
      <div class="time-total"><dt>Totaal</dt><dd>${formatMinutes(summary.total)}</dd></div>
    </dl>
    ${summary.requestedOverlap > summary.overlap ? `<p class="popover-text">De gelijktijdige tijd telt voor maximaal ${formatMinutes(summary.overlap)} mee: het totaal kan niet korter zijn dan de langste fase.</p>` : ""}`;
}

function partyFactText(recipe) {
  const plan = recipe.portionPlan;
  const base = baseServings(recipe);
  const servings = view.servings;
  const value = `${formatNumber(servings)} ${servings === 1 ? "portie" : "porties"}`;
  const people = partyPeople(plan);
  let note = "Standaard recept · aanpassen";
  if (plan?.manual !== null && plan?.manual !== undefined) note = `Zelf ingesteld · recept ${formatNumber(base)}`;
  else if (people) note = `Voor ${people} ${people === 1 ? "persoon" : "personen"} · recept ${formatNumber(base)}`;
  else if (Math.abs(servings - base) > 1e-9) note = `Aangepast · recept ${formatNumber(base)}`;
  return { value, note };
}

function costFactText(recipe) {
  const count = recipe.ingredients.length;
  const value = `${count} ${count === 1 ? "ingrediënt" : "ingrediënten"}`;
  const costs = recipeCosts(recipe, view.servings);
  const note = costs.groups.length
    ? `${formatMoney(costs.spend)} inkoop · ≈ ${formatMoney(costs.used)} verbruikt`
    : "Kosten: nog geen prijzen";
  return { value, note };
}

function renderPartyRows(recipe) {
  const people = recipe.portionPlan?.people || [];
  if (!people.length) return '<p class="party-empty">Kies hierboven wie er mee-eet, of stel het aantal personen in.</p>';
  return people.map((entry, index) => {
    const member = memberById(entry.member);
    const portion = personPortion(entry);
    const name = member ? member.name : `Persoon ${index + 1}`;
    const overridden = member && entry.portion !== null && Math.abs(entry.portion - member.portion) > 1e-9;
    const note = member
      ? (overridden ? `Standaard ${formatNumber(member.portion)} · hier aangepast` : "Standaard eetpatroon")
      : "Niet opgeslagen";
    return `
    <div class="party-row">
      <span class="party-label"><span id="person-label-${index}">${escapeHtml(name)}</span><small>${note}</small></span>
      <span class="stepper" role="group" aria-labelledby="person-label-${index}">
        <button type="button" class="stepper-button" data-person-step="-1" data-person="${index}" aria-label="${escapeHtml(name)}: minder porties">−</button>
        <input type="number" min="0" max="10" step="${PORTION_STEP}" inputmode="decimal" data-person-portion="${index}" value="${formatInputNumber(portion)}" aria-label="Porties voor ${escapeHtml(name)}">
        <button type="button" class="stepper-button" data-person-step="1" data-person="${index}" aria-label="${escapeHtml(name)}: meer porties">+</button>
      </span>
      <span class="party-unit" aria-hidden="true">${portion === 1 ? "portie" : "porties"}</span>
      <span class="person-actions">
        ${overridden ? `<button type="button" class="link-button" data-person-action="make-default" data-person="${index}">Als standaard</button><button type="button" class="link-button" data-person-action="use-default" data-person="${index}">Terug naar ${formatNumber(member.portion)}</button>` : ""}
        ${member ? "" : `<button type="button" class="link-button" data-person-action="save-member" data-person="${index}">Bewaar als persoon</button>`}
        <button type="button" class="person-remove" data-person-action="remove" data-person="${index}" aria-label="${escapeHtml(name)} weghalen" title="Weghalen">×</button>
      </span>
    </div>`;
  }).join("");
}

function renderHouseholdChips(recipe) {
  const household = state.settings.household;
  if (!household.length) {
    return '<p class="household-empty">Nog niemand opgeslagen. Zet hieronder personen klaar en kies <strong>Bewaar als persoon</strong>: dan onthoudt de app hun standaard eetpatroon voor elk recept.</p>';
  }
  const inPlan = new Set((recipe.portionPlan?.people || []).map(entry => entry.member).filter(Boolean));
  return `<div class="member-chips">
    ${household.map(member => `<button type="button" class="member-chip" data-member-toggle="${member.id}" aria-pressed="${inPlan.has(member.id)}"><span class="chip-check" aria-hidden="true">${inPlan.has(member.id) ? "✓" : "+"}</span>${escapeHtml(member.name)}<small>${formatNumber(member.portion)}</small></button>`).join("")}
    ${household.length > 1 ? '<button type="button" class="member-chip member-chip-all" data-party-action="all-members">Iedereen</button>' : ""}
  </div>`;
}

function renderHouseholdManage() {
  const household = state.settings.household;
  return `${household.length ? household.map(member => `
    <div class="manage-row">
      <input type="text" maxlength="40" data-member-name="${member.id}" value="${escapeHtml(member.name)}" aria-label="Naam">
      <span class="manage-portion"><input type="number" min="0" max="10" step="${PORTION_STEP}" inputmode="decimal" data-member-portion="${member.id}" value="${formatInputNumber(member.portion)}" aria-label="Standaard porties voor ${escapeHtml(member.name)}"><span aria-hidden="true">porties</span></span>
      <button type="button" class="link-button danger-link" data-member-remove="${member.id}">Verwijderen</button>
    </div>`).join("") : '<p class="household-empty">Je huishouden is nog leeg.</p>'}
    <button type="button" class="small-add-button" data-party-action="add-member">+ Persoon toevoegen</button>`;
}

function renderPartyPanel(recipe) {
  const count = partyPeople(recipe.portionPlan);
  return `
    <div class="panel-heading">
      <div><h3 id="party-title">Porties voor jullie gezelschap</h3><p>Kies wie er mee-eet. Iedereen begint met zijn standaard eetpatroon; pas het per recept aan als dat nodig is. 1 is één portie zoals in het recept.</p></div>
      <button type="button" class="panel-close" data-fact="party" aria-label="Porties sluiten" title="Sluiten">×</button>
    </div>
    <div class="household" id="household-chips">${renderHouseholdChips(recipe)}</div>
    <div class="party-count-row">
      <label class="party-count-label" for="party-count">Hoeveel personen?</label>
      <span class="stepper">
        <button type="button" class="stepper-button" data-people-step="-1" aria-label="Eén persoon minder">−</button>
        <input type="number" id="party-count" min="0" max="${MAX_PEOPLE}" step="1" inputmode="numeric" value="${count}">
        <button type="button" class="stepper-button" data-people-step="1" aria-label="Eén persoon meer">+</button>
      </span>
    </div>
    <div class="party-table" id="party-people-list" role="group" aria-labelledby="party-title">${renderPartyRows(recipe)}</div>
    <div class="party-result">
      <div class="party-calculated"><span>Samen</span><strong id="party-calculated"></strong><small id="party-people"></small></div>
      <label class="party-manual">Porties gebruiken<input id="party-manual" type="number" min="0.25" max="500" step="0.25" inputmode="decimal"></label>
      <div class="party-actions">
        <button type="button" class="small-add-button" data-party-action="auto" id="party-auto">Gebruik berekening</button>
        <button type="button" class="small-add-button" data-party-action="reset">Terug naar recept</button>
      </div>
    </div>
    <p class="party-status" id="party-status" aria-live="polite"></p>
    <details class="household-manage" id="household-manage-details">
      <summary>Huishouden beheren</summary>
      <p class="panel-footnote">Namen en standaard eetpatroon gelden voor al je recepten. Wie in een recept geen eigen aantal heeft, volgt automatisch de standaard.</p>
      <div id="household-manage">${renderHouseholdManage()}</div>
    </details>`;
}

function renderCostPanel(recipe) {
  const costs = recipeCosts(recipe, view.servings);
  const heading = `<div class="panel-heading">
      <div><h3 id="cost-title">Boodschappen en kosten</h3><p>Voor ${formatNumber(view.servings)} ${view.servings === 1 ? "portie" : "porties"}. Bedragen afgerond op hele centen.</p></div>
      <button type="button" class="panel-close" data-fact="cost" aria-label="Kostenoverzicht sluiten" title="Sluiten">×</button>
    </div>`;
  if (!costs.withProduct) {
    return `${heading}<p class="panel-empty">Nog geen productinformatie. Open <strong>Bewerken</strong> en vul bij een ingrediënt onder ‘Product, winkel en prijs’ de verpakking en prijs in.</p>`;
  }
  const usedShare = costs.spend > 0 ? Math.min(100, (costs.used / costs.spend) * 100) : 0;
  const rows = costs.groups.map(group => {
    const names = group.rows.map(row => row.item.name).join(", ");
    const title = [group.product.brand, group.product.productName].filter(Boolean).join(" ");
    return `<tr>
      <th scope="row"><span>${escapeHtml(names)}</span>${title || group.product.store ? `<small>${escapeHtml([title, group.product.store].filter(Boolean).join(" · "))}</small>` : ""}</th>
      <td>${escapeHtml(packAmountLabel(group.product, group.packs))}</td>
      <td>${formatMoney(group.spend)}</td>
      <td>≈ ${formatMoney(group.used)}</td>
      <td>≈ ${formatMoney(group.leftoverValue)}<small>${escapeHtml(quantityLabel(group.leftoverBase, group.pack, group.product.packUnit))}</small></td>
    </tr>`;
  }).join("");
  const skipped = costs.skipped.length
    ? `<p class="panel-footnote">Niet meegeteld (prijs, verpakking of hoeveelheid ontbreekt, of eenheden verschillen): ${escapeHtml(costs.skipped.map(row => row.item.name).join(", "))}.</p>`
    : "";
  const withoutProduct = recipe.ingredients.length - costs.withProduct;
  return `${heading}
    ${costs.groups.length ? `
    <div class="cost-summary">
      <div class="cost-tile cost-tile-main"><span>Te kopen</span><strong>${formatMoney(costs.spend)}</strong><small>hele verpakkingen</small></div>
      <div class="cost-tile"><span>Verbruikt</span><strong>≈ ${formatMoney(costs.used)}</strong><small>gaat in het gerecht</small></div>
      <div class="cost-tile"><span>Over</span><strong>≈ ${formatMoney(costs.leftover)}</strong><small>blijft in de verpakking</small></div>
    </div>
    <div class="value-bar" role="img" aria-label="Van ${formatMoney(costs.spend)} wordt ongeveer ${formatMoney(costs.used)} verbruikt en blijft ${formatMoney(costs.leftover)} over."><span style="width:${usedShare.toFixed(2)}%"></span></div>
    <div class="table-scroll"><table class="cost-table">
      <thead><tr><th scope="col">Ingrediënt</th><th scope="col">Kopen</th><th scope="col">Uitgave</th><th scope="col">Verbruikt</th><th scope="col">Over</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>` : '<p class="panel-empty">Er is productinformatie, maar nog geen volledige verpakking met prijs om mee te rekenen.</p>'}
    ${skipped}
    ${withoutProduct ? `<p class="panel-footnote">${withoutProduct} ${withoutProduct === 1 ? "ingrediënt heeft" : "ingrediënten hebben"} nog geen productinformatie en ${withoutProduct === 1 ? "telt" : "tellen"} niet mee.</p>` : ""}
    <p class="panel-footnote">Prijzen aanpassen: <strong>Bewerken</strong> → Ingrediënten → ‘Product, winkel en prijs’.</p>`;
}

function renderSteps(recipe) {
  if (!recipe.steps.length) return '<p class="empty-steps">Nog geen bereidingsstappen toegevoegd.</p>';
  return `<ol class="steps-list">${recipe.steps.map((step, index) => `<li class="step-row"><span class="step-number">${index + 1}</span><span>${escapeHtml(step)}</span></li>`).join("")}</ol>`;
}

/* ---------- Navigatie en overzichtspagina's ---------- */

function recipeHash(id) {
  return `#/recept/${encodeURIComponent(id)}`;
}

function categoryHash(name) {
  return `#/categorie/${encodeURIComponent(name)}`;
}

function parseRoute() {
  const path = location.hash.replace(/^#\/?/, "");
  try {
    if (path === "recepten") return { page: "library" };
    if (path === "voorraad") return { page: "pantry" };
    if (path.startsWith("recept/")) return { page: "recipe", id: decodeURIComponent(path.slice(7)) };
    if (path.startsWith("categorie/")) return { page: "category", category: decodeURIComponent(path.slice(10)) };
    const plannerMatch = /^(weekmenu|boodschappen)(?:\/(\d{4}-\d{2}-\d{2}))?$/.exec(path);
    if (plannerMatch) {
      const date = plannerMatch[2] && !Number.isNaN(parseIsoDate(plannerMatch[2]).getTime()) ? plannerMatch[2] : todayIso();
      return { page: plannerMatch[1] === "weekmenu" ? "menu" : "shopping", week: weekStartOf(date) };
    }
  } catch {
    return { page: "home" };
  }
  return { page: "home" };
}

function navigate(hash) {
  if (location.hash === hash) handleRoute();
  else location.hash = hash;
}

function handleRoute() {
  route = parseRoute();
  if (route.page === "recipe" && !recipeById(route.id)) route = { page: "home" };
  if (route.page === "category" && !CATEGORIES.some(category => category.name === route.category)) route = { page: "home" };
  if (route.page === "category" && route.category === "Alle recepten") route = { page: "library" };
  if (route.page === "recipe" && state.activeRecipeId !== route.id) {
    state.activeRecipeId = route.id;
    saveState();
  }
  activeCategory = route.page === "category" ? route.category : "Alle recepten";
  const key = JSON.stringify(route);
  renderApp();
  if (key !== routeKey) {
    routeKey = key;
    window.scrollTo(0, 0);
    // Zachte overgang tussen schermen.
    const detail = $("#recipe-detail");
    detail.classList.remove("page-enter");
    void detail.offsetWidth;
    detail.classList.add("page-enter");
    // Schermlezers en toetsenbord: focus naar de nieuwe paginatitel.
    if (!pendingSearchFocus && !introRunning) $("#recipe-detail h1")?.focus({ preventScroll: true });
  }
  if (pendingSearchFocus) {
    pendingSearchFocus = false;
    $("#library-search")?.focus({ preventScroll: true });
  }
}

function setPageTheme(theme) {
  $("#recipe-detail").dataset.categoryTheme = theme;
  $(".main-content").dataset.categoryTheme = theme;
}

function recipesInCategory(name) {
  return state.recipes
    .filter(recipe => name === "Alle recepten" || recipe.category === name)
    .sort((a, b) => a.name.localeCompare(b.name, "nl"));
}

function renderRecipeCard(recipe, showCategory) {
  const time = recipeTimeLabel(recipe);
  const servings = baseServings(recipe);
  return `<a class="recipe-card" href="${recipeHash(recipe.id)}">
    <span class="card-media">${recipeImageMarkup(recipe.image, "", "card-image")}</span>
    <span class="card-body">
      ${showCategory ? `<span class="card-category">${escapeHtml(recipe.category)}</span>` : ""}
      <strong class="card-title">${escapeHtml(recipe.name)}</strong>
      ${recipe.description ? `<span class="card-description">${escapeHtml(recipe.description)}</span>` : ""}
      <span class="card-meta">
        <span>${icon("clock")}${escapeHtml(time || "Tijd onbekend")}</span>
        <span>${icon("users")}${formatNumber(servings)} ${servings === 1 ? "portie" : "porties"}</span>
        <span>${icon("basket")}${recipe.ingredients.length} ingr.</span>
      </span>
    </span>
  </a>`;
}

function renderDetail() {
  if (route.page === "library") return renderLibrary("Alle recepten");
  if (route.page === "category") return renderLibrary(route.category);
  if (route.page === "pantry") return renderPantryPage();
  if (route.page === "menu") return renderWeekMenu(route.week);
  if (route.page === "shopping") return renderShoppingPage(route.week);
  if (route.page !== "recipe") return renderHome();
  const recipe = recipeById(route.id);
  if (!recipe) return renderHome();
  const categoryThemes = {
    "Hoofdgerechten": "main",
    "Voorgerechten": "starter",
    "Bijgerechten": "side",
    "Soepen": "soup",
    "Grillgerechten": "grill",
    "Desserts": "dessert",
    "Gebak": "baking",
    "Overig": "other"
  };
  $("#recipe-detail").dataset.categoryTheme = categoryThemes[recipe.category] || "default";
  $(".main-content").dataset.categoryTheme = categoryThemes[recipe.category] || "default";
  const allergens = String(recipe.allergens || "").trim();
  ensureView(recipe);
  const partyText = partyFactText(recipe);
  const costText = costFactText(recipe);
  $("#recipe-detail").innerHTML = `
    <nav class="detail-breadcrumb" aria-label="Kruimelpad"><a href="#/recepten">Recepten</a><span aria-hidden="true">›</span><a href="${categoryHash(recipe.category)}">${escapeHtml(recipe.category)}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(recipe.name)}</span></nav>
    <header class="detail-heading">
      <div class="detail-title-group">
        <span class="category-label">${escapeHtml(recipe.category)}</span>
        <h1 class="detail-title" tabindex="-1">${escapeHtml(recipe.name)}</h1>
        ${recipe.description ? `<p class="detail-description">${escapeHtml(recipe.description)}</p>` : ""}
      </div>
      <div class="detail-actions" aria-label="Receptacties">
        <button class="icon-action is-primary" data-action="cook" title="Start kookstand">${icon("play")}<span>Kookstand</span></button>
        <button class="icon-action" data-action="add-to-menu" title="Op het weekmenu zetten">${icon("calendar")}<span>Op weekmenu</span></button>
        <button class="icon-action" data-action="edit" title="Recept bewerken">${icon("edit")}<span>Bewerken</span></button>
        <button class="icon-action danger" data-action="delete" title="Recept verwijderen">${icon("trash")}<span>Verwijderen</span></button>
      </div>
    </header>
    <div class="hero-image">${recipeImageMarkup(recipe.image, `Afbeelding bij ${recipe.name}`)}</div>
    <div class="recipe-facts">
      <div class="fact-wrap time-fact${view.timeOpen ? " open" : ""}">
        <button type="button" class="fact fact-button" data-fact="time" aria-expanded="${view.timeOpen}" aria-controls="time-breakdown">
          <span class="fact-icon" aria-hidden="true">${icon("clock")}</span><span class="fact-text"><strong>${escapeHtml(recipeTimeLabel(recipe) || "Niet ingevuld")}</strong><small>Totale tijd · uitsplitsing</small></span><span class="fact-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="fact-popover" id="time-breakdown" role="region" aria-label="Uitsplitsing van de tijd">${renderTimeBreakdown(recipe)}</div>
      </div>
      <button type="button" class="fact fact-button" data-fact="party" aria-expanded="${view.partyOpen}" aria-controls="party-panel">
        <span class="fact-icon" aria-hidden="true">${icon("users")}</span><span class="fact-text"><strong id="party-fact-value">${escapeHtml(partyText.value)}</strong><small id="party-fact-note">${escapeHtml(partyText.note)}</small></span><span class="fact-chevron" aria-hidden="true">⌄</span>
      </button>
      <button type="button" class="fact fact-button" data-fact="cost" aria-expanded="${view.costOpen}" aria-controls="cost-panel">
        <span class="fact-icon" aria-hidden="true">${icon("euro")}</span><span class="fact-text"><strong id="cost-fact-value">${escapeHtml(costText.value)}</strong><small id="cost-fact-note">${escapeHtml(costText.note)}</small></span><span class="fact-chevron" aria-hidden="true">⌄</span>
      </button>
    </div>
    <section class="fact-panel party-panel" id="party-panel" aria-labelledby="party-title"${view.partyOpen ? "" : " hidden"}>${renderPartyPanel(recipe)}</section>
    <section class="fact-panel cost-panel" id="cost-panel" aria-labelledby="cost-title"${view.costOpen ? "" : " hidden"}>${renderCostPanel(recipe)}</section>
    <div class="recipe-columns">
      <section class="content-section">
        <div class="section-title-row"><h2>Ingrediënten</h2><label class="servings-control">Porties <input id="servings-input" type="number" min="0.25" max="500" step="any" inputmode="decimal" value="${formatInputNumber(view.servings)}" aria-label="Aantal porties"></label></div>
        ${renderIngredients(recipe, view.servings)}
      </section>
      <section class="content-section">
        <div class="section-title-row"><h2>Bereiding</h2></div>
        ${renderSteps(recipe)}
      </section>
    </div>
    ${allergens ? `<aside class="allergen-note"><span class="allergen-icon">ⓘ</span><span><strong>Allergenen:</strong> ${escapeHtml(allergens)}. Controleer altijd de verpakking van de gebruikte ingrediënten.</span></aside>` : ""}
  `;
  updatePartyOutputs(recipe);
}

function renderApp() {
  renderDetail();
  updateNav();
  hydrateRecipeImages();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

const INGREDIENT_FIELDS = ["amount", "unit", "name", "brand", "productName", "store", "packSize", "packUnit", "price", "priceDate"];

function addIngredientRow(item = { amount: "", unit: "", name: "" }) {
  const product = item.product || {};
  const id = `ingredient-edit-${++ingredientRowCounter}`;
  const value = field => escapeHtml(field ?? "");
  const decimal = number => number === null || number === undefined ? "" : String(number).replace(".", ",");
  const wrapper = document.createElement("div");
  wrapper.className = "ingredient-edit-item";
  wrapper.innerHTML = `
    <div class="ingredient-edit-row">
      <input type="text" data-field="amount" inputmode="decimal" placeholder="Hoeveelheid" aria-label="Hoeveelheid" value="${value(item.amount)}">
      <input type="text" data-field="unit" placeholder="Eenheid" aria-label="Eenheid" list="unit-suggestions" value="${value(item.unit)}">
      <input type="text" data-field="name" placeholder="Ingrediënt" aria-label="Ingrediënt" value="${value(item.name)}" required>
      <button class="row-remove" type="button" aria-label="Verwijder ingrediënt" title="Verwijder ingrediënt">×</button>
    </div>
    <details class="product-fields">
      <summary>Product, winkel en prijs <span class="product-state">${item.product ? "ingevuld" : "optioneel"}</span></summary>
      <div class="product-grid">
        <label class="form-field">Merk<input data-field="brand" maxlength="60" placeholder="Bijv. huismerk" value="${value(product.brand)}"></label>
        <label class="form-field">Productnaam<input data-field="productName" maxlength="80" placeholder="Bijv. halfvolle melk" value="${value(product.productName)}"></label>
        <label class="form-field field-wide">Winkel of leverancier<input data-field="store" maxlength="60" placeholder="Waar koop je het?" value="${value(product.store)}"></label>
        <div class="form-field"><span id="${id}-pack">Verpakkingsgrootte</span>
          <span class="pack-input">
            <input data-field="packSize" inputmode="decimal" placeholder="1,5" aria-labelledby="${id}-pack" value="${value(decimal(product.packSize))}">
            <input data-field="packUnit" maxlength="20" placeholder="l" aria-label="Eenheid van de verpakking" list="unit-suggestions" value="${value(product.packUnit)}">
          </span>
        </div>
        <label class="form-field">Prijs hele verpakking (€)<input data-field="price" inputmode="decimal" placeholder="1,50" value="${value(decimal(product.price !== null && product.price !== undefined ? product.price.toFixed(2) : ""))}"></label>
        <label class="form-field">Prijs bijgewerkt op<input data-field="priceDate" type="date" value="${value(product.priceDate)}"></label>
      </div>
      <p class="product-hint">Alles is optioneel. Voor de kostenberekening zijn verpakkingsgrootte en prijs nodig, in dezelfde soort eenheid als het recept (gewicht, inhoud of stuks).</p>
    </details>`;
  $("#ingredient-editor").append(wrapper);
}

function readIngredientRow(wrapper) {
  return Object.fromEntries(INGREDIENT_FIELDS.map(field => [field, $(`[data-field="${field}"]`, wrapper).value.trim()]));
}

function validateProductFields() {
  let firstInvalid = null;
  for (const wrapper of $$(".ingredient-edit-item", $("#ingredient-editor"))) {
    const packSize = $('[data-field="packSize"]', wrapper);
    const price = $('[data-field="price"]', wrapper);
    const packValue = parseNumber(packSize.value);
    const priceValue = parseNumber(price.value);
    packSize.setCustomValidity(packSize.value.trim() && !(packValue > 0) ? "Vul een getal groter dan 0 in, bijvoorbeeld 1,5." : "");
    price.setCustomValidity(price.value.trim() && !(priceValue >= 0) ? "Vul een bedrag in, bijvoorbeeld 1,50." : "");
    const invalid = [packSize, price].find(input => !input.checkValidity());
    if (invalid && !firstInvalid) {
      $(".product-fields", wrapper).open = true;
      firstInvalid = invalid;
    }
  }
  return firstInvalid;
}

function readTimesFromForm(form) {
  const times = {};
  for (const part of TIME_PARTS) times[part.key] = cleanMinutes(form.elements[part.field].value);
  times.overlap = cleanMinutes(form.elements.timeOverlap.value);
  return normalizeTimes(times);
}

function updateTimePreview() {
  const form = $("#recipe-form");
  const summary = timeSummary(readTimesFromForm(form));
  const preview = $("#time-total-preview");
  if (!summary) {
    preview.textContent = "Totaal: nog niet ingevuld";
    return;
  }
  let text = `Totaal: ${formatMinutes(summary.total)}`;
  if (summary.requestedOverlap > summary.overlap) text += ` (gelijktijdig telt max. ${formatMinutes(summary.overlap)} mee)`;
  preview.textContent = text;
}

function addStepRow(text = "") {
  const row = document.createElement("div");
  row.className = "step-edit-row";
  row.innerHTML = `<span>${$("#step-editor").children.length + 1}</span><textarea rows="2" placeholder="Beschrijf deze stap..." aria-label="Bereidingsstap" required>${escapeHtml(text)}</textarea><button class="row-remove" type="button" aria-label="Verwijder stap" title="Verwijder stap">×</button>`;
  $("#step-editor").append(row);
}

function setEditorRows(recipe = null) {
  $("#ingredient-editor").replaceChildren();
  $("#step-editor").replaceChildren();
  ingredientRowCounter = 0;
  const ingredients = recipe?.ingredients?.length ? recipe.ingredients : [{ amount: "", unit: "", name: "" }];
  const steps = recipe?.steps?.length ? recipe.steps : [""];
  ingredients.forEach(addIngredientRow);
  steps.forEach(addStepRow);
}

function currentFormSnapshot() {
  const form = $("#recipe-form");
  return JSON.stringify({
    name: form.elements.name.value,
    category: form.elements.category.value,
    times: [...TIME_PARTS.map(part => form.elements[part.field].value), form.elements.timeOverlap.value],
    servings: form.elements.servings.value,
    allergens: form.elements.allergens.value,
    description: form.elements.description.value,
    ingredients: $$(".ingredient-edit-item", $("#ingredient-editor")).map(readIngredientRow),
    steps: $$(".step-edit-row textarea", $("#step-editor")).map(input => input.value),
    image: formImageRef,
    selectedImage: selectedImageFile
      ? [selectedImageFile.name, selectedImageFile.size, selectedImageFile.type, selectedImageFile.lastModified]
      : null
  });
}

function cleanupSelectedImage() {
  if (selectedImageUrl) URL.revokeObjectURL(selectedImageUrl);
  selectedImageUrl = null;
  selectedImageFile = null;
}

function setImageError(message = "") {
  const error = $("#image-error");
  error.textContent = message;
  error.hidden = !message;
}

async function renderImagePreview() {
  const requestId = ++previewRequest;
  const image = $("#image-preview-img");
  const placeholder = $("#image-preview-placeholder");
  const source = selectedImageUrl || formImageRef;
  setImageError();
  if (!source) {
    image.hidden = true;
    image.removeAttribute("src");
    placeholder.hidden = false;
    return;
  }
  placeholder.hidden = true;
  image.hidden = false;
  if (selectedImageUrl || !source.startsWith("idb:")) {
    image.src = selectedImageUrl || source;
    return;
  }
  image.removeAttribute("src");
  try {
    const url = await getImageObjectUrl(source.slice(4));
    if (requestId === previewRequest) image.src = url;
  } catch (error) {
    if (requestId !== previewRequest) return;
    image.hidden = true;
    placeholder.hidden = false;
    placeholder.textContent = "Afbeelding niet beschikbaar";
    setImageError("De opgeslagen afbeelding kon niet worden geladen.");
    console.error("Keukenmaat kon de voorbeeldafbeelding niet laden.", error);
  }
}

async function handleImageSelection(file) {
  if (!file) return;
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    setImageError("Kies een JPG-, PNG- of WebP-afbeelding.");
    $("#recipe-image-input").value = "";
    return;
  }
  if (file.size === 0 || file.size > MAX_IMAGE_SIZE) {
    setImageError(file.size === 0
      ? "Dit afbeeldingsbestand is leeg. Kies een ander bestand."
      : "Deze afbeelding is groter dan 5 MB. Kies een kleiner bestand.");
    $("#recipe-image-input").value = "";
    return;
  }
  try {
    const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const isJpeg = file.type === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isPng = file.type === "image/png" && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
      .every((byte, index) => bytes[index] === byte);
    const isWebp = file.type === "image/webp" &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
    if (!isJpeg && !isPng && !isWebp) {
      setImageError("Het bestand lijkt geen geldige JPG-, PNG- of WebP-afbeelding te zijn.");
      $("#recipe-image-input").value = "";
      return;
    }
  } catch (error) {
    console.error("Keukenmaat kon het afbeeldingsbestand niet controleren.", error);
    setImageError("Het afbeeldingsbestand kon niet worden gecontroleerd. Kies een ander bestand.");
    $("#recipe-image-input").value = "";
    return;
  }
  cleanupSelectedImage();
  selectedImageFile = file;
  selectedImageUrl = URL.createObjectURL(file);
  setImageError();
  renderImagePreview();
}

function openRecipeForm(recipe = null) {
  const form = $("#recipe-form");
  cleanupSelectedImage();
  form.reset();
  $("#recipe-dialog-title").textContent = recipe?.id ? "Recept bewerken" : "Nieuw recept";
  form.elements.name.value = recipe?.name || "";
  form.elements.category.value = recipe?.category || "Hoofdgerechten";
  for (const part of TIME_PARTS) form.elements[part.field].value = recipe?.times?.[part.key] ?? "";
  form.elements.timeOverlap.value = recipe?.times?.overlap ?? "";
  const legacyNote = $("#legacy-time-note");
  const hasLegacyTime = Boolean(recipe?.time && !timeSummary(recipe.times));
  legacyNote.hidden = !hasLegacyTime;
  legacyNote.textContent = hasLegacyTime
    ? `Huidige tijdsaanduiding: “${recipe.time}”. Vul de tijden hierboven in voor een uitsplitsing; laat je ze leeg, dan blijft deze tekst bewaard.`
    : "";
  updateTimePreview();
  form.elements.servings.value = recipe?.servings || 4;
  form.elements.allergens.value = recipe?.allergens || "";
  form.elements.description.value = recipe?.description || "";
  form.dataset.editId = recipe?.id || "";
  formImageRef = recipe && "image" in recipe
    ? (recipe.image === undefined ? "../assets/appeltaart.svg" : recipe.image)
    : "../assets/appeltaart.svg";
  setEditorRows(recipe);
  $("#recipe-image-input").value = "";
  $("#image-preview-placeholder").textContent = "Nog geen afbeelding gekozen";
  renderImagePreview();
  initialFormSnapshot = currentFormSnapshot();
  $("#recipe-dialog").showModal();
  form.elements.name.focus();
}

async function saveRecipeFromForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const invalidProductField = validateProductFields();
  if (invalidProductField) {
    invalidProductField.reportValidity();
    return;
  }
  if (!form.reportValidity()) return;
  const ingredients = $$(".ingredient-edit-item", $("#ingredient-editor")).map(wrapper => {
    const { amount, unit, name, ...product } = readIngredientRow(wrapper);
    return normalizeIngredient({ amount, unit, name, product });
  }).filter(item => item.name);
  const times = readTimesFromForm(form);
  const timeTotal = timeSummary(times);
  const steps = $$(".step-edit-row textarea", $("#step-editor")).map(input => input.value.trim()).filter(Boolean);
  const editId = form.dataset.editId;
  const existing = editId ? recipeById(editId) : null;
  let image = formImageRef;
  let storedImageId = null;
  if (selectedImageFile) {
    try {
      storedImageId = createImageId();
      await storeImage(storedImageId, selectedImageFile);
      image = `idb:${storedImageId}`;
    } catch (error) {
      console.error("Keukenmaat kon de gekozen afbeelding niet opslaan.", error);
      showToast(error.message || "De afbeelding kon niet worden opgeslagen. Probeer het opnieuw.");
      return;
    }
  }
  const recipe = {
    ...(existing || {}),
    id: existing?.id || `recipe-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: form.elements.name.value.trim(),
    category: form.elements.category.value,
    // Zonder uitsplitsing blijft een oude vrije-tekst-tijd bewaard.
    time: timeTotal
      ? formatMinutes(timeTotal.total)
      : (existing && !timeSummary(existing.times) ? existing.time || "" : ""),
    servings: Number(form.elements.servings.value) || 1,
    description: form.elements.description.value.trim(),
    allergens: form.elements.allergens.value.trim(),
    image,
    ingredients,
    steps
  };
  if (times) recipe.times = times;
  else delete recipe.times;
  const previousRecipes = state.recipes.slice();
  const previousActiveRecipeId = state.activeRecipeId;
  const previousCategory = activeCategory;
  const previousSearchQuery = searchQuery;
  if (existing) {
    state.recipes = state.recipes.map(item => item.id === existing.id ? recipe : item);
  } else {
    state.recipes.push(recipe);
  }
  state.activeRecipeId = recipe.id;
  activeCategory = "Alle recepten";
  searchQuery = "";
  if (!saveState()) {
    state.recipes = previousRecipes;
    state.activeRecipeId = previousActiveRecipeId;
    activeCategory = previousCategory;
    searchQuery = previousSearchQuery;
    if (storedImageId) {
      deleteStoredImage(storedImageId).catch(error => console.error("Keukenmaat kon een niet-opgeslagen afbeelding niet opruimen.", error));
    }
    return;
  }
  view = { recipeId: null };
  navigate(recipeHash(recipe.id));
  $("#recipe-dialog").close();
  cleanupSelectedImage();
  formImageRef = null;
  showToast(existing ? "Recept bijgewerkt." : "Nieuw recept opgeslagen.");
  const oldImageId = existing?.image?.startsWith("idb:") ? existing.image.slice(4) : null;
  if (oldImageId && oldImageId !== image?.slice(4) && !state.recipes.some(item => item.image === `idb:${oldImageId}`)) {
    deleteStoredImage(oldImageId).catch(error => console.error("Keukenmaat kon een vervangen afbeelding niet verwijderen.", error));
  }
}

function deleteCurrentRecipe() {
  const recipe = recipeById(state.activeRecipeId);
  if (!recipe || !confirm(`Weet je zeker dat je '${recipe.name}' wilt verwijderen?`)) return;
  const previousRecipes = state.recipes;
  const previousActiveRecipeId = state.activeRecipeId;
  const previousMenu = state.menu;
  state.recipes = state.recipes.filter(item => item.id !== recipe.id);
  state.menu = state.menu.filter(entry => entry.recipeId !== recipe.id);
  state.activeRecipeId = state.recipes[0]?.id || null;
  if (!saveState()) {
    state.recipes = previousRecipes;
    state.menu = previousMenu;
    state.activeRecipeId = previousActiveRecipeId;
    return;
  }
  navigate(categoryHash(recipe.category));
  showToast("Recept verwijderd.");
  if (recipe.image?.startsWith("idb:") && !state.recipes.some(item => item.image === recipe.image)) {
    const imageId = recipe.image.slice(4);
    const url = imageObjectUrls.get(imageId);
    if (url) URL.revokeObjectURL(url);
    imageObjectUrls.delete(imageId);
    deleteStoredImage(imageId).catch(error => console.error("Keukenmaat kon de verwijderde receptafbeelding niet opruimen.", error));
  }
}

function openCookingMode(recipeId = state.activeRecipeId) {
  const recipe = recipeById(recipeId);
  if (!recipe) return;
  if (!recipe.steps.length) {
    showToast("Voeg eerst bereidingsstappen toe aan dit recept.");
    return;
  }
  cookingRecipeId = recipe.id;
  cookingStepIndex = 0;
  renderCookingMode();
  $("#cook-dialog").showModal();
}

function renderCookingMode() {
  const recipe = recipeById(cookingRecipeId);
  if (!recipe) return;
  const total = recipe.steps.length;
  const step = cookingStepIndex < total ? cookingStepIndex : total;
  const done = step === total;
  $("#cook-content").innerHTML = `
    <div class="cook-shell">
      <header class="cook-top">
        <div class="cook-top-title"><span class="brand-mark"><svg viewBox="0 0 32 32"><path d="M9 5v8m5-8v8m-2.5-8v22M22 5c-3 4-4 8-4 13h5v9M23 5v22"/></svg></span><span><strong>KOOKSTAND</strong><small>${escapeHtml(recipe.name)}</small></span></div>
        <button class="cook-close" data-cook-action="close" aria-label="Kookstand sluiten" title="Kookstand sluiten">×</button>
      </header>
      <div class="cook-progress" aria-label="Voortgang"><span style="width:${done ? 100 : Math.round((step / total) * 100)}%"></span></div>
      <main class="cook-body">
        ${done
          ? `<span class="cook-step-label">KLAAR</span><h1 class="cook-step-title">Mooi werk, chef.</h1><p class="cook-step-copy">Alle stappen voor ${escapeHtml(recipe.name)} zijn doorlopen. Tijd om op te dienen.</p>`
          : `<span class="cook-step-label">STAP ${step + 1} VAN ${total}</span><h1 class="cook-step-title">${step === 0 ? escapeHtml(recipe.name) : "Zo maak je het"}</h1><p class="cook-step-copy">${escapeHtml(recipe.steps[step])}</p>${step === 0 ? `<div class="cook-ingredients">${recipe.ingredients.map(item => `<span class="cook-ingredient">${[formatAmount(item.amount, recipe, view.recipeId === recipe.id ? view.servings : recipe.servings), escapeHtml(item.unit), escapeHtml(item.name)].filter(Boolean).join(" ")}</span>`).join("")}</div>` : ""}`
        }
      </main>
      <footer class="cook-bottom">
        <button class="button button-light" data-cook-action="previous" ${step === 0 ? "disabled" : ""}>← Vorige</button>
        <span class="cook-step-counter">${done ? "Recept afgerond" : `Stap ${step + 1} van ${total}`}</span>
        <button class="button button-primary" data-cook-action="${done ? "close" : "next"}">${done ? "Afronden ✓" : "Volgende →"}</button>
      </footer>
    </div>`;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("De afbeelding kon niet aan de reservekopie worden toegevoegd."));
    reader.readAsDataURL(blob);
  });
}

function dataUrlToImageBlob(dataUrl) {
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl || "");
  if (!match) throw new Error("Een afbeelding in deze reservekopie heeft een ongeldig formaat.");
  const binary = atob(match[2]);
  if (!binary.length || binary.length > MAX_IMAGE_SIZE) throw new Error("Een afbeelding in de reservekopie is leeg of groter dan 5 MB.");
  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  return new Blob([bytes], { type: match[1] });
}

function createImageId() {
  return `image-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

async function exportBackup() {
  try {
    const imageIds = [...new Set(state.recipes
      .map(recipe => recipe.image?.startsWith("idb:") ? recipe.image.slice(4) : null)
      .filter(Boolean))];
    const images = await Promise.all(imageIds.map(async id => {
      const record = await getStoredImage(id);
      if (!record || !(record.blob instanceof Blob)) throw new Error("Een receptafbeelding ontbreekt. Controleer de recepten voordat je een reservekopie maakt.");
      return { id, data: await blobToDataUrl(record.blob) };
    }));
    const backup = {
      app: "Keukenmaat",
      version: 4,
      exportedAt: new Date().toISOString(),
      recipes: state.recipes,
      settings: state.settings,
      menu: state.menu,
      shopping: state.shopping,
      pantry: state.pantry,
      images
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `keukenmaat-recepten-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Reservekopie met recepten en afbeeldingen gedownload.");
  } catch (error) {
    console.error("Exporteren van reservekopie is mislukt.", error);
    showToast(error.message || "De reservekopie kon niet worden gemaakt.");
  }
}

async function importBackup(file) {
  const createdImageIds = [];
  let stateCommitted = false;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const recipes = Array.isArray(parsed) ? parsed : parsed.recipes;
    if (!Array.isArray(recipes) || !recipes.every(isValidRecipe)) {
      throw new Error("Dit bestand bevat geen geldige Keukenmaat-recepten.");
    }
    const images = Array.isArray(parsed.images) ? parsed.images : [];
    const imageData = new Map();
    for (const image of images) {
      if (!image || typeof image.id !== "string" || !/^image-[a-z0-9-]+$/i.test(image.id) || imageData.has(image.id)) {
        throw new Error("De reservekopie bevat een ongeldige of dubbele afbeelding.");
      }
      imageData.set(image.id, dataUrlToImageBlob(image.data));
    }
    const referencedImageIds = [...new Set(recipes
      .map(recipe => recipe.image?.startsWith("idb:") ? recipe.image.slice(4) : null)
      .filter(Boolean))];
    if (referencedImageIds.some(id => !imageData.has(id))) {
      throw new Error("Een receptafbeelding ontbreekt in deze reservekopie. De huidige recepten zijn niet aangepast.");
    }
    if (!confirm(`${recipes.length} recepten importeren? De huidige recepten worden vervangen.`)) return;
    const previousImageIds = [...new Set(state.recipes
      .map(recipe => recipe.image?.startsWith("idb:") ? recipe.image.slice(4) : null)
      .filter(Boolean))];
    const previousState = { ...state };
    const previousCategory = activeCategory;
    const previousSearchQuery = searchQuery;
    const importedImageIds = new Map();
    for (const id of referencedImageIds) {
      const newId = createImageId();
      await storeImage(newId, imageData.get(id));
      createdImageIds.push(newId);
      importedImageIds.set(id, newId);
    }
    state.recipes = recipes.map(recipe => normalizeRecipe({
      ...recipe,
      image: recipe.image?.startsWith("idb:")
        ? `idb:${importedImageIds.get(recipe.image.slice(4))}`
        : recipe.image
    }, Array.isArray(parsed) ? undefined : parsed.settings?.portionSizes));
    state.activeRecipeId = state.recipes[0]?.id || null;
    // Een reservekopie met huishouden zet dat terug; oudere kopieën laten het huidige huishouden staan.
    if (!Array.isArray(parsed) && Array.isArray(parsed.settings?.household)) state.settings = normalizeSettings(parsed.settings);
    // Weekmenu en boodschappen uit de reservekopie; anders alleen wat nog bij een recept hoort.
    if (!Array.isArray(parsed) && Array.isArray(parsed.menu)) {
      state.menu = normalizeMenu(parsed.menu);
      state.shopping = normalizeShopping(parsed.shopping);
    }
    // Houdbaarheid uit de reservekopie; oudere kopieën laten de huidige lijst staan.
    if (!Array.isArray(parsed) && Array.isArray(parsed.pantry)) state.pantry = normalizePantry(parsed.pantry);
    state.menu = state.menu.filter(entry => state.recipes.some(recipe => recipe.id === entry.recipeId));
    view = { recipeId: null };
    activeCategory = "Alle recepten";
    searchQuery = "";
    if (!saveState()) {
      state = previousState;
      view = { recipeId: null };
      activeCategory = previousCategory;
      searchQuery = previousSearchQuery;
      for (const id of createdImageIds) {
        await deleteStoredImage(id).catch(error => console.error("Keukenmaat kon een niet-geïmporteerde afbeelding niet opruimen.", error));
      }
      return;
    }
    stateCommitted = true;
    navigate("#/");
    for (const id of previousImageIds) {
      const url = imageObjectUrls.get(id);
      if (url) URL.revokeObjectURL(url);
      imageObjectUrls.delete(id);
      deleteStoredImage(id).catch(error => console.error("Keukenmaat kon een oude afbeelding na import niet verwijderen.", error));
    }
    showToast(`${recipes.length} recepten en hun afbeeldingen teruggezet.`);
  } catch (error) {
    console.error("Importeren van reservekopie is mislukt.", error);
    if (!stateCommitted) {
      for (const id of createdImageIds) {
        await deleteStoredImage(id).catch(cleanupError => console.error("Keukenmaat kon een niet-geïmporteerde afbeelding niet opruimen.", cleanupError));
      }
    }
    showToast(error.message || "Het reservekopiebestand kon niet worden gelezen.");
  } finally {
    $("#import-file").value = "";
  }
}

function requestRecipeDialogClose() {
  const hasChanges = currentFormSnapshot() !== initialFormSnapshot;
  if (hasChanges && !confirm("Je hebt wijzigingen die nog niet zijn opgeslagen. Wil je het venster sluiten en deze wijzigingen verliezen?")) return;
  $("#recipe-dialog").close();
}

function bindEvents() {
  $("#recipe-detail").addEventListener("click", event => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "new") openRecipeForm();
    if (action === "edit") openRecipeForm(recipeById(state.activeRecipeId));
    if (action === "cook") openCookingMode();
    if (action === "cook-recipe") openCookingMode(event.target.closest("[data-action]").dataset.recipeId);
    if (action === "plan-today") openPickerDialog(todayIso());
    if (action === "search") openSearch();
    if (route.page === "pantry") {
      handlePantryClick(event);
      return;
    }
    if (action === "delete") deleteCurrentRecipe();
    if (action === "ai-import") openAiDialog();
    if (action === "add-to-menu") openDayDialog(recipeById(state.activeRecipeId));
    if (route.page === "menu" || route.page === "shopping") {
      handlePlannerClick(event);
      return;
    }
    if (action === "new-in-category") {
      openRecipeForm({ category: route.category && route.category !== "Alle recepten" ? route.category : "Hoofdgerechten" });
    }
    if (route.page !== "recipe") return;
    const recipe = recipeById(state.activeRecipeId);
    if (!recipe) return;
    const fact = event.target.closest("[data-fact]")?.dataset.fact;
    if (fact === "time") setTimePopover(!view.timeOpen);
    if (fact === "party" || fact === "cost") toggleFactPanel(fact);
    const infoButton = event.target.closest("[data-ingredient-info]");
    if (infoButton) setIngredientInfo(infoButton, !view.openInfo.has(Number(infoButton.dataset.ingredientInfo)));
    const peopleStep = event.target.closest("[data-people-step]");
    if (peopleStep) setPeopleCount(recipe, partyPeople(recipe.portionPlan) + Number(peopleStep.dataset.peopleStep));
    const personStep = event.target.closest("[data-person-step]");
    if (personStep) {
      const index = Number(personStep.dataset.person);
      const entry = recipe.portionPlan?.people?.[index];
      const current = entry ? personPortion(entry) : DEFAULT_PERSON_PORTION;
      const next = Math.max(0, Math.min(10, current + Number(personStep.dataset.personStep) * PORTION_STEP));
      setPersonPortion(recipe, index, next, true);
    }
    const personButton = event.target.closest("[data-person-action]");
    if (personButton) personAction(recipe, personButton.dataset.personAction, Number(personButton.dataset.person));
    const memberToggle = event.target.closest("[data-member-toggle]");
    if (memberToggle) toggleMember(recipe, memberToggle.dataset.memberToggle);
    const memberRemove = event.target.closest("[data-member-remove]");
    if (memberRemove) removeMember(recipe, memberRemove.dataset.memberRemove);
    const partyAction = event.target.closest("[data-party-action]")?.dataset.partyAction;
    if (partyAction === "auto") updatePortionPlan(recipe, { manual: null });
    if (partyAction === "all-members") addAllMembers(recipe);
    if (partyAction === "add-member") addMember(recipe);
    if (partyAction === "reset") {
      delete recipe.portionPlan;
      view.servings = baseServings(recipe);
      saveState();
      refreshServingsViews(recipe);
      rerenderParty(recipe);
    }
  });
  $("#recipe-detail").addEventListener("change", event => {
    if (event.target.matches("[data-ingredient-check]")) {
      const index = Number(event.target.dataset.ingredientCheck);
      if (event.target.checked) view.checked.add(index);
      else view.checked.delete(index);
      event.target.closest(".ingredient-row").classList.toggle("checked", event.target.checked);
    }
    // Na het verlaten van een veld de getoonde waarde gelijktrekken met wat er gebruikt wordt.
    if (event.target.matches("#servings-input, #party-manual, #party-count, [data-person-portion], [data-member-name], [data-member-portion]")) {
      const recipe = recipeById(state.activeRecipeId);
      if (!recipe) return;
      requestAnimationFrame(() => {
        refreshServingsViews(recipe);
        rerenderParty(recipe);
      });
    }
  });
  $("#recipe-detail").addEventListener("input", event => {
    const recipe = recipeById(state.activeRecipeId);
    if (!recipe) return;
    const target = event.target;
    if (target.id === "servings-input" || target.id === "party-manual") setManualServings(recipe, target.value);
    if (target.id === "party-count" && target.value !== "") setPeopleCount(recipe, target.value);
    if (target.matches("[data-person-portion]") && target.value !== "") setPersonPortion(recipe, Number(target.dataset.personPortion), target.value);
    if (target.matches("[data-member-name]")) {
      const member = memberById(target.dataset.memberName);
      const name = cleanText(target.value, 40);
      if (member && name) {
        member.name = name;
        householdChanged(recipe);
      }
    }
    if (target.matches("[data-member-portion]") && target.value !== "") {
      const member = memberById(target.dataset.memberPortion);
      const portion = cleanPortion(parseNumber(target.value));
      if (member && portion !== null) {
        member.portion = portion;
        householdChanged(recipe);
      }
    }
  });
  // Hover-/focusvoorbeeld weer toestaan zodra muis of focus het element verlaat.
  $("#recipe-detail").addEventListener("mouseout", event => {
    const wrap = event.target.closest(".preview-off");
    if (wrap && !wrap.contains(event.relatedTarget)) wrap.classList.remove("preview-off");
  });
  $("#recipe-detail").addEventListener("focusout", event => {
    const wrap = event.target.closest(".preview-off");
    if (wrap && !wrap.contains(event.relatedTarget)) wrap.classList.remove("preview-off");
  });
  document.addEventListener("click", event => {
    if (view.timeOpen && !event.target.closest(".time-fact")) setTimePopover(false);
  });
  $("#new-recipe-button").addEventListener("click", () => openRecipeForm());
  $("#recipe-form").addEventListener("submit", saveRecipeFromForm);
  $("#recipe-dialog").addEventListener("click", event => {
    if (event.target.closest("[data-close-dialog]")) requestRecipeDialogClose();
  });
  $("#recipe-dialog").addEventListener("cancel", event => {
    if (currentFormSnapshot() !== initialFormSnapshot &&
        !confirm("Je hebt wijzigingen die nog niet zijn opgeslagen. Wil je het venster sluiten en deze wijzigingen verliezen?")) {
      event.preventDefault();
    }
  });
  $("#recipe-dialog").addEventListener("close", () => {
    cleanupSelectedImage();
    formImageRef = null;
  });
  $("#choose-image-button").addEventListener("click", () => $("#recipe-image-input").click());
  $("#recipe-image-input").addEventListener("change", event => handleImageSelection(event.target.files?.[0]));
  $("#remove-image-button").addEventListener("click", () => {
    cleanupSelectedImage();
    formImageRef = null;
    $("#recipe-image-input").value = "";
    $("#image-preview-placeholder").textContent = "Nog geen afbeelding gekozen";
    setImageError();
    renderImagePreview();
  });
  $("#add-ingredient").addEventListener("click", () => addIngredientRow());
  $("#ingredient-editor").addEventListener("click", event => {
    const remove = event.target.closest(".row-remove");
    if (!remove) return;
    const row = remove.closest(".ingredient-edit-item");
    if ($("#ingredient-editor").children.length > 1) row.remove();
    else row.querySelectorAll("input").forEach(input => { input.value = ""; });
  });
  $("#ingredient-editor").addEventListener("input", event => {
    if (event.target.matches('[data-field="packSize"], [data-field="price"]')) event.target.setCustomValidity("");
  });
  $("#time-fields").addEventListener("input", updateTimePreview);
  $("#add-step").addEventListener("click", () => addStepRow());
  $("#step-editor").addEventListener("click", event => {
    const remove = event.target.closest(".row-remove");
    if (!remove) return;
    const row = remove.closest(".step-edit-row");
    if ($("#step-editor").children.length > 1) row.remove();
    else row.querySelector("textarea").value = "";
    $$(".step-edit-row span", $("#step-editor")).forEach((label, index) => { label.textContent = index + 1; });
  });
  $("#cook-content").addEventListener("click", event => {
    const action = event.target.closest("[data-cook-action]")?.dataset.cookAction;
    if (!action) return;
    if (action === "close") { $("#cook-dialog").close(); return; }
    if (action === "previous") cookingStepIndex = Math.max(0, cookingStepIndex - 1);
    if (action === "next") cookingStepIndex++;
    renderCookingMode();
  });
  $("#cook-dialog").addEventListener("click", event => {
    if (event.target === $("#cook-dialog")) $("#cook-dialog").close();
  });
  $("#export-button").addEventListener("click", exportBackup);
  $("#import-file").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (file) importBackup(file);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && introRunning) {
      event.preventDefault();
      finishIntro();
      return;
    }
    if (event.key === "Escape" && !anyDialogOpen()) {
      const openInfo = event.target.closest?.(".ingredient-item.info-open");
      if (openInfo) {
        const button = $(".ingredient-info-button", openInfo);
        setIngredientInfo(button, false);
        button.focus();
        return;
      }
      if (view.timeOpen) {
        setTimePopover(false);
        $(".time-fact .fact-button")?.focus();
        return;
      }
      const panel = event.target.closest?.(".fact-panel");
      if (panel && !panel.hidden) {
        toggleFactPanel(panel.id.replace("-panel", ""));
        return;
      }
    }
    if (event.key === "Escape" && $("#recipe-dialog").open) {
      event.preventDefault();
      requestRecipeDialogClose();
      return;
    }
    if (event.key === "Escape" && $("#cook-dialog").open) {
      event.preventDefault();
      $("#cook-dialog").close();
      return;
    }
    if (event.key === "/" && !event.target.matches("input,textarea,select") && !anyDialogOpen() && !introRunning) {
      event.preventDefault();
      openSearch();
    }
    if ($("#cook-dialog").open && event.key === "ArrowRight") {
      cookingStepIndex = Math.min(recipeById(cookingRecipeId).steps.length, cookingStepIndex + 1);
      renderCookingMode();
    }
    if ($("#cook-dialog").open && event.key === "ArrowLeft") {
      cookingStepIndex = Math.max(0, cookingStepIndex - 1);
      renderCookingMode();
    }
  });
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    $("#install-button").hidden = false;
  });
  $("#install-button").addEventListener("click", async () => {
    if ($("#more-dialog").open) $("#more-dialog").close();
    if (!deferredInstallPrompt) {
      showToast("Gebruik het menu van je browser en kies 'Installeren' of 'Toevoegen aan startscherm'.");
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $("#install-button").hidden = true;
  });
}

function updatePartyOutputs(recipe) {
  const plan = recipe.portionPlan;
  const people = partyPeople(plan);
  const calculated = partyServings(plan);
  const manualActive = plan?.manual !== null && plan?.manual !== undefined;
  const calculatedOutput = $("#party-calculated");
  if (!calculatedOutput) return;
  calculatedOutput.textContent = people ? `${formatNumber(calculated)} ${calculated === 1 ? "portie" : "porties"}` : "—";
  $("#party-people").textContent = people ? `voor ${people} ${people === 1 ? "persoon" : "personen"}` : "Nog niemand gekozen";
  const manualInput = $("#party-manual");
  if (document.activeElement !== manualInput) manualInput.value = formatInputNumber(view.servings);
  $("#party-auto").disabled = !(manualActive && people && calculated > 0);
  const countInput = $("#party-count");
  if (document.activeElement !== countInput) countInput.value = String(people);
  $$("[data-person-portion]").forEach(input => {
    const entry = plan?.people?.[Number(input.dataset.personPortion)];
    const portion = entry ? personPortion(entry) : 0;
    if (document.activeElement !== input) input.value = formatInputNumber(portion);
    const unit = input.closest(".party-row")?.querySelector(".party-unit");
    if (unit) unit.textContent = portion === 1 ? "portie" : "porties";
  });
  const base = baseServings(recipe);
  let status = `Hoeveelheden gelden voor ${formatNumber(view.servings)} porties (recept: ${formatNumber(base)}).`;
  if (manualActive) status += " Je hebt het aantal zelf ingesteld.";
  else if (people && calculated <= 0) status += " Geef minstens één persoon meer dan 0 porties.";
  $("#party-status").textContent = status;
}

function refreshServingsViews(recipe) {
  const servingsInput = $("#servings-input");
  if (servingsInput && document.activeElement !== servingsInput) servingsInput.value = formatInputNumber(view.servings);
  const partyText = partyFactText(recipe);
  const costText = costFactText(recipe);
  if ($("#party-fact-value")) {
    $("#party-fact-value").textContent = partyText.value;
    $("#party-fact-note").textContent = partyText.note;
    $("#cost-fact-value").textContent = costText.value;
    $("#cost-fact-note").textContent = costText.note;
  }
  updatePartyOutputs(recipe);
  const list = $(".ingredient-list");
  if (list) list.innerHTML = renderIngredientItems(recipe, view.servings);
  const costPanel = $("#cost-panel");
  if (costPanel) costPanel.innerHTML = renderCostPanel(recipe);
}

function updatePortionPlan(recipe, changes) {
  const current = recipe.portionPlan || { people: [], manual: null };
  const next = normalizePlan({
    people: changes.people ?? current.people,
    manual: "manual" in changes ? changes.manual : current.manual
  });
  if (next) recipe.portionPlan = next;
  else delete recipe.portionPlan;
  view.servings = planServings(recipe) ?? baseServings(recipe);
  saveState();
  refreshServingsViews(recipe);
}

function setManualServings(recipe, rawValue) {
  const value = parseNumber(rawValue);
  if (!Number.isFinite(value) || value <= 0) return;
  const servings = Math.max(0.25, Math.min(500, value));
  const people = partyPeople(recipe.portionPlan);
  // Zonder gezelschap en terug op het receptaantal: geen aparte instelling bewaren.
  const manual = !people && Math.abs(servings - baseServings(recipe)) < 1e-9 ? null : servings;
  updatePortionPlan(recipe, { manual });
}

function focusSelectorFor(element) {
  if (!element || element === document.body || !element.closest?.("#party-panel")) return null;
  if (element.id) return `#${element.id}`;
  const data = [...element.attributes].filter(attribute => attribute.name.startsWith("data-"));
  return data.length ? element.tagName.toLowerCase() + data.map(attribute => `[${attribute.name}="${CSS.escape(attribute.value)}"]`).join("") : null;
}

function rerenderParty(recipe, { manage = false, focus = null } = {}) {
  const chips = $("#household-chips");
  if (!chips) return;
  // Focus bewaren als het element na opnieuw tekenen nog bestaat.
  focus = focus || focusSelectorFor(document.activeElement);
  chips.innerHTML = renderHouseholdChips(recipe);
  $("#party-people-list").innerHTML = renderPartyRows(recipe);
  if (manage) $("#household-manage").innerHTML = renderHouseholdManage();
  updatePartyOutputs(recipe);
  if (focus) ($(focus) || $("#party-count"))?.focus({ preventScroll: true });
}

function currentPeople(recipe) {
  return (recipe.portionPlan?.people || []).map(entry => ({ ...entry }));
}

function setPeople(recipe, people, focus) {
  updatePortionPlan(recipe, { people, manual: null });
  rerenderParty(recipe, { focus });
}

function setPeopleCount(recipe, rawCount) {
  const count = Math.max(0, Math.min(MAX_PEOPLE, Math.round(Number(rawCount)) || 0));
  const people = currentPeople(recipe).slice(0, count);
  while (people.length < count) people.push({ member: null, portion: DEFAULT_PERSON_PORTION });
  const changed = people.length !== partyPeople(recipe.portionPlan);
  updatePortionPlan(recipe, { people, manual: null });
  if (changed) rerenderParty(recipe);
}

function setPersonPortion(recipe, index, rawValue, rerender = false) {
  const value = parseNumber(rawValue);
  if (!Number.isFinite(value) || value < 0 || value > 10) return;
  const people = currentPeople(recipe);
  if (index < 0 || index >= people.length) return;
  const rounded = Math.round(value * 100) / 100;
  const member = memberById(people[index].member);
  // Gelijk aan de standaard: geen afwijking bewaren, zodat de persoon de standaard blijft volgen.
  people[index].portion = member && Math.abs(rounded - member.portion) < 1e-9 ? null : rounded;
  if (rerender) setPeople(recipe, people, `[data-person-step="${rawValue > personPortion(currentPeople(recipe)[index]) ? 1 : -1}"][data-person="${index}"]`);
  else {
    updatePortionPlan(recipe, { people, manual: null });
    const note = $$(".party-row")[index]?.querySelector(".party-label small");
    if (note && member) note.textContent = people[index].portion === null ? "Standaard eetpatroon" : `Standaard ${formatNumber(member.portion)} · hier aangepast`;
  }
}

function createMemberId() {
  return `member-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function personAction(recipe, action, index) {
  const people = currentPeople(recipe);
  const entry = people[index];
  if (!entry) return;
  const member = memberById(entry.member);
  if (action === "remove") {
    people.splice(index, 1);
    setPeople(recipe, people, "#party-count");
    return;
  }
  if (action === "use-default") {
    entry.portion = null;
    setPeople(recipe, people, `[data-person-portion="${index}"]`);
    return;
  }
  if (action === "make-default" && member) {
    member.portion = entry.portion;
    entry.portion = null;
    setPeople(recipe, people, `[data-person-portion="${index}"]`);
    $("#household-manage").innerHTML = renderHouseholdManage();
    showToast(`${member.name} eet voortaan standaard ${formatNumber(member.portion)} ${member.portion === 1 ? "portie" : "porties"}.`);
    return;
  }
  if (action === "save-member" && !member) {
    if (state.settings.household.length >= MAX_PEOPLE) {
      showToast("Je huishouden is vol.");
      return;
    }
    const name = cleanText(prompt("Hoe heet deze persoon?", "") || "", 40);
    if (!name) return;
    const newMember = { id: createMemberId(), name, portion: personPortion(entry) };
    state.settings.household.push(newMember);
    people[index] = { member: newMember.id, portion: null };
    setPeople(recipe, people, `[data-person-portion="${index}"]`);
    $("#household-manage").innerHTML = renderHouseholdManage();
    showToast(`${name} is bewaard met ${formatNumber(newMember.portion)} ${newMember.portion === 1 ? "portie" : "porties"} als standaard.`);
  }
}

function toggleMember(recipe, memberId) {
  const people = currentPeople(recipe);
  const index = people.findIndex(entry => entry.member === memberId);
  if (index >= 0) people.splice(index, 1);
  else people.push({ member: memberId, portion: null });
  setPeople(recipe, people, `[data-member-toggle="${memberId}"]`);
}

function addAllMembers(recipe) {
  const people = currentPeople(recipe);
  const present = new Set(people.map(entry => entry.member));
  for (const member of state.settings.household) {
    if (!present.has(member.id)) people.push({ member: member.id, portion: null });
  }
  setPeople(recipe, people.slice(0, MAX_PEOPLE), "[data-party-action='all-members']");
}

function householdChanged(recipe, { manage = false, focus = null } = {}) {
  view.servings = planServings(recipe) ?? baseServings(recipe);
  saveState();
  refreshServingsViews(recipe);
  rerenderParty(recipe, { manage, focus });
}

function addMember(recipe) {
  if (state.settings.household.length >= MAX_PEOPLE) return;
  const member = { id: createMemberId(), name: `Persoon ${state.settings.household.length + 1}`, portion: DEFAULT_PERSON_PORTION };
  state.settings.household.push(member);
  householdChanged(recipe, { manage: true, focus: `[data-member-name="${member.id}"]` });
  $(`[data-member-name="${member.id}"]`)?.select();
}

function removeMember(recipe, memberId) {
  const member = memberById(memberId);
  if (!member || !confirm(`${member.name} uit je huishouden verwijderen? In recepten blijft deze persoon staan als gewone persoon met hetzelfde aantal porties.`)) return;
  for (const item of state.recipes) {
    item.portionPlan?.people?.forEach(entry => {
      if (entry.member === memberId) {
        entry.portion = personPortion(entry);
        entry.member = null;
      }
    });
  }
  state.settings.household = state.settings.household.filter(entry => entry.id !== memberId);
  householdChanged(recipe, { manage: true, focus: "[data-party-action='add-member']" });
}

function setTimePopover(open) {
  const wrap = $(".time-fact");
  if (!wrap) return;
  view.timeOpen = open;
  wrap.classList.toggle("open", open);
  if (!open) wrap.classList.add("preview-off");
  $("[data-fact='time']", wrap).setAttribute("aria-expanded", String(open));
}

function toggleFactPanel(kind) {
  const key = `${kind}Open`;
  view[key] = !view[key];
  const panel = $(`#${kind}-panel`);
  panel.hidden = !view[key];
  $$(`[data-fact='${kind}']`).forEach(button => {
    if (button.hasAttribute("aria-expanded")) button.setAttribute("aria-expanded", String(view[key]));
  });
  if (view[key]) panel.querySelector("input, button:not(.panel-close)")?.focus({ preventScroll: true });
  else $(`.fact-button[data-fact='${kind}']`)?.focus();
}

function setIngredientInfo(button, open) {
  const index = Number(button.dataset.ingredientInfo);
  const item = button.closest(".ingredient-item");
  if (open) view.openInfo.add(index);
  else view.openInfo.delete(index);
  item.classList.toggle("info-open", open);
  if (!open) item.classList.add("preview-off");
  button.setAttribute("aria-expanded", String(open));
}

/* ---------- Recept importeren via een AI-assistent ---------- */

const AI_PROMPT = `Je bent een receptassistent. Ik stuur je een foto, schermafbeelding of tekst van een recept. Haal het recept eruit en antwoord met ALLEEN één JSON-codeblok, zonder uitleg ervoor of erna, in precies dit formaat:

{
  "name": "Naam van het gerecht",
  "category": "Hoofdgerechten",
  "servings": 4,
  "description": "Eén of twee korte zinnen over het gerecht.",
  "allergens": "gluten, melk",
  "times": { "prep": 15, "cook": 20, "oven": 0, "rest": 0, "overlap": 0 },
  "ingredients": [
    { "amount": "200", "unit": "g", "name": "bloem" },
    { "amount": "", "unit": "", "name": "peper en zout" }
  ],
  "steps": ["Eerste stap.", "Tweede stap."]
}

Regels:
- Schrijf alles in het Nederlands. Vertaal als het recept in een andere taal is.
- "category" is precies één van: Hoofdgerechten, Voorgerechten, Bijgerechten, Soepen, Grillgerechten, Desserts, Gebak, Overig.
- "servings" is het aantal porties als getal. Staat het er niet bij, schat het dan en zet "(porties geschat)" aan het eind van "description".
- "times" in hele minuten: prep = voorbereiden, cook = op het fornuis, oven = in de oven, rest = rusten of wachten, overlap = minuten waarin twee fasen tegelijk lopen. Gebruik 0 voor wat niet van toepassing is.
- "amount" is een getal als tekst, bijvoorbeeld "1,5" of "2". Laat het leeg ("") bij "naar smaak".
- "unit": gebruik bij voorkeur g, kg, ml, l, el, tl of stuks. Reken cups, oz en lbs om naar g of ml.
- Eén bereidingsstap per item, in de juiste volgorde.
- "allergens": noem alleen allergenen die uit de ingrediënten volgen (gluten, ei, melk, noten, pinda, soja, selderij, mosterd, sesam, vis, schaaldieren, weekdieren, lupine, sulfiet).
- Verzin geen ingrediënten of stappen. Laat onleesbare delen weg.`;

function extractJsonObject(text) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const candidate = fenced ? fenced[1] : text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("Geen recept gevonden. Plak het hele antwoord van de AI, inclusief de accolades { }.");
  const json = candidate.slice(start, end + 1);
  try {
    return JSON.parse(json);
  } catch {
    try {
      // Veelvoorkomend: gekrulde aanhalingstekens of een komma te veel aan het eind.
      return JSON.parse(json.replace(/[“”„]/g, '"').replace(/,\s*([}\]])/g, "$1"));
    } catch {
      throw new Error("Het antwoord is geen geldige JSON. Vraag de AI om ‘alleen het JSON-codeblok’ en plak het opnieuw.");
    }
  }
}

function draftFromAi(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Het antwoord heeft niet de verwachte vorm.");
  const name = cleanText(data.name, 90);
  if (!name) throw new Error("De naam van het gerecht ontbreekt in het antwoord.");
  const categoryText = cleanText(data.category, 40).toLocaleLowerCase("nl");
  const category = CATEGORIES.find(item => item.name !== "Alle recepten" && item.name.toLocaleLowerCase("nl") === categoryText)?.name || "Overig";
  const servings = Math.round(parseNumber(data.servings));
  const rawIngredients = Array.isArray(data.ingredients) ? data.ingredients : [];
  const ingredients = rawIngredients.map(item => {
    if (typeof item === "string") return { amount: "", unit: "", name: cleanText(item, 120) };
    if (!item || typeof item !== "object") return null;
    return {
      amount: item.amount === null || item.amount === undefined ? "" : cleanText(String(item.amount), 20),
      unit: cleanText(item.unit === null || item.unit === undefined ? "" : String(item.unit), 20),
      name: cleanText(item.name, 120)
    };
  }).filter(item => item?.name);
  const rawSteps = Array.isArray(data.steps) ? data.steps : typeof data.steps === "string" ? data.steps.split(/\n+/) : [];
  const steps = rawSteps.map(step => cleanText(typeof step === "string" ? step : step?.text, 1000).replace(/^\d+[.)]\s*/, "")).filter(Boolean);
  if (!ingredients.length && !steps.length) throw new Error("Er staan geen ingrediënten of stappen in het antwoord.");
  const draft = {
    name,
    category,
    servings: Number.isFinite(servings) && servings >= 1 && servings <= 200 ? servings : 4,
    description: cleanText(data.description, 220),
    allergens: cleanText(data.allergens, 160),
    image: null,
    ingredients,
    steps
  };
  const times = normalizeTimes(data.times);
  if (times) draft.times = times;
  return draft;
}

function updateAiPreview() {
  const text = $("#ai-answer").value.trim();
  const error = $("#ai-error");
  const preview = $("#ai-preview");
  aiDraft = null;
  error.hidden = true;
  preview.innerHTML = "";
  $("#ai-open-editor").disabled = true;
  if (!text) return;
  try {
    aiDraft = draftFromAi(extractJsonObject(text));
    const time = timeSummary(aiDraft.times);
    preview.innerHTML = `<strong>✓ ${escapeHtml(aiDraft.name)}</strong><span>${escapeHtml(aiDraft.category)} · ${aiDraft.servings} porties${time ? ` · ${formatMinutes(time.total)}` : ""} · ${aiDraft.ingredients.length} ingrediënten · ${aiDraft.steps.length} stappen</span>`;
    $("#ai-open-editor").disabled = false;
  } catch (problem) {
    error.textContent = problem.message;
    error.hidden = false;
  }
}

function openAiDialog() {
  $("#ai-prompt").value = AI_PROMPT;
  $("#ai-answer").value = "";
  updateAiPreview();
  $("#ai-dialog").showModal();
  $("#copy-ai-prompt").focus();
}

async function copyAiPrompt() {
  try {
    await navigator.clipboard.writeText(AI_PROMPT);
  } catch {
    // Terugval voor browsers zonder klembordtoegang.
    const field = $("#ai-prompt");
    field.select();
    document.execCommand("copy");
  }
  $("#copy-ai-prompt").textContent = "✓ Gekopieerd";
  setTimeout(() => { $("#copy-ai-prompt").textContent = "Kopieer opdracht"; }, 2200);
}

function bindAiImport() {
  $("#copy-ai-prompt").addEventListener("click", copyAiPrompt);
  $("#ai-answer").addEventListener("input", updateAiPreview);
  $("#ai-dialog").addEventListener("click", event => {
    if (event.target.closest("[data-close-ai]")) $("#ai-dialog").close();
  });
  $("#ai-open-editor").addEventListener("click", () => {
    if (!aiDraft) return;
    const draft = aiDraft;
    $("#ai-dialog").close();
    openRecipeForm(draft);
    showToast("Controleer het recept en kies Recept opslaan.");
  });
}

/* ---------- Weekmenu en boodschappenlijst ---------- */

const DAY_NAMES = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"];
let pickerDate = null;
let dayDialogRecipeId = null;
let dayDialogWeek = null;

function anyDialogOpen() {
  return $$("dialog").some(dialog => dialog.open);
}

function isoDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseIsoDate(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(value, days) {
  const date = parseIsoDate(value);
  date.setDate(date.getDate() + days);
  return isoDate(date);
}

function todayIso() {
  return isoDate(new Date());
}

function weekStartOf(value) {
  const date = parseIsoDate(value);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return isoDate(date);
}

function weekDays(start) {
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function weekNumber(value) {
  const date = parseIsoDate(value);
  date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));
  const firstThursday = new Date(date.getFullYear(), 0, 4);
  return 1 + Math.round(((date - firstThursday) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7);
}

function shortDate(value) {
  return parseIsoDate(value).toLocaleDateString("nl-NL", { day: "numeric", month: "short" });
}

function weekLabel(start) {
  const end = addDays(start, 6);
  return `Week ${weekNumber(start)} · ${shortDate(start)} – ${parseIsoDate(end).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })}`;
}

function dayName(value) {
  return DAY_NAMES[(parseIsoDate(value).getDay() + 6) % 7];
}

function dayLabel(value) {
  return `${dayName(value)} ${shortDate(value)}`;
}

function menuForWeek(start) {
  const days = new Set(weekDays(start));
  return state.menu
    .filter(entry => days.has(entry.date) && recipeById(entry.recipeId))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function householdServings() {
  const total = state.settings.household.reduce((sum, member) => sum + member.portion, 0);
  return total > 0 ? total : null;
}

function defaultMenuServings(recipe) {
  // Eigen gezelschap van het recept, anders het hele huishouden, anders het recept zelf.
  return planServings(recipe) ?? householdServings() ?? baseServings(recipe);
}

function addMenuEntry(recipe, date, servings) {
  const entry = { id: createEntryId("meal"), date, recipeId: recipe.id, servings: Math.max(0.25, Math.min(500, Math.round(servings * 100) / 100)) };
  state.menu.push(entry);
  saveState();
  updateNav();
  return entry;
}

function capitalize(text) {
  return text ? text.charAt(0).toLocaleUpperCase("nl") + text.slice(1) : text;
}

function ingredientBaseName(name) {
  return String(name).split(",")[0].trim();
}

function formatBaseQuantity(base, dimension) {
  if (dimension === "gewicht") return base >= 1000 ? `${formatNumber(base / 1000)} kg` : `${formatNumber(base)} g`;
  if (dimension === "inhoud") return base >= 1000 ? `${formatNumber(base / 1000)} l` : `${formatNumber(base)} ml`;
  if (dimension === "stuks") return `${formatNumber(base)} ${base === 1 ? "stuk" : "stuks"}`;
  return `${formatNumber(base)} ${dimension.replace(/^eigen:/, "")}`;
}

function buildShoppingList(start) {
  const entries = menuForWeek(start);
  const groups = new Map();
  for (const entry of entries) {
    const recipe = recipeById(entry.recipeId);
    const factor = entry.servings / baseServings(recipe);
    for (const item of recipe.ingredients) {
      const amount = parseAmount(item.amount);
      const measurable = Number.isFinite(amount) && amount > 0;
      const need = unitInfo(item.unit);
      const product = item.product || null;
      const pack = product ? unitInfo(product.packUnit) : null;
      const packOk = Boolean(product && product.packSize > 0 && product.price !== null && measurable && pack.dimension === need.dimension);
      const baseName = ingredientBaseName(item.name);
      const nameKey = baseName.toLocaleLowerCase("nl");
      // Zelfde product (of zelfde ingrediënt in dezelfde soort eenheid) wordt samengevoegd.
      const key = packOk
        ? `p|${productKey(product, need.dimension) || `${nameKey}|${product.packSize}|${pack.label}|${product.price}|${need.dimension}`}`
        : `n|${nameKey}|${measurable ? need.dimension : "vrij"}`;
      let group = groups.get(key);
      if (!group) {
        group = {
          key, name: capitalize(baseName), product: packOk ? product : null, store: product?.store || "",
          packOk, dimension: need.dimension, measurable, neededBase: 0, unitAmount: 0, units: new Set(), uses: [], useDates: []
        };
        if (packOk) group.packBase = product.packSize * pack.factor;
        groups.set(key, group);
      }
      if (!group.store && product?.store) group.store = product.store;
      if (measurable) {
        group.neededBase += amount * factor * need.factor;
        group.unitAmount += amount * factor;
        group.units.add(String(item.unit || "").trim().toLocaleLowerCase("nl"));
      }
      group.uses.push(`${recipe.name} (${dayName(entry.date).slice(0, 2)})`);
      group.useDates.push({ recipeId: recipe.id, date: entry.date });
    }
  }
  const items = [...groups.values()].map(group => {
    if (group.packOk) Object.assign(group, packMath(group.neededBase, group.packBase, group.product.price));
    group.quantityLabel = !group.measurable
      ? "naar smaak"
      : group.units.size === 1 && !(unitInfo([...group.units][0]).factor === 1 && ["gewicht", "inhoud"].includes(group.dimension) && group.neededBase >= 1000)
        ? `${formatNumber(group.unitAmount)} ${[...group.units][0] || (group.unitAmount === 1 ? "stuk" : "stuks")}`
        : formatBaseQuantity(group.neededBase, group.dimension);
    group.uses = [...new Set(group.uses)];
    group.useDates = group.useDates.filter((use, index, all) => all.findIndex(other => other.recipeId === use.recipeId && other.date === use.date) === index);
    return group;
  });
  const storesMap = new Map();
  for (const item of items.sort((a, b) => a.name.localeCompare(b.name, "nl"))) {
    const store = item.store || "Zonder winkel";
    if (!storesMap.has(store)) storesMap.set(store, []);
    storesMap.get(store).push(item);
  }
  const stores = [...storesMap.entries()]
    .sort(([a], [b]) => (a === "Zonder winkel") - (b === "Zonder winkel") || a.localeCompare(b, "nl"))
    .map(([name, storeItems]) => ({ name, items: storeItems, spend: roundMoney(storeItems.reduce((sum, item) => sum + (item.packOk ? item.spend : 0), 0)) }));
  const priced = items.filter(item => item.packOk);
  const spend = roundMoney(priced.reduce((sum, item) => sum + item.spend, 0));
  const used = Math.min(spend, roundMoney(priced.reduce((sum, item) => sum + item.usedRaw, 0)));
  return { entries, items, stores, spend, used, leftover: roundMoney(spend - used), unpriced: items.length - priced.length };
}

function shoppingState(start) {
  if (!state.shopping[start]) state.shopping[start] = { checked: [], extras: [] };
  return state.shopping[start];
}

function weekNav(page, start) {
  const base = page === "menu" ? "#/weekmenu" : "#/boodschappen";
  const isCurrent = start === weekStartOf(todayIso());
  return `<div class="week-nav" role="group" aria-label="Week kiezen">
    <a class="icon-action" href="${base}/${addDays(start, -7)}" aria-label="Vorige week" title="Vorige week">${icon("left")}</a>
    <span class="week-label">${weekLabel(start)}</span>
    <a class="icon-action" href="${base}/${addDays(start, 7)}" aria-label="Volgende week" title="Volgende week">${icon("right")}</a>
    ${isCurrent ? "" : `<a class="button button-light week-today" href="${base}">Deze week</a>`}
  </div>`;
}

function renderWeekMenu(start) {
  setPageTheme("default");
  const entries = menuForWeek(start);
  const list = buildShoppingList(start);
  const today = todayIso();
  const days = weekDays(start).map(date => {
    const meals = entries.filter(entry => entry.date === date);
    return `<section class="day-card${date === today ? " is-today" : ""}" aria-labelledby="day-${date}">
      <h2 id="day-${date}"><span>${capitalize(dayName(date))}</span><small>${shortDate(date)}${date === today ? " · vandaag" : ""}</small></h2>
      ${meals.length ? `<ul class="day-meals">${meals.map(entry => {
        const recipe = recipeById(entry.recipeId);
        return `<li class="meal">
          <a class="meal-link" href="${recipeHash(recipe.id)}"><span class="meal-thumb">${recipeImageMarkup(recipe.image, "", "meal-image")}</span><span class="meal-name">${escapeHtml(recipe.name)}</span></a>
          <span class="meal-controls">
            <span class="stepper stepper-small" role="group" aria-label="Porties ${escapeHtml(recipe.name)}">
              <button type="button" class="stepper-button" data-meal-step="-1" data-meal="${entry.id}" aria-label="Minder porties">−</button>
              <input type="number" min="0.25" max="500" step="0.25" inputmode="decimal" data-meal-servings="${entry.id}" value="${formatInputNumber(entry.servings)}" aria-label="Porties voor ${escapeHtml(recipe.name)}">
              <button type="button" class="stepper-button" data-meal-step="1" data-meal="${entry.id}" aria-label="Meer porties">+</button>
            </span>
            <span class="meal-unit">porties</span>
            <button type="button" class="person-remove" data-meal-remove="${entry.id}" data-meal-date="${date}" aria-label="${escapeHtml(recipe.name)} van ${dayLabel(date)} halen" title="Weghalen">×</button>
          </span>
          ${mealWarnings(entry)}
        </li>`;
      }).join("")}</ul>` : '<p class="day-empty">Nog niets gepland</p>'}
      <button type="button" class="add-meal" data-meal-add="${date}">+ Gerecht</button>
    </section>`;
  }).join("");
  $("#recipe-detail").innerHTML = `
    <header class="detail-heading page-heading">
      <div class="detail-title-group">
        <p class="overline">Planning</p>
        <h1 class="detail-title" tabindex="-1">Weekmenu</h1>
        <p class="detail-description">Per dag plannen; porties per maaltijd aan te passen.</p>
      </div>
    </header>
    ${weekNav("menu", start)}
    <div class="planner-summary">
      <span><strong>${entries.length}</strong> ${entries.length === 1 ? "maaltijd" : "maaltijden"} gepland</span>
      <span>${list.spend ? `Boodschappen <strong>${formatMoney(list.spend)}</strong> aan hele verpakkingen` : "Nog geen prijzen om mee te rekenen"}</span>
      <a class="button button-primary" href="#/boodschappen/${start}">Boodschappenlijst ${icon("arrow")}</a>
    </div>
    <div class="week-grid">${days}</div>`;
}

function renderShoppingPage(start) {
  setPageTheme("default");
  const list = buildShoppingList(start);
  const saved = shoppingState(start);
  const checked = new Set(saved.checked);
  const total = list.items.length + saved.extras.length;
  const done = list.items.filter(item => checked.has(item.key)).length + saved.extras.filter(item => item.checked).length;
  const renderItem = item => {
    const isChecked = checked.has(item.key);
    const title = item.packOk
      ? `${item.packs} × ${escapeHtml([item.product.brand, item.product.productName].filter(Boolean).join(" ") || item.name)} ${formatNumber(item.product.packSize)} ${escapeHtml(item.product.packUnit || "stuks")}`
      : `${item.measurable ? `${escapeHtml(item.quantityLabel)} ` : ""}${escapeHtml(item.name)}`;
    const details = [];
    if (item.packOk) details.push(`${escapeHtml(item.name)}: nodig ${escapeHtml(item.quantityLabel)}${item.leftoverBase > 0 ? `, over ${escapeHtml(quantityLabel(item.leftoverBase, unitInfo(item.product.packUnit), item.product.packUnit))}` : ""}`);
    else if (!item.measurable) details.push("naar smaak");
    details.push(`voor ${escapeHtml(item.uses.join(", "))}`);
    return `<li class="shop-item${isChecked ? " is-checked" : ""}">
      <label>
        <input type="checkbox" data-shop-check="${escapeHtml(item.key)}"${isChecked ? " checked" : ""}>
        <span class="shop-main"><strong>${title}</strong><small>${details.join(" · ")}</small></span>
        <span class="shop-price">${item.packOk ? formatMoney(item.spend) : ""}</span>
      </label>
      ${isChecked ? expiryChip(pantryFor(start, item.key), item.key, item.name) : ""}
    </li>`;
  };
  const extras = `<section class="shop-store" aria-labelledby="shop-extra">
      <h2 id="shop-extra">Zelf toegevoegd</h2>
      ${saved.extras.length ? `<ul class="shop-list">${saved.extras.map(item => `<li class="shop-item${item.checked ? " is-checked" : ""}">
        <label><input type="checkbox" data-extra-check="${escapeHtml(item.id)}"${item.checked ? " checked" : ""}><span class="shop-main"><strong>${escapeHtml(item.text)}</strong></span></label>
        ${item.checked ? expiryChip(pantryFor(start, `extra:${item.id}`), `extra:${item.id}`, item.text) : ""}
        <button type="button" class="person-remove no-print" data-extra-remove="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.text)} verwijderen" title="Verwijderen">×</button>
      </li>`).join("")}</ul>` : ""}
      <form class="extra-form no-print" data-extra-form>
        <input type="text" maxlength="80" name="extra" placeholder="Bijv. wc-papier, koffie" aria-label="Zelf iets toevoegen">
        <button class="button button-light" type="submit">Toevoegen</button>
      </form>
    </section>`;
  $("#recipe-detail").innerHTML = `
    <header class="detail-heading page-heading">
      <div class="detail-title-group">
        <p class="overline no-print">Planning</p>
        <h1 class="detail-title" tabindex="-1">Boodschappenlijst</h1>
        <p class="detail-description">${list.entries.length
          ? `${weekLabel(start)} · voor ${list.entries.length} ${list.entries.length === 1 ? "maaltijd" : "maaltijden"} uit het weekmenu. Gelijke ingrediënten zijn samengevoegd.`
          : "Er staat deze week nog niets op het weekmenu."}</p>
      </div>
      <div class="detail-actions no-print">
        <button class="icon-action" type="button" data-shop-action="share">${icon("share")}<span>Delen of kopiëren</span></button>
        <button class="icon-action" type="button" data-shop-action="print">${icon("print")}<span>Afdrukken</span></button>
      </div>
    </header>
    <div class="no-print">${weekNav("shopping", start)}</div>
    ${shopToolbar(done, total, list)}
    ${list.entries.length ? `
    <div class="cost-summary shop-summary">
      <div class="cost-tile cost-tile-main"><span>Te kopen</span><strong>${formatMoney(list.spend)}</strong><small>hele verpakkingen</small></div>
      <div class="cost-tile"><span>Verbruikt</span><strong>≈ ${formatMoney(list.used)}</strong><small>gaat in de maaltijden</small></div>
      <div class="cost-tile"><span>Over</span><strong>≈ ${formatMoney(list.leftover)}</strong><small>blijft in de verpakking</small></div>
    </div>
    ${list.stores.map(store => `<section class="shop-store" aria-label="${escapeHtml(store.name)}">
      <h2>${escapeHtml(store.name)}${store.spend ? `<small>${formatMoney(store.spend)}</small>` : ""}</h2>
      <ul class="shop-list">${store.items.map(renderItem).join("")}</ul>
    </section>`).join("")}` : `<div class="planner-empty no-print"><p>Zet eerst gerechten op het weekmenu; de boodschappenlijst maakt zichzelf.</p><a class="button button-primary" href="#/weekmenu/${start}">Naar het weekmenu</a></div>`}
    ${extras}`;
}

function shoppingText(start) {
  const list = buildShoppingList(start);
  const saved = shoppingState(start);
  const checked = new Set(saved.checked);
  const lines = [`Boodschappen ${weekLabel(start)}`];
  for (const store of list.stores) {
    const open = store.items.filter(item => !checked.has(item.key));
    if (!open.length) continue;
    lines.push("", store.name);
    for (const item of open) {
      lines.push(item.packOk
        ? `- ${item.packs} × ${[item.product.brand, item.product.productName].filter(Boolean).join(" ") || item.name} ${formatNumber(item.product.packSize)} ${item.product.packUnit || "stuks"} (${formatMoney(item.spend)})`
        : `- ${item.measurable ? `${item.quantityLabel} ` : ""}${item.name}${item.measurable ? "" : " (naar smaak)"}`);
    }
  }
  const extras = saved.extras.filter(item => !item.checked);
  if (extras.length) lines.push("", "Zelf toegevoegd", ...extras.map(item => `- ${item.text}`));
  if (list.spend) lines.push("", `Totaal hele verpakkingen: ${formatMoney(list.spend)}`);
  return lines.join("\n");
}

async function shareShoppingList(start) {
  const text = shoppingText(start);
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ title: "Boodschappenlijst", text });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Boodschappenlijst gekopieerd. Plak hem in een bericht of notitie.");
  } catch {
    showToast("Kopiëren lukte niet in deze browser.");
  }
}

function refreshPlanner(focusSelector = null) {
  const active = document.activeElement;
  const selector = focusSelector || (active && active !== document.body && $("#recipe-detail").contains(active)
    ? (active.id ? `#${active.id}` : active.tagName.toLowerCase() + [...active.attributes].filter(a => a.name.startsWith("data-")).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join(""))
    : null);
  renderDetail();
  updateNav();
  hydrateRecipeImages();
  if (selector) $(selector)?.focus({ preventScroll: true });
}

function handlePlannerClick(event) {
  const add = event.target.closest("[data-meal-add]");
  if (add) openPickerDialog(add.dataset.mealAdd);
  const remove = event.target.closest("[data-meal-remove]");
  if (remove) {
    state.menu = state.menu.filter(entry => entry.id !== remove.dataset.mealRemove);
    saveState();
    refreshPlanner(`[data-meal-add="${remove.dataset.mealDate}"]`);
  }
  const step = event.target.closest("[data-meal-step]");
  if (step) {
    const entry = state.menu.find(item => item.id === step.dataset.meal);
    if (entry) {
      entry.servings = Math.max(0.25, Math.min(500, Math.round((entry.servings + Number(step.dataset.mealStep) * 0.5) * 100) / 100));
      saveState();
      refreshPlanner();
    }
  }
  const extraRemove = event.target.closest("[data-extra-remove]");
  if (extraRemove) {
    const saved = shoppingState(route.week);
    saved.extras = saved.extras.filter(item => item.id !== extraRemove.dataset.extraRemove);
    saveState();
    refreshPlanner("[data-extra-form] input");
  }
  const expiryEdit = event.target.closest("[data-expiry-edit]");
  if (expiryEdit) openPantryEdit(expiryEdit.dataset.expiryEdit, `[data-expiry-edit="${CSS.escape(expiryEdit.dataset.expiryEdit)}"]`);
  const expiryNew = event.target.closest("[data-expiry-new]");
  if (expiryNew) openExpiryForShop(route.week, expiryNew.dataset.expiryNew, "add");
  const shopAction = event.target.closest("[data-shop-action]")?.dataset.shopAction;
  if (shopAction === "print") window.print();
  if (shopAction === "share") shareShoppingList(route.week);
}

function openPickerDialog(date) {
  pickerDate = date;
  $("#picker-title").textContent = `Gerecht voor ${dayLabel(date)}`;
  $("#picker-search").value = "";
  renderPickerList();
  $("#picker-dialog").showModal();
  $("#picker-search").focus();
}

function renderPickerList() {
  const query = $("#picker-search").value.trim().toLocaleLowerCase("nl");
  const recipes = state.recipes
    .filter(recipe => !query || `${recipe.name} ${recipe.category}`.toLocaleLowerCase("nl").includes(query))
    .sort((a, b) => a.name.localeCompare(b.name, "nl"));
  $("#picker-list").innerHTML = recipes.length
    ? recipes.map(recipe => `<button type="button" class="picker-option" data-pick-recipe="${escapeHtml(recipe.id)}">
        <span class="meal-thumb">${recipeImageMarkup(recipe.image, "", "meal-image")}</span>
        <span class="picker-text"><strong>${escapeHtml(recipe.name)}</strong><small>${escapeHtml(recipe.category)}${recipeTimeLabel(recipe) ? ` · ${escapeHtml(recipeTimeLabel(recipe))}` : ""} · ${formatNumber(defaultMenuServings(recipe))} porties</small></span>
      </button>`).join("")
    : '<p class="day-empty">Geen recepten gevonden.</p>';
  hydrateRecipeImages();
}

function openDayDialog(recipe) {
  if (!recipe) return;
  dayDialogRecipeId = recipe.id;
  dayDialogWeek = weekStartOf(todayIso());
  $("#day-title").textContent = recipe.name;
  $("#day-servings").value = formatInputNumber(view.recipeId === recipe.id ? view.servings : defaultMenuServings(recipe));
  renderDayChoices();
  $("#day-dialog").showModal();
  ($(".day-choice.is-today") || $("#day-choices button"))?.focus();
}

function renderDayChoices() {
  $("#day-week-label").textContent = weekLabel(dayDialogWeek);
  const today = todayIso();
  $("#day-choices").innerHTML = weekDays(dayDialogWeek).map(date => {
    const count = state.menu.filter(entry => entry.date === date && recipeById(entry.recipeId)).length;
    return `<button type="button" class="day-choice${date === today ? " is-today" : ""}${date < today ? " is-past" : ""}" data-day-pick="${date}">
      <strong>${capitalize(dayLabel(date))}</strong><small>${date === today ? "vandaag · " : ""}${count ? `${count} gepland` : "nog vrij"}</small>
    </button>`;
  }).join("");
}

function bindPlanner() {
  $$("[data-close-small]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
  $("#picker-search").addEventListener("input", renderPickerList);
  $("#picker-list").addEventListener("click", event => {
    const option = event.target.closest("[data-pick-recipe]");
    if (!option || !pickerDate) return;
    const recipe = recipeById(option.dataset.pickRecipe);
    if (!recipe) return;
    const entry = addMenuEntry(recipe, pickerDate, defaultMenuServings(recipe));
    $("#picker-dialog").close();
    refreshPlanner(`[data-meal-servings="${entry.id}"]`);
    showToast(`${recipe.name} staat op ${dayLabel(pickerDate)}.`);
  });
  $("#day-dialog").addEventListener("click", event => {
    const nav = event.target.closest("[data-day-week]");
    if (nav) {
      dayDialogWeek = addDays(dayDialogWeek, Number(nav.dataset.dayWeek) * 7);
      renderDayChoices();
    }
    const pick = event.target.closest("[data-day-pick]");
    if (pick) {
      const recipe = recipeById(dayDialogRecipeId);
      const servings = parseNumber($("#day-servings").value);
      if (!recipe) return;
      addMenuEntry(recipe, pick.dataset.dayPick, Number.isFinite(servings) && servings > 0 ? servings : defaultMenuServings(recipe));
      $("#day-dialog").close();
      showToast(`Op het weekmenu: ${recipe.name}, ${dayLabel(pick.dataset.dayPick)}.`);
    }
  });
  $("#recipe-detail").addEventListener("change", event => {
    if (route.page !== "menu" && route.page !== "shopping") return;
    const target = event.target;
    if (target.matches("[data-shop-check]")) {
      const week = route.week;
      const key = target.dataset.shopCheck;
      const saved = shoppingState(week);
      const set = new Set(saved.checked);
      if (target.checked) set.add(key);
      else set.delete(key);
      saved.checked = [...set];
      // Weer uitgevinkt: dan is het ook niet gekocht.
      const removed = target.checked ? null : removePantryFor(week, key);
      saveState();
      refreshPlanner();
      if (removed) showToast(`Houdbaarheid van ${removed.name} weggehaald.`);
      if (target.checked && state.settings.askExpiry) openExpiryForShop(week, key, "ask");
    }
    if (target.matches("[data-extra-check]")) {
      const week = route.week;
      const item = shoppingState(week).extras.find(extra => extra.id === target.dataset.extraCheck);
      if (item) item.checked = target.checked;
      const removed = item && !target.checked ? removePantryFor(week, `extra:${item.id}`) : null;
      saveState();
      refreshPlanner();
      if (removed) showToast(`Houdbaarheid van ${removed.name} weggehaald.`);
      if (item && target.checked && state.settings.askExpiry) openExpiryForShop(week, `extra:${item.id}`, "ask");
    }
    if (target.matches("[data-ask-expiry]")) {
      state.settings.askExpiry = target.checked;
      saveState();
      showToast(target.checked ? "Bij afvinken wordt naar de houdbaarheid gevraagd." : "Houdbaarheid wordt niet meer gevraagd bij afvinken.");
    }
    if (target.matches("[data-meal-servings]")) {
      const entry = state.menu.find(item => item.id === target.dataset.mealServings);
      const value = parseNumber(target.value);
      if (entry && Number.isFinite(value) && value > 0) entry.servings = Math.min(500, Math.round(value * 100) / 100);
      saveState();
      refreshPlanner();
    }
  });
  $("#recipe-detail").addEventListener("submit", event => {
    const form = event.target.closest("[data-extra-form]");
    if (!form) return;
    event.preventDefault();
    const text = cleanText(form.elements.extra.value, 80);
    if (!text) return;
    shoppingState(route.week).extras.push({ id: createEntryId("extra"), text, checked: false });
    saveState();
    refreshPlanner("[data-extra-form] input");
  });
}

/* ======================================================================
   Herinrichting: navigatie, beginscherm, recepten, voorraad en intro
   ====================================================================== */

let pendingSearchFocus = false;
const introTimers = [];
let introRunning = false;
let introReplay = false;

function updateNav() {
  const sections = { home: "home", library: "recipes", category: "recipes", recipe: "recipes", menu: "menu", shopping: "shopping", pantry: "pantry" };
  const current = sections[route.page] || "home";
  for (const link of $$(".app-nav [data-nav]")) {
    if (link.dataset.nav === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  setBadge($("#nav-shop-badge"), shopOpenCount(weekStartOf(todayIso())), "nog te halen");
  setBadge($("#nav-pantry-badge"), pantryOverview().attention, "let op houdbaarheid");
}

function setBadge(element, count, label) {
  if (!element) return;
  element.hidden = !count;
  element.innerHTML = count ? `<span class="sr-only">, ${label}: </span>${count > 99 ? "99+" : count}` : "";
}

function shopOpenCount(week, list = buildShoppingList(week)) {
  const saved = state.shopping[week];
  const checked = new Set(saved?.checked || []);
  return list.items.filter(item => !checked.has(item.key)).length + (saved?.extras.filter(item => !item.checked).length || 0);
}

function openSearch() {
  if (route.page === "library" || route.page === "category") {
    const input = $("#library-search");
    input?.focus();
    input?.select();
    return;
  }
  pendingSearchFocus = true;
  navigate("#/recepten");
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 6) return "Goedenacht";
  if (hour < 12) return "Goedemorgen";
  if (hour < 18) return "Goedemiddag";
  return "Goedenavond";
}

function longDate(value) {
  return parseIsoDate(value).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
}

function plateMarkup(recipe) {
  return `<span class="plate">${recipeImageMarkup(recipe?.image, "", "plate-image")}</span>`;
}

/* ---------- Beginscherm ---------- */

function renderSpotlight(today) {
  const todayMeals = state.menu.filter(entry => entry.date === today && recipeById(entry.recipeId));
  const upcoming = state.menu
    .filter(entry => entry.date > today && recipeById(entry.recipeId))
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  let recipe = null;
  let overline;
  let title;
  let meta = [];
  let more = "";
  let actions;
  let caption = "";
  if (todayMeals.length) {
    const entry = todayMeals[0];
    recipe = recipeById(entry.recipeId);
    overline = "Vandaag op het menu";
    title = `<a href="${recipeHash(recipe.id)}">${escapeHtml(recipe.name)}</a>`;
    meta = [["users", `${formatNumber(entry.servings)} ${entry.servings === 1 ? "portie" : "porties"}`], ["clock", recipeTimeLabel(recipe)]];
    if (todayMeals.length > 1) {
      more = `<p class="spotlight-more">Ook vandaag: ${todayMeals.slice(1).map(item => `<a href="${recipeHash(item.recipeId)}">${escapeHtml(recipeById(item.recipeId).name)}</a>`).join(", ")}</p>`;
    }
    actions = `<button class="button button-primary" type="button" data-action="cook-recipe" data-recipe-id="${escapeHtml(recipe.id)}">${icon("play")} Kookstand</button>
      <a class="button button-light" href="${recipeHash(recipe.id)}">Recept openen</a>`;
  } else if (upcoming) {
    recipe = recipeById(upcoming.recipeId);
    overline = "Eerstvolgend op het menu";
    title = `<a href="${recipeHash(recipe.id)}">${escapeHtml(recipe.name)}</a>`;
    meta = [["calendar", capitalize(dayLabel(upcoming.date))], ["users", `${formatNumber(upcoming.servings)} ${upcoming.servings === 1 ? "portie" : "porties"}`]];
    actions = `<button class="button button-primary" type="button" data-action="plan-today">${icon("plus")} Gerecht voor vandaag</button>
      <a class="button button-light" href="#/weekmenu">Weekmenu</a>`;
  } else if (state.recipes.length) {
    recipe = state.recipes.find(item => item.image) || state.recipes[0];
    overline = "Vandaag nog niets gepland";
    title = "Wat staat er vandaag op het menu?";
    actions = `<button class="button button-primary" type="button" data-action="plan-today">${icon("plus")} Gerecht plannen</button>
      <a class="button button-light" href="#/recepten">Recepten bekijken</a>`;
    caption = `Uit je receptenboek: ${recipe.name}`;
  } else {
    overline = "Welkom";
    title = "Je keuken is nog leeg";
    actions = `<button class="button button-primary" type="button" data-action="new">${icon("plus")} Eerste recept</button>
      <button class="button button-light" type="button" data-action="ai-import">${icon("spark")} Uit foto of tekst</button>`;
  }
  const metaHtml = meta.filter(([, text]) => text).map(([name, text]) => `<span>${icon(name)}${escapeHtml(text)}</span>`).join("");
  return `<section class="spotlight" aria-labelledby="spotlight-title">
    <div class="spotlight-text">
      <p class="overline">${overline}</p>
      <h2 class="spotlight-title" id="spotlight-title">${title}</h2>
      ${metaHtml ? `<p class="spotlight-meta">${metaHtml}</p>` : ""}
      ${more}
      <div class="spotlight-actions">${actions}</div>
    </div>
    ${recipe
      ? `<a class="spotlight-plate" href="${recipeHash(recipe.id)}" tabindex="-1" aria-hidden="true">${plateMarkup(recipe)}</a>`
      : `<span class="spotlight-plate" aria-hidden="true">${plateMarkup(null)}</span>`}
    ${caption ? `<p class="spotlight-caption">${escapeHtml(caption)}</p>` : ""}
  </section>`;
}

function renderHome() {
  setPageTheme("default");
  const today = todayIso();
  const week = weekStartOf(today);
  const entries = menuForWeek(week);
  const todayCount = entries.filter(entry => entry.date === today).length;
  const list = buildShoppingList(week);
  const openItems = shopOpenCount(week, list);
  const pantry = pantryOverview();
  const recipes = recipesInCategory("Alle recepten");
  const usedCategories = new Set(state.recipes.map(recipe => recipe.category)).size;
  const withImage = state.recipes.filter(recipe => recipe.image).length;
  const strip = weekDays(week).map(date => {
    const count = entries.filter(entry => entry.date === date).length;
    return `<span class="${count ? "has-meal" : ""}${date === today ? " is-today" : ""}">${dayName(date).slice(0, 2)}<i></i></span>`;
  }).join("");
  const attention = pantry.items.filter(entry => entry.info.level !== "ok").slice(0, 3);
  const dishes = recipes.slice(0, 12).map(recipe => `<a class="dish-card" href="${recipeHash(recipe.id)}">
      ${plateMarkup(recipe)}
      <span class="dish-name">${escapeHtml(recipe.name)}</span>
      <span class="dish-meta">${escapeHtml([recipe.category, recipeTimeLabel(recipe)].filter(Boolean).join(" · "))}</span>
    </a>`).join("");
  $("#recipe-detail").innerHTML = `
    <section class="home" aria-labelledby="home-title">
      <header class="home-head">
        <div>
          <p class="overline">${escapeHtml(longDate(today))}</p>
          <h1 class="detail-title" id="home-title" tabindex="-1">${greeting()}, chef</h1>
        </div>
        <div class="quick-actions">
          <button class="button button-light quick-action is-duplicate" type="button" data-action="new">${icon("plus")}<span>Nieuw recept</span></button>
          <button class="button button-light quick-action" type="button" data-action="ai-import">${icon("spark")}<span>Uit foto of tekst</span></button>
          <button class="button button-light quick-action is-duplicate" type="button" data-action="search">${icon("search")}<span>Zoeken</span></button>
        </div>
      </header>
      ${renderSpotlight(today)}
      <div class="dash-grid">
        <a class="dash-tile" href="#/weekmenu">
          <span class="dash-top"><span>Weekmenu</span><span class="dash-icon">${icon("calendar")}</span></span>
          <span class="dash-value">${entries.length}<small>${entries.length === 1 ? "maaltijd" : "maaltijden"}</small></span>
          <span class="dash-label">Week ${weekNumber(week)}${todayCount ? ` · vandaag ${todayCount}` : " · vandaag niets"}</span>
          <span class="week-strip" aria-hidden="true">${strip}</span>
        </a>
        <a class="dash-tile" href="#/boodschappen">
          <span class="dash-top"><span>Boodschappen</span><span class="dash-icon">${icon("basket")}</span></span>
          <span class="dash-value">${openItems}<small>te halen</small></span>
          <span class="dash-label">${list.spend
            ? `${formatMoney(list.spend)} aan verpakkingen`
            : list.items.length ? "Nog zonder prijzen" : "Vult zich vanuit het weekmenu"}</span>
        </a>
        <a class="dash-tile${pantry.expired ? " is-alert" : ""}" href="#/voorraad">
          <span class="dash-top"><span>Houdbaarheid</span><span class="dash-icon">${icon("jar")}</span></span>
          <span class="dash-value">${pantry.attention}<small>let op</small></span>
          <span class="dash-label">${pantry.items.length
            ? `${pantry.items.length} ${pantry.items.length === 1 ? "product" : "producten"} met datum`
            : "Vink boodschappen af om bij te houden"}</span>
          ${attention.length ? `<ul class="dash-list">${attention.map(({ item, info }) => `<li class="level-${info.level}"><span>${escapeHtml(item.name)}</span><span>${escapeHtml(info.short)}</span></li>`).join("")}</ul>` : ""}
        </a>
        <a class="dash-tile" href="#/recepten">
          <span class="dash-top"><span>Recepten</span><span class="dash-icon">${icon("book")}</span></span>
          <span class="dash-value">${state.recipes.length}<small>${state.recipes.length === 1 ? "gerecht" : "gerechten"}</small></span>
          <span class="dash-label">${usedCategories} ${usedCategories === 1 ? "categorie" : "categorieën"} · ${withImage} met foto</span>
        </a>
      </div>
      <div class="section-head"><h2>Gerechten</h2><a class="text-link" href="#/recepten">Alle recepten ${icon("arrow")}</a></div>
      <div class="dish-rail">
        ${dishes}
        <button type="button" class="dish-card add-dish" data-action="new"><span class="add-dish-mark">${icon("plus")}</span>Nieuw recept</button>
      </div>
    </section>`;
}

/* ---------- Recepten: zoeken en categorieën ---------- */

function categoryTilesMarkup() {
  const categories = CATEGORIES.filter(category => category.name !== "Alle recepten");
  const empty = categories.filter(category => !recipesInCategory(category.name).length);
  const tiles = categories.filter(category => recipesInCategory(category.name).length).map(category => {
    const items = recipesInCategory(category.name);
    const images = items.filter(recipe => recipe.image).slice(0, 3);
    return `<a class="category-tile${items.length ? "" : " is-empty"}" href="${categoryHash(category.name)}">
      <span class="tile-media tile-media-${Math.max(1, images.length)}">
        ${images.length ? images.map(recipe => recipeImageMarkup(recipe.image, "", "tile-image")).join("") : `<span class="tile-icon" aria-hidden="true">${category.icon}</span>`}
      </span>
      <span class="tile-body">
        <span class="tile-heading"><strong>${escapeHtml(category.name)}</strong><span class="tile-count">${items.length} ${items.length === 1 ? "gerecht" : "gerechten"}</span></span>
        ${items.length
          ? `<span class="tile-recipes">${items.slice(0, 3).map(recipe => `<span>${escapeHtml(recipe.name)}</span>`).join("")}${items.length > 3 ? `<span class="tile-more">+ ${items.length - 3} meer</span>` : ""}</span>`
          : '<span class="tile-empty">Nog leeg</span>'}
      </span>
    </a>`;
  }).join("");
  return `${tiles ? `<div class="category-grid">${tiles}</div>` : ""}
    ${empty.length ? `<p class="empty-categories"><span>Nog leeg:</span> ${empty.map(category => `<a href="${categoryHash(category.name)}">${escapeHtml(category.name)}</a>`).join("")}</p>` : ""}`;
}

function libraryCountText() {
  const count = visibleRecipes().length;
  const query = searchQuery.trim();
  return `${count} ${count === 1 ? "gerecht" : "gerechten"}${query ? ` gevonden voor ‘${query}’` : ""}`;
}

function renderLibraryResults() {
  const recipes = visibleRecipes();
  const query = searchQuery.trim();
  const all = activeCategory === "Alle recepten";
  if (!recipes.length && query) {
    return '<p class="no-results">Geen gerechten gevonden. Probeer een ander woord of kies een andere categorie.</p>';
  }
  return `<div class="recipe-grid">
    ${recipes.map(recipe => renderRecipeCard(recipe, all)).join("")}
    ${query ? "" : `<button type="button" class="recipe-card add-card" data-action="new-in-category"><span class="add-card-mark">${icon("plus")}</span><strong>${all ? "Nieuw recept" : `Nieuw recept in ${escapeHtml(activeCategory.toLocaleLowerCase("nl"))}`}</strong></button>`}
  </div>`;
}

function renderLibrary(category) {
  setPageTheme("default");
  activeCategory = category;
  const all = category === "Alle recepten";
  const chips = [
    `<a class="chip" href="#/recepten"${all ? ' aria-current="page"' : ""}>Alle <small>${state.recipes.length}</small></a>`,
    ...CATEGORIES.filter(item => item.name !== "Alle recepten").map(item => `<a class="chip" href="${categoryHash(item.name)}"${item.name === category ? ' aria-current="page"' : ""}>${escapeHtml(item.name)} <small>${recipesInCategory(item.name).length}</small></a>`)
  ].join("");
  const heading = all
    ? `<p class="overline">Receptenboek</p><h1 class="detail-title" tabindex="-1">Recepten</h1>`
    : `<nav class="detail-breadcrumb" aria-label="Kruimelpad"><a href="#/recepten">Recepten</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(category)}</span></nav>
       <span class="category-label">Categorie</span><h1 class="detail-title" tabindex="-1">${escapeHtml(category)}</h1>`;
  $("#recipe-detail").innerHTML = `
    <header class="detail-heading page-heading">
      <div class="detail-title-group">${heading}</div>
      <div class="detail-actions">
        <button class="icon-action" type="button" data-action="ai-import">${icon("spark")}<span>Uit foto of tekst</span></button>
        <button class="icon-action is-primary" type="button" data-action="new-in-category">${icon("plus")}<span>Nieuw recept</span></button>
      </div>
    </header>
    <div class="library-tools">
      <label class="search-box">${icon("search")}<input id="library-search" type="search" value="${escapeHtml(searchQuery)}" placeholder="Zoek op gerecht, ingrediënt of stap…" aria-label="Zoek recepten" aria-controls="library-results" autocomplete="off"><kbd aria-hidden="true">/</kbd></label>
      <nav class="chip-row" aria-label="Categorieën">${chips}</nav>
    </div>
    ${all ? `<section id="library-categories" aria-labelledby="categories-title"${searchQuery.trim() ? " hidden" : ""}>
      <div class="section-head"><h2 id="categories-title">Categorieën</h2></div>
      ${categoryTilesMarkup()}
    </section>` : ""}
    <section aria-labelledby="results-title">
      <div class="section-head"><h2 id="results-title">${all ? "Alle gerechten" : "Gerechten"}</h2></div>
      <p class="library-count" id="library-count" role="status">${escapeHtml(libraryCountText())}</p>
      <div id="library-results">${renderLibraryResults()}</div>
    </section>`;
}

function updateLibraryResults() {
  $("#library-results").innerHTML = renderLibraryResults();
  $("#library-count").textContent = libraryCountText();
  $("#library-categories")?.toggleAttribute("hidden", Boolean(searchQuery.trim()));
  hydrateRecipeImages();
}

/* ---------- Voorraad: houdbaarheid ---------- */

function normalizePantry(pantry) {
  // Ingekochte producten met hun houdbaarheidsdatum (alleen wat een datum heeft).
  if (!Array.isArray(pantry)) return [];
  return pantry.map(item => {
    const name = cleanText(item?.name, 80);
    if (!name || !ISO_DATE.test(item.bestBefore || "")) return null;
    return {
      id: typeof item.id === "string" && /^[a-z0-9-]{1,60}$/i.test(item.id) ? item.id : createEntryId("stock"),
      name,
      detail: cleanText(item.detail, 140),
      store: cleanText(item.store, 60),
      boughtOn: ISO_DATE.test(item.boughtOn || "") ? item.boughtOn : null,
      bestBefore: item.bestBefore,
      uses: Array.isArray(item.uses)
        ? item.uses.filter(use => use && typeof use.recipeId === "string" && ISO_DATE.test(use.date || "")).slice(0, 30).map(use => ({ recipeId: use.recipeId, date: use.date }))
        : [],
      source: item.source && ISO_DATE.test(item.source.week || "") && typeof item.source.key === "string"
        ? { week: item.source.week, key: item.source.key.slice(0, 300) }
        : null
    };
  }).filter(Boolean).slice(0, 1000);
}

function daysUntil(value) {
  return Math.round((parseIsoDate(value) - parseIsoDate(todayIso())) / 86400000);
}

function expiryInfo(value) {
  const days = daysUntil(value);
  const level = days < 0 ? "expired" : days === 0 ? "today" : days <= EXPIRY_SOON_DAYS ? "soon" : "ok";
  const label = days < -1 ? `${-days} dagen over datum`
    : days === -1 ? "sinds gisteren over datum"
    : days === 0 ? "vandaag de laatste dag"
    : days === 1 ? "nog 1 dag"
    : `nog ${days} dagen`;
  const short = days < 0 ? "over datum" : days === 0 ? "vandaag" : days === 1 ? "morgen" : `${days} dagen`;
  return { days, level, label, short };
}

function activeUses(item) {
  // Alleen geplande maaltijden die nog op het weekmenu staan.
  return item.uses.filter(use => recipeById(use.recipeId) && state.menu.some(entry => entry.recipeId === use.recipeId && entry.date === use.date));
}

function pantryOverview() {
  const items = state.pantry
    .slice()
    .sort((a, b) => a.bestBefore.localeCompare(b.bestBefore) || a.name.localeCompare(b.name, "nl"))
    .map(item => ({ item, info: expiryInfo(item.bestBefore) }));
  const expired = items.filter(entry => entry.info.level === "expired").length;
  const soon = items.filter(entry => entry.info.level === "today" || entry.info.level === "soon").length;
  return { items, expired, soon, ok: items.length - expired - soon, attention: expired + soon };
}

function pantryFor(week, key) {
  return state.pantry.find(item => item.source?.week === week && item.source.key === key) || null;
}

function removePantryFor(week, key) {
  const item = pantryFor(week, key);
  if (item) state.pantry = state.pantry.filter(entry => entry !== item);
  return item;
}

function useLabel(use) {
  return `${recipeById(use.recipeId).name} (${dayName(use.date).slice(0, 2)} ${shortDate(use.date)})`;
}

function mealWarnings(entry) {
  return state.pantry
    .filter(item => item.bestBefore < entry.date && item.uses.some(use => use.recipeId === entry.recipeId && use.date === entry.date))
    .map(item => `<p class="meal-warning">${icon("alert")}<span>${escapeHtml(item.name)}: houdbaar tot ${escapeHtml(shortDate(item.bestBefore))}</span></p>`)
    .join("");
}

function expiryChip(stock, key, name) {
  if (stock) {
    const info = expiryInfo(stock.bestBefore);
    return `<button type="button" class="expiry-chip level-${info.level}" data-expiry-edit="${escapeHtml(stock.id)}" aria-label="Houdbaar tot ${escapeHtml(dayLabel(stock.bestBefore))}, ${escapeHtml(info.label)}. Datum van ${escapeHtml(name)} wijzigen">${icon("clock")}THT ${escapeHtml(shortDate(stock.bestBefore))}</button>`;
  }
  return `<button type="button" class="expiry-chip is-empty" data-expiry-new="${escapeHtml(key)}" aria-label="Houdbaarheid van ${escapeHtml(name)} invullen">${icon("plus")}Houdbaarheid</button>`;
}

function shopToolbar(done, total, list) {
  return `<div class="shop-toolbar no-print">
    <p class="shop-progress" aria-live="polite">${total ? `${done} van ${total} afgevinkt` : "Nog niets op de lijst"}${list.unpriced ? ` · ${list.unpriced} ${list.unpriced === 1 ? "item heeft" : "items hebben"} geen prijs en ${list.unpriced === 1 ? "telt" : "tellen"} niet mee in het bedrag` : ""}</p>
    <label class="switch-line"><input type="checkbox" role="switch" data-ask-expiry${state.settings.askExpiry ? " checked" : ""}> Houdbaarheid vragen bij afvinken</label>
  </div>`;
}

function renderPantryItem({ item, info }) {
  const uses = activeUses(item);
  const late = uses.filter(use => use.date > item.bestBefore);
  const details = [item.detail, item.store, item.boughtOn ? `gekocht ${shortDate(item.boughtOn)}` : ""].filter(Boolean).join(" · ");
  return `<li class="pantry-item">
    <div class="pantry-main">
      <strong>${escapeHtml(item.name)}</strong>
      ${details ? `<small>${escapeHtml(details)}</small>` : ""}
      ${uses.length ? `<small>Voor: ${escapeHtml(uses.map(useLabel).join(", "))}</small>` : ""}
    </div>
    <div class="pantry-side">
      <span class="expiry-badge level-${info.level}"><strong>${escapeHtml(shortDate(item.bestBefore))}</strong>${escapeHtml(info.label)}</span>
      <button class="icon-action" type="button" data-pantry-edit="${escapeHtml(item.id)}" aria-label="Datum van ${escapeHtml(item.name)} wijzigen">${icon("edit")}<span>Datum</span></button>
      <button class="icon-action" type="button" data-pantry-done="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} is op of weg: uit de lijst halen">${icon("check")}<span>Op</span></button>
    </div>
    ${late.length ? `<p class="pantry-warning">${icon("alert")}<span>Gepland op ${escapeHtml(late.map(use => dayLabel(use.date)).join(" en "))}, na de houdbaarheidsdatum.</span></p>` : ""}
  </li>`;
}

function renderPantryPage() {
  setPageTheme("default");
  const overview = pantryOverview();
  const groups = [
    { level: "expired", title: "Over datum", items: overview.items.filter(entry => entry.info.level === "expired") },
    { level: "soon", title: `Binnen ${EXPIRY_SOON_DAYS} dagen`, items: overview.items.filter(entry => entry.info.level === "today" || entry.info.level === "soon") },
    { level: "ok", title: "Later", items: overview.items.filter(entry => entry.info.level === "ok") }
  ].filter(group => group.items.length);
  $("#recipe-detail").innerHTML = `
    <header class="detail-heading page-heading">
      <div class="detail-title-group">
        <p class="overline">Voorraad</p>
        <h1 class="detail-title" tabindex="-1">Houdbaarheid</h1>
        <p class="detail-description">Wat je hebt ingekocht, op datum.</p>
      </div>
      <div class="detail-actions"><a class="icon-action" href="#/boodschappen">${icon("basket")}<span>Boodschappenlijst</span></a></div>
    </header>
    ${overview.items.length ? `<div class="pantry-summary">
      <span class="status-pill level-expired"><span class="status-dot"></span><strong>${overview.expired}</strong> over datum</span>
      <span class="status-pill level-soon"><span class="status-dot"></span><strong>${overview.soon}</strong> binnen ${EXPIRY_SOON_DAYS} dagen</span>
      <span class="status-pill"><span class="status-dot"></span><strong>${overview.ok}</strong> later</span>
    </div>
    ${groups.map(group => `<section class="pantry-group level-${group.level}" aria-labelledby="pantry-${group.level}">
      <h2 id="pantry-${group.level}"><span class="status-dot level-${group.level}" aria-hidden="true"></span>${group.title}<small>${group.items.length}</small></h2>
      <ul class="pantry-list">${group.items.map(renderPantryItem).join("")}</ul>
    </section>`).join("")}`
    : `<div class="planner-empty"><p>Nog niets geregistreerd. Vink op de boodschappenlijst af wat je koopt; de app vraagt dan naar de houdbaarheidsdatum.</p><a class="button button-primary" href="#/boodschappen">Naar de boodschappenlijst</a></div>`}
    <form class="pantry-add" data-pantry-form>
      <h2>Zelf toevoegen</h2>
      <label class="form-field">Product<input name="name" maxlength="80" required placeholder="Bijv. slagroom" autocomplete="off"></label>
      <label class="form-field">Houdbaar tot<input name="date" type="date" required></label>
      <button class="button button-primary" type="submit">${icon("plus")} Toevoegen</button>
    </form>`;
}

function handlePantryClick(event) {
  const edit = event.target.closest("[data-pantry-edit]");
  if (edit) openPantryEdit(edit.dataset.pantryEdit, `[data-pantry-edit="${CSS.escape(edit.dataset.pantryEdit)}"]`);
  const done = event.target.closest("[data-pantry-done]");
  if (done) {
    const item = state.pantry.find(entry => entry.id === done.dataset.pantryDone);
    if (!item) return;
    state.pantry = state.pantry.filter(entry => entry !== item);
    if (!saveState()) {
      state.pantry.push(item);
      return;
    }
    refreshPlanner("[data-pantry-done], [data-pantry-form] input");
    showToast(`${item.name} is uit de lijst gehaald.`);
  }
}

/* ---------- Houdbaarheid vragen ---------- */

function openPantryEdit(id, returnFocus) {
  const item = state.pantry.find(entry => entry.id === id);
  if (!item) return;
  openExpiryDialog({ mode: "edit", pantryId: item.id, name: item.name, detail: item.detail, store: item.store, uses: activeUses(item), source: item.source, returnFocus });
}

function openExpiryForShop(week, key, mode) {
  let context;
  if (key.startsWith("extra:")) {
    const extra = state.shopping[week]?.extras.find(item => item.id === key.slice(6));
    if (!extra) return;
    context = { name: extra.text, detail: "", store: "", uses: [], returnFocus: `[data-extra-check="${CSS.escape(extra.id)}"]` };
  } else {
    const item = buildShoppingList(week).items.find(entry => entry.key === key);
    if (!item) return;
    const product = item.packOk ? item.product : null;
    context = {
      name: item.name,
      detail: product
        ? `${item.packs} × ${[product.brand, product.productName].filter(Boolean).join(" ") || item.name} ${formatNumber(product.packSize)} ${product.packUnit || "stuks"}`
        : item.measurable ? item.quantityLabel : "",
      store: item.store || "",
      uses: item.useDates,
      returnFocus: `[data-shop-check="${CSS.escape(key)}"]`
    };
  }
  const existing = pantryFor(week, key);
  openExpiryDialog({ ...context, mode, source: { week, key }, pantryId: existing?.id || null });
}

function openExpiryDialog(context) {
  expiryContext = context;
  const existing = context.pantryId ? state.pantry.find(item => item.id === context.pantryId) : null;
  const uses = (context.uses || []).filter(use => recipeById(use.recipeId));
  $("#expiry-title").textContent = context.name;
  $("#expiry-detail").textContent = [context.detail, context.store].filter(Boolean).join(" · ") || "Tot wanneer is dit product goed?";
  $("#expiry-date").value = existing?.bestBefore || "";
  $("#expiry-uses").textContent = uses.length ? `Gepland: ${uses.map(useLabel).join(", ")}` : "";
  $("#expiry-ask-line").hidden = context.mode !== "ask";
  $("#expiry-stop-asking").checked = false;
  $("#expiry-remove").hidden = !existing;
  $("#expiry-skip").textContent = context.mode === "ask" ? "Overslaan" : "Annuleren";
  $("#expiry-error").hidden = true;
  updateExpiryWarning();
  $("#expiry-dialog").showModal();
  if (!matchMedia("(pointer: coarse)").matches) $("#expiry-date").focus();
}

function updateExpiryWarning() {
  const value = $("#expiry-date").value;
  const warning = $("#expiry-warning");
  $("#expiry-error").hidden = true;
  if (!expiryContext || !ISO_DATE.test(value)) {
    warning.hidden = true;
    warning.innerHTML = "";
    return;
  }
  const late = (expiryContext.uses || []).filter(use => use.date > value && recipeById(use.recipeId));
  const messages = [];
  if (value < todayIso()) messages.push("Deze datum is al voorbij.");
  if (late.length) {
    messages.push(`Let op: houdbaar tot ${dayLabel(value)}, maar ${late.map(use => `${recipeById(use.recipeId).name} staat op ${dayLabel(use.date)}`).join(" en ")}.`);
  }
  warning.hidden = !messages.length;
  warning.innerHTML = messages.length ? `${icon("alert")}<span>${escapeHtml(messages.join(" "))}</span>` : "";
}

function closeExpiry() {
  const context = expiryContext;
  expiryContext = null;
  if ($("#expiry-dialog").open) $("#expiry-dialog").close();
  refreshPlanner(context?.returnFocus || null);
}

function saveExpiry(event) {
  event.preventDefault();
  const context = expiryContext;
  if (!context) return;
  const value = $("#expiry-date").value;
  if (!ISO_DATE.test(value)) {
    $("#expiry-error").textContent = "Kies een datum, of tik op ‘Overslaan’.";
    $("#expiry-error").hidden = false;
    $("#expiry-date").focus();
    return;
  }
  const previousPantry = state.pantry.map(item => ({ ...item }));
  const previousAsk = state.settings.askExpiry;
  if (context.mode === "ask" && $("#expiry-stop-asking").checked) state.settings.askExpiry = false;
  const existing = context.pantryId ? state.pantry.find(item => item.id === context.pantryId) : null;
  if (existing) existing.bestBefore = value;
  else {
    state.pantry.push({
      id: createEntryId("stock"),
      name: context.name.slice(0, 80),
      detail: (context.detail || "").slice(0, 140),
      store: (context.store || "").slice(0, 60),
      boughtOn: todayIso(),
      bestBefore: value,
      uses: (context.uses || []).map(use => ({ recipeId: use.recipeId, date: use.date })),
      source: context.source || null
    });
  }
  if (!saveState()) {
    state.pantry = previousPantry;
    state.settings.askExpiry = previousAsk;
    return;
  }
  closeExpiry();
  showToast(`${context.name}: houdbaar tot ${dayLabel(value)}.`);
}

function skipExpiry() {
  if (expiryContext?.mode === "ask" && $("#expiry-stop-asking").checked) {
    state.settings.askExpiry = false;
    saveState();
    showToast("Houdbaarheid wordt niet meer gevraagd. Zet het weer aan op de boodschappenlijst.");
  }
  closeExpiry();
}

function removeExpiry() {
  const context = expiryContext;
  const item = context?.pantryId ? state.pantry.find(entry => entry.id === context.pantryId) : null;
  if (item) {
    state.pantry = state.pantry.filter(entry => entry !== item);
    if (!saveState()) {
      state.pantry.push(item);
      return;
    }
    showToast(`Datum van ${item.name} gewist.`);
  }
  closeExpiry();
}

/* ---------- Introductie ---------- */

function introSeen() {
  try {
    return localStorage.getItem(INTRO_KEY) === "gezien";
  } catch {
    return true;
  }
}

function markIntroSeen() {
  try {
    localStorage.setItem(INTRO_KEY, "gezien");
  } catch {
    // Zonder opslag tonen we de intro gewoon bij een volgende keer.
  }
}

function introDishes() {
  // Gerechten van vandaag eerst, daarna de rest op naam; liefst met afbeelding.
  const today = todayIso();
  const planned = new Set(state.menu.filter(entry => entry.date === today).map(entry => entry.recipeId));
  const withImage = state.recipes.filter(recipe => recipe.image);
  return (withImage.length ? withImage : state.recipes)
    .slice()
    .sort((a, b) => planned.has(b.id) - planned.has(a.id) || a.name.localeCompare(b.name, "nl"))
    .slice(0, 4);
}

function introLater(callback, delay) {
  introTimers.push(setTimeout(callback, delay));
}

function playIntro({ replay = false } = {}) {
  const intro = $("#intro");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dishes = introDishes();
  introTimers.splice(0).forEach(clearTimeout);
  introRunning = true;
  introReplay = replay;
  intro.className = `intro${reduced ? " is-static" : ""}${dishes.length ? "" : " show-brand"}`;
  $("#intro-stage").innerHTML = (reduced ? dishes.slice(0, 3) : dishes).map(recipe => `<div class="intro-dish">
      <span class="plate"><span class="plate-turn">${recipeImageMarkup(recipe.image, "", "plate-image")}</span></span>
      <span class="intro-shine"></span>
    </div>`).join("");
  $("#intro-dots").innerHTML = reduced ? "" : dishes.map(() => "<span></span>").join("");
  $("#intro-caption").className = "intro-caption";
  $("#intro-caption").innerHTML = "";
  intro.hidden = false;
  $("#app").inert = true;
  document.body.style.overflow = "hidden";
  hydrateRecipeImages();
  (reduced ? $("#intro-start") : $("#intro-skip")).focus({ preventScroll: true });
  if (reduced) return;
  const step = 2700;
  const start = 650;
  dishes.forEach((recipe, index) => introLater(() => showIntroDish(index, recipe), start + index * step));
  const end = start + dishes.length * step;
  if (dishes.length) introLater(() => intro.classList.add("show-brand"), end);
  introLater(finishIntro, end + 1900);
}

function showIntroDish(index, recipe) {
  const dishes = $$(".intro-dish", $("#intro-stage"));
  dishes[index - 1]?.classList.add("is-leaving");
  dishes[index]?.classList.add("is-active");
  $$("#intro-dots span").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
    dot.classList.toggle("is-done", dotIndex < index);
  });
  const caption = $("#intro-caption");
  caption.classList.remove("is-visible");
  introLater(() => {
    caption.innerHTML = `<small>${escapeHtml(recipe.category)}</small><span>${escapeHtml(recipe.name)}</span>`;
    caption.classList.add("is-visible");
  }, index ? 380 : 450);
}

function finishIntro() {
  if (!introRunning) return;
  introRunning = false;
  introTimers.splice(0).forEach(clearTimeout);
  markIntroSeen();
  const intro = $("#intro");
  const app = $("#app");
  const reduced = intro.classList.contains("is-static") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  app.inert = false;
  document.body.style.overflow = "";
  if (introReplay && route.page !== "home") navigate("#/");
  app.classList.add("is-entering");
  intro.classList.add("is-leaving");
  setTimeout(() => {
    intro.hidden = true;
    intro.className = "intro";
    $("#intro-stage").innerHTML = "";
    app.classList.remove("is-entering");
  }, reduced ? 20 : 1000);
  requestAnimationFrame(() => $("#recipe-detail h1")?.focus({ preventScroll: true }));
}

/* ---------- Koppelingen ---------- */

function bindRedesign() {
  $("#search-trigger").addEventListener("click", openSearch);
  $("#more-button").addEventListener("click", () => $("#more-dialog").showModal());
  $("#export-button").addEventListener("click", () => $("#more-dialog").close());
  $("#import-button").addEventListener("click", () => {
    $("#more-dialog").close();
    $("#import-file").click();
  });
  $("#replay-intro").addEventListener("click", () => {
    $("#more-dialog").close();
    playIntro({ replay: true });
  });
  $("#intro-skip").addEventListener("click", finishIntro);
  $("#intro-start").addEventListener("click", finishIntro);

  $("#expiry-form").addEventListener("submit", saveExpiry);
  $$("[data-expiry-cancel]").forEach(button => button.addEventListener("click", skipExpiry));
  $("#expiry-remove").addEventListener("click", removeExpiry);
  $("#expiry-dialog").addEventListener("cancel", event => {
    event.preventDefault();
    skipExpiry();
  });
  $("#expiry-date").addEventListener("input", updateExpiryWarning);
  $("#expiry-date").addEventListener("change", updateExpiryWarning);
  $("#expiry-dialog").addEventListener("click", event => {
    const add = event.target.closest("[data-expiry-add]");
    if (!add) return;
    $("#expiry-date").value = addDays(todayIso(), Number(add.dataset.expiryAdd));
    updateExpiryWarning();
  });

  $("#recipe-detail").addEventListener("input", event => {
    if (event.target.id !== "library-search") return;
    searchQuery = event.target.value;
    updateLibraryResults();
  });
  $("#recipe-detail").addEventListener("submit", event => {
    const form = event.target.closest("[data-pantry-form]");
    if (!form) return;
    event.preventDefault();
    const name = cleanText(form.elements.name.value, 80);
    const date = form.elements.date.value;
    if (!name || !ISO_DATE.test(date)) {
      (name ? form.elements.date : form.elements.name).focus();
      return;
    }
    state.pantry.push({ id: createEntryId("stock"), name, detail: "", store: "", boughtOn: todayIso(), bestBefore: date, uses: [], source: null });
    if (!saveState()) {
      state.pantry.pop();
      return;
    }
    refreshPlanner('[data-pantry-form] input[name="name"]');
    showToast(`${name}: houdbaar tot ${dayLabel(date)}.`);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js").catch(error => {
    console.error("Keukenmaat kon offline ondersteuning niet activeren.", error);
  });
}

function init() {
  state = loadState();
  if (!state.recipes.some(recipe => recipe.id === state.activeRecipeId)) {
    state.activeRecipeId = state.recipes[0]?.id || null;
  }
  bindEvents();
  bindAiImport();
  bindPlanner();
  bindRedesign();
  window.addEventListener("hashchange", handleRoute);
  handleRoute();
  if (!introSeen()) playIntro();
  if ("serviceWorker" in navigator && !window.matchMedia("(display-mode: standalone)").matches) {
    $("#install-button").hidden = false;
  }
  registerServiceWorker();
}

init();
