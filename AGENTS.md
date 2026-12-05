# Repository Instructions — `vue-datatables-182`

## General Rules

- These instructions apply to the entire repository.
- Preserve existing user changes.
- Use `vim` for manual file editing.
- Install and update required dependencies without additional approval. Keep `package-lock.json` synchronized with `package.json`.
- Version changes, release tags, and package publishing require an explicit user request.

## Project

The project uses Vue 3, Composition API, TypeScript, CSS Grid, and ARIA.

Public API references:

- [API](docs/en/api/README.md)
- [DataTable](docs/en/api/data-table.md)
- [DataTableColumn](docs/en/api/data-table-column.md)
- [Customization](docs/ru/guides/customization.md)

Public types are located in `src/types/`. The package entry point is `src/index.ts`.

## Architecture

Maintain clear separation of responsibilities between architectural layers:

- `Core` — state management and state transition normalization.
- `DataProvider` — data retrieval and processing.
- `ColumnRegistry` / `ColumnObserver` — column registration and reactive metadata.
- `Controller` — action handlers and derived UI state.
- `Layout` — rendering and UI controls.
- `Plugin` / `Localization` — application-scoped configuration.

Primary data flow: props → `Core` → `DataProvider` → `Controller` → `Layout`.

Implementation resides in `src/components/`, tests in `tests/`, stories in `stories/`, and build configuration in `config/`.

## Code Quality

- Follow SOLID principles, particularly the Single Responsibility Principle.
- Keep files and functions small and focused.
- Prioritize readability over brevity. Do not compress code merely to reduce line count.
- Format non-empty objects and object types across multiple lines.
- Always use curly braces for `if` / `else` blocks.
- Separate logical groups of statements with blank lines.
- Avoid redundant comments and debugging code.
- Follow existing ESLint, Prettier, and Stylelint configurations. Do not disable rules without justification.

File naming conventions:

- Composables: `useName.ts`.
- Components: `PascalCase.vue`.
- Utilities: `kebab-case.ts`.

Use the `@/` alias for imports from `src/`.

## Invariants

- Do not mutate component props, data records, or VNode props.
- Preserve reactivity, stable keys, and public type safety.
- Do not replace generated type declarations with handwritten stubs.
- UI-only and row selection changes must not trigger data requests.
- Account for SSR when accessing browser APIs.
- Clean up event listeners, timers, and pending requests when components are unmounted.
- Preserve accessibility and keyboard navigation.
- Use public CSS custom properties for styling.
- Maintain compatibility with Firefox 84.0 and the supported Vue version range.
- Avoid unnecessary breaking changes to the public API.

## Commands

Use Node.js 24 and install dependencies with `npm ci`.

| Command | Purpose |
| --- | --- |
| `npm run check:types` | Type checking |
| `npm test` | Unit tests |
| `npm run lint` | Code linting |
| `npm run stylelint` | Style linting |
| `npm run check:code` | Comprehensive code validation |
| `npm run build` | Package build |
| `npm run check:package` | Package validation |
| `npm run storybook` | Start Storybook |
| `npm run build:storybook` | Build Storybook |
| `npm run test:storybook` | Browser tests |
| `npm run benchmark:local` | Performance benchmarks |

## Validation

- Cover behavioral changes with regression tests.
- Test observable behavior rather than implementation details.
- Restore mocks and stubs after tests.
- Select validation steps appropriate to the scope of changes.
- Validate public API, exports, and declaration changes using `check:package`.
- Validate UI changes through Storybook.
- Keep documentation, stories, and `CHANGELOG` up to date.
- Do not treat a successful build as evidence that browser tests have passed.

## Build and Publishing

- Preserve the package contract: ESM, CSS, and TypeScript declarations.
- Do not manually edit generated artifacts.
- Avoid introducing unnecessary runtime dependencies.
- Do not modify the publishing workflow unless explicitly requested.

Additional documentation:

- [Storybook](docs/development/storybook.md)
- [Publishing](docs/development/publishing.md)
