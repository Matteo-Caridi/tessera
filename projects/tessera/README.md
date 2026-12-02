# Tessera

Accessible Angular components built on design tokens, Signals and standalone components.

[Storybook](https://matteo-caridi.github.io/tessera/) · [Source](https://github.com/Matteo-Caridi/tessera)

Each component is a small, finished piece: usable with the keyboard alone, announced correctly by screen readers, readable in light and dark mode (WCAG 2.2 AA contrast, checked by a test), and respectful of reduced motion and Windows high contrast mode.

## Components

| Component | Built on | Notes |
| --- | --- | --- |
| Button | native `<button>` or `<a>` | Four variants, two sizes, a loading state that stays focusable and ignores repeated clicks |
| Text field | native `<input>` | Visible label, hint and error wired with `aria-describedby`; works with `[(value)]` and reactive forms |
| Switch | `role="switch"` | For settings that apply immediately; optional description; reactive forms |
| Dialog | native `<dialog>` | Focus trap, inert page, Escape and focus return come from the browser |
| Toast | live regions | Errors interrupt, confirmations wait; pause on hover or focus; optional single action such as Undo |

Next: checkbox, select with search, tabs, data table with sorting and pagination, date picker.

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

## Decisions

- **Native elements first.** The button is a `<button>` with an attribute selector, so forms, links and keyboard behaviour work as the platform intends. The dialog uses `<dialog>` and `showModal()` instead of a custom overlay with a hand-made focus trap.
- **Loading is not disabled.** A disabled button loses focus and disappears for screen reader users at the moment they are waiting for feedback. The loading button stays focusable, sets `aria-busy` and blocks clicks in the capture phase, before any handler the application binds.
- **Labels are always visible.** Placeholders disappear while typing and often fail contrast; they are only used for examples.
- **Toasts never steal focus** and close only after enough time to read them (5 seconds, 10 with an action), paused while the pointer or focus is on them. Errors use an assertive live region; everything else is polite.
- **Touch targets of at least 44 × 44 px** for every control, including the small icon buttons inside dialogs and toasts.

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
