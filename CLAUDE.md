# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static client-side Midjourney Prompt Helper web app served via XAMPP. No build step, no package manager, no framework — pure HTML/CSS/JS.

**Local URL:** `http://localhost/PromptGenerator/`

## Architecture

Three files form the entire application:

- **`index.html`** — Structure and all static markup. Uses `data-i18n` attributes on every translatable element for the i18n system. Uses `data-i18n-placeholder` for input placeholders.
- **`style.css`** — All styling. Light theme using CSS custom properties defined in `:root`. Purple (`#6f42c1`) is the primary accent color.
- **`app.js`** — All logic. No dependencies.

### Key data structures in `app.js`

| Object | Purpose |
|--------|---------|
| `LANG` | i18n strings for `en` and `zh` keyed by dot-notation keys (e.g. `'cat.styles'`) |
| `DATA` | English arrays of selectable items per category (`styles`, `lighting`, `camera`, `artists`, `colors`, `materials`) |
| `DATA_ZH` | Chinese label maps — `{ [englishKey]: '中文' }` per category. Artists category is intentionally empty (proper nouns stay English). |
| `state` | Runtime state: `selected` (Map of category → Set of English keys), `currentCategory`, `lang` |

### i18n system

- `t(key)` — looks up translation in `LANG[state.lang]`, falls back to `LANG.en`
- `applyLang()` — iterates all `[data-i18n]` and `[data-i18n-placeholder]` elements and updates text/placeholders; also re-renders modal grid and selected tags
- `toggleLang()` — switches between `'en'` / `'zh'`, persists to `localStorage` as `'pf-lang'`
- Language toggle button is in `.page-header` (top-right, `id="langToggle"`)

### Prompt building rule

`state.selected` always stores **English** item keys. `buildPrompt()` reads these English keys directly into the `/imagine prompt:` output. The `getLabel(cat, item)` helper returns the Chinese label for UI display only — it never affects the prompt.

### Modal flow

`openModal(cat)` → `renderModalGrid(DATA[cat])` → `toggleItem()` stores English key in `state.selected[cat]` → `closeModalBtn()` → `renderSelectedTags()` + `updateCatButtons()` + `buildPrompt()`

## Adding a new category

1. Add English array to `DATA` in `app.js`
2. Add Chinese map to `DATA_ZH`
3. Add `modal.title.<cat>` key to both `LANG.en` and `LANG.zh`
4. Add `cat.<cat>` key to both language objects
5. Add a `.cat-btn` button in `index.html` with `data-cat="<cat>"` and a `<span data-i18n="cat.<cat>">` inside
6. Add a `<span class="cat-badge" id="badge-<cat>">` inside that button

## Adding a new translatable string

1. Add the element to HTML with `data-i18n="some.key"` (or `data-i18n-placeholder` for inputs)
2. Add `'some.key': '...'` to both `LANG.en` and `LANG.zh` in `app.js`
