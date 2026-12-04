# HTML craft

How to build a material from [../assets/base.html](../assets/base.html) that teaches, works offline, and stays correct.

## Build order

1. **Write the logic first**, as plain functions with no DOM: `parse`, `simulate` (returns frames), `compute`, `make` (an exercise). Test them in `node` on cases you can check by hand when they are more than a few lines.
2. **Then the view**: `render(frame)` draws one frame; it reads state, never changes it.
3. **Then the wiring**: buttons, keys, input, tabs.
4. Delete every part of the skeleton you don't use, CSS included.

## Self-contained

- Inline `<style>` and `<script>`. No `<script src>`, `<link href>` to the network, web fonts, `fetch`, or images by URL. Inline SVG and `data:` URIs are fine.
- Vanilla JS, `"use strict"`. No build step, no framework.
- Must open by double-click (`file://`) and keep working with the network off.
- Escape user input before putting it in `innerHTML` (`esc()` in the skeleton), or use `textContent`.

## Layout and look

- `max-width` 720–1000px for reading materials; a wide canvas with horizontal scroll is fine for a `map` (a schema needs room).
- Keep the skeleton's tokens: they already handle light and dark mode via `prefers-color-scheme`. Color has meaning: amber = current, green = done/right, red = error/wrong, gray = inactive, accent blue = selected or the path taken, violet = a third category. Every color on screen appears in a legend.
- Header: `<h1>` + a `.sub` line with the rule in one or two sentences ("menor vai para a esquerda, maior para a direita").
- Text inside the figure: 11–14px, monospace for values (addresses, bits, code).
- SVG: set a `viewBox` and let it scale (`width:100%`); compute positions from the data (tree layout by in-order rank × depth, lanes by participant index) rather than fixed coordinates; recompute the `viewBox` height when the data grows.
- Responsive: it must stay usable at 380px wide (wrap rows, scroll wide canvases).

## Interaction

- Seed every input with the user's example from the conversation; validate on Apply/Enter with a message in the user's language under the input.
- Steppers: ⏮ ← → buttons, arrow keys, "Passo n / N", a narration line with `aria-live="polite"`. Disable ← on the first frame and → on the last.
- `map`: hover **and** click (touch has no hover) to focus a part; focusing dims the rest (`opacity .3`) and thickens the related edges.
- Presets as buttons for the interesting cases ("folha", "um filho", "dois filhos").
- Footer: keyboard shortcuts and anything simplified ("não mostra extension headers").

## Accessibility

- `<html lang>` set to the user's language; `<svg role="img">` with a `<title>`.
- Real `<button>`s and `<input>`s with labels or `aria-label`; tabs with `role="tab"` and `aria-selected`.
- Don't encode meaning by color alone: add a symbol, a pattern (dashed line) or a label.

## Correctness checklist

- The facts match the standard, spec or textbook (RFC numbers, the course's convention: successor vs predecessor on BST removal, 0- or 1-indexed arrays).
- Frames and answers come from code, and the code was run against hand-checked cases.
- Edge cases are handled or rejected with a clear message (empty input, duplicates, out of range, the degenerate case: empty tree, `::`, /32).
- Every `[[` placeholder is gone; no "lorem", no "TODO".
- `bin/check-html.js` passes; with a browser tool, the console is clean after one interaction.

## Updating a material

Edit the file in place, keep its name, and re-run the checks. When the user wants a variant ("agora para AVL"), make a new file and link both ways in their footers.
