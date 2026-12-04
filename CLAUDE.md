# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Keukenmaat is a kitchen app for a restaurant kitchen: recipes, week menu, shopping list and shelf-life tracking ("houdbaarheid"). It is an installable PWA built with plain HTML, CSS and JavaScript. There is no framework, no build step, no package manager, no linter and no test suite. All UI text and code comments are in Dutch; keep it that way. The tablet layout is the primary design, and the phone layout must keep every function.

## Running

The recipe images live outside this folder, in `../assets/`. Recipes reference them as `../assets/*.svg`, and `sw.js` caches them. So serve the **parent** folder:

```powershell
cd ..            # the folder that contains keuken-app/ and assets/
python -m http.server 8000
# open http://localhost:8000/keuken-app/
```

The only automated check available is a syntax check: `node --check app.js`. Verify behaviour in a browser.

- **Phone layout:** the breakpoint is below 700px wide.
- **Intro:** it shows only when the localStorage key `keukenmaat-intro-v1` is missing. Remove that key, or use **Meer › Intro opnieuw bekijken**.
- **Testing in Playwright:** block service workers (`serviceWorkers: "block"`), or stale cached files will be served.

## Architecture

Everything lives in four files:

- `index.html`: the shell. It contains the nav rail / bottom bar, the top bar, all `<dialog>` elements, the intro overlay, and an SVG icon sprite (`<symbol id="i-…">`).
- `app.js`: one classic script, with no modules and with global state.
- `app.css`: all styling.
- `sw.js`: the service worker that caches the app shell.

### State and persistence (app.js)

- **Where `state` lives:** one global `state` object, serialized as a whole to localStorage under `STORAGE_KEY` (`keukenmaat-recipes-v1`) by `saveState()`. It holds `recipes`, `activeRecipeId`, `settings` (household, `askExpiry`), `menu`, `shopping` (keyed by week-start ISO date) and `pantry`.
- **Load in `init()`, never at the top level.** `state` is `null` until `init()` calls `loadState()`. Loading at top level previously crashed on `const` declarations further down the file (temporal dead zone), which made the app fall back to starter data and risk overwriting the user's recipes.
- **Unreadable stored data:** it is copied to `keukenmaat-recipes-v1-herstel` before the starter data is used. Never write code that wipes localStorage or IndexedDB.
- **Old data must keep loading.** Every stored shape passes through a `normalize*` function: `normalizeRecipe`, `normalizePlan` (it also converts the legacy man/vrouw/baby portion profiles), `normalizeSettings`, `normalizeMenu`, `normalizeShopping` and `normalizePantry`. Optional fields stay absent rather than getting misleading defaults.
- **Adding a persisted field:** add a normalizer, then wire it into `loadState()`, `starterState()`, `exportBackup()` (the backup JSON is currently `version: 4`) and `importBackup()`.
- **Images:**
  - **Uploaded images:** stored in IndexedDB (`keukenmaat-media`, store `images`). Recipes reference them as `image: "idb:<id>"`.
  - **In markup:** `recipeImageMarkup()` emits `<img data-image-id>`, and `hydrateRecipeImages()` fills in object URLs after each render.
  - **Allowed values:** `isValidRecipe()` whitelists the bundled `../assets/*.svg` paths and `idb:` ids.

### Routing and rendering

- **Routes:** routing uses hash routes such as `#/`, `#/recepten`, `#/categorie/<naam>`, `#/recept/<id>`, `#/weekmenu[/<date>]`, `#/boodschappen[/<date>]` and `#/voorraad`. `parseRoute()` produces the global `route`, `handleRoute()` runs on `hashchange`, and `renderDetail()` dispatches to a page renderer. The renderers are `renderHome`, `renderLibrary`, `renderWeekMenu`, `renderShoppingPage`, `renderPantryPage`, and the recipe page inside `renderDetail` itself.
- **Rendering:** every page is rendered with template strings into `#recipe-detail`. Escape user text with `escapeHtml()`, and use `icon(name)` for sprite icons.
- **Navigation:** `updateNav()` sets `aria-current` and the nav badges.
- **Events:** events are delegated on `#recipe-detail` using `data-*` attributes (`data-action`, `data-fact`, `data-meal-*`, `data-shop-check`, `data-expiry-*`, `data-pantry-*`). Several such listeners exist; they are split between `bindEvents`, `bindPlanner` and `bindRedesign`. Planner pages re-render through `refreshPlanner(focusSelector)`, which restores focus after the DOM is replaced.
- **Recipe view state:** state for the open recipe (servings, open panels, checked ingredients) lives in `view` and is not persisted, except `recipe.portionPlan`.

### Domain calculations

The README section "Berekeningen" is the spec.

- **Time:** total = sum of phases − overlap, never less than the longest phase.
- **Units:** units map to base g / ml / stuks via `UNIT_DEFINITIONS`. Unknown units only match themselves (`eigen:<unit>`).
- **Packs:** `packMath()` rounds packs up. Bought = packs × price; used ≈ ratio × price; left over = bought − used.
- **Shopping list:** `buildShoppingList(weekStart)` derives the list from the week menu. It merges by product or by ingredient base name (the text before the comma) plus dimension, and groups by store. Each item's `key` is what `shopping[week].checked` and `pantry[].source` refer to.
- **Shelf life:** checking off a shopping item opens `#expiry-dialog` when `settings.askExpiry` is on. The dialog creates a pantry entry linked by `source: {week, key}`. Unchecking the item removes that entry again.

## Conventions and constraints

- **Hover is never the only way.** Every hover preview (time breakdown, ingredient product info) also works by click, tap and keyboard focus. The pattern is CSS `:hover` inside `@media (hover: hover)`, plus `:has(:focus-visible)`, plus an `.open` / `.info-open` class toggled in JS.
- **Only real data.** The dashboard and stock views show only data the app actually has; never invented stock levels. The example prices in `STARTER_RECIPES` are fictional.
- **CSS layout:** colours are custom properties at the top of `app.css` (dark theme, `--amber` accent). Base styles target tablet. The phone layout is the `@media (max-width: 699px)` block near the end, followed by the `prefers-reduced-motion` and print blocks.
- **Service worker:** when you change cached files or add new ones, bump `CACHE_NAME` in `sw.js` and update `CORE_FILES`.
- **Libraries:** don't add frameworks, external image services or other libraries.
