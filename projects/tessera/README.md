# Tessera

Accessible Angular components built on design tokens, Signals and standalone components.

[Storybook](https://matteo-caridi.github.io/tessera/) · [Source](https://github.com/Matteo-Caridi/tessera)

I started it to collect the patterns I keep rebuilding at work, done properly: keyboard support, screen reader labels, light and dark themes with AA contrast (checked in CI), reduced motion.

## Components

| Component | Built on | Notes |
| --- | --- | --- |
| Button | native `<button>` or `<a>` | Four variants, two sizes, a loading state that stays focusable and ignores repeated clicks |
| Table | native `<table>` | Caption, sortable columns with `aria-sort`, natural sort (INV-2 before INV-10), custom cell format, pagination, empty state, sort and page changes announced |
| Tabs | ARIA tabs pattern | Roving tabindex, arrows, Home/End, disabled tabs skipped, content rendered only for the selected tab |
| Text field | native `<input>` | Visible label, hint and error wired with `aria-describedby`; works with `[(value)]` and reactive forms |
| Checkbox | native `<input type="checkbox">` | Label, description, error, indeterminate state for "select all"; reactive forms |
| Radio group | native radios in a `<fieldset>` | Legend, per-option description, disabled options skipped by the arrow keys; reactive forms |
| Select | ARIA 1.2 combobox | Type to filter (ignores case and accents), arrows, Home/End, Enter, Escape; disabled options; empty state; reactive forms |
| Switch | `role="switch"` | For settings that apply immediately; optional description; reactive forms |
| Dialog | native `<dialog>` | Focus trap, inert page, Escape and focus return come from the browser |
| Toast | live regions | Errors interrupt, confirmations wait; pause on hover or focus; optional single action such as Undo |

Coming next: date picker, tooltip, card.

## Usage

```ts
import { Button, TextField } from 'ngx-tessera';

@Component({
  imports: [Button, TextField],
  template: `
    <tes-text-field label="Email" type="email" autocomplete="email" [(value)]="email" [error]="emailError()" />
    <button tes-button variant="primary" [loading]="saving()" (click)="save()">Save changes</button>
  `,
})
export class Settings {}
```

Include the tokens once in the global stylesheet:

```scss
@use 'ngx-tessera/styles/tokens';
```

The theme follows the operating system. To force one, set `data-theme="light"` or `data-theme="dark"` on `<html>`.

## Design tokens

Tokens are written in the [W3C Design Tokens format](https://www.designtokens.org/) in `tokens/`, so they can be imported into design tools. `npm run tokens` turns them into CSS custom properties.

There are two layers. Primitives are the raw palette, named after mosaic materials (stone, lapis, malachite, ochre, cinnabar). Semantic tokens describe intent (canvas, surface, text, accent, danger) and are the only ones components may use; dark mode remaps this layer alone. `npm run test:tokens` fails if:

- the generated stylesheet is out of date;
- light and dark mode do not define the same tokens;
- a component reads a primitive colour directly;
- a text colour falls below 4.5:1, or an outline or focus ring below 3:1, against its background in either theme.

## Notes

- Native elements where possible: `<button>` with an attribute selector, `<dialog>` with `showModal()`. Less code, and focus handling comes for free.
- A loading button is not `disabled`: it keeps focus and sets `aria-busy`, clicks are blocked in the capture phase.
- Labels are always visible, placeholders are only examples.
- Toasts don't steal focus and pause on hover/focus. Errors go in an `alert` region, the rest in `status`.
- Controls are at least 44px high.

## Development

```bash
npm install
npm run storybook      # component explorer on http://localhost:6006
npm test               # unit tests (Vitest)
npm run test:tokens    # token sync and contrast checks
npm run build          # library build in dist/tessera
```

## License

MIT
