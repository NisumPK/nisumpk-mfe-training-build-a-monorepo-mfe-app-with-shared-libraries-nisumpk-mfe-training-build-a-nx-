# Nx MFE Workspace — Shell Host + Shop Remote

## Overview

This project is an **Nx monorepo** that demonstrates Micro Frontends with **Module Federation**.

It contains:

- **`shell`** — Host / Consumer application
- **`shop`** — Remote / Provider application that exposes a Product List
- **`libs/types`** — Shared TypeScript types (`Product`)
- **`libs/ui`** — Shared React UI components (`Button`, `Card`, `Price`)

The Shell loads the Shop Product List **at runtime** through Module Federation. The Product List is not copied into the Shell source code.

---

## Architecture

```text
                    ┌─────────────────────┐
                    │      Shell App      │
                    │   Host / Consumer   │
                    │   (port 4200)       │
                    └──────────┬──────────┘
                               │
                               │ Module Federation
                               ▼
                    ┌─────────────────────┐
                    │      Shop App       │
                    │  Remote / Provider  │
                    │   (port 4201)       │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
             ┌──────▼──────┐       ┌──────▼──────┐
             │ Shared Types│       │  Shared UI  │
             │   Library   │       │   Library   │
             └─────────────┘       └─────────────┘
```

### Runtime flow

```text
1. User opens Shell (http://localhost:4200)
2. Shell starts and requests the Shop remote entry
3. Shop exposes ProductList via remoteEntry.js
4. Shell lazily loads shop/ProductList
5. Product List renders inside the Shell layout
```

---

## Technologies Used

| Technology | Role |
|---|---|
| **Nx** | Monorepo tooling, project graph, generators |
| **React 19** | UI framework |
| **TypeScript** | Type safety across apps and libraries |
| **Vite** | Bundler / dev server |
| **@module-federation/vite** | Module Federation for Vite (Host ↔ Remote) |
| **Tailwind CSS** | Utility-first styling for apps and shared UI |
| **Vitest + Testing Library** | Unit / component tests |

> Note: The assignment tips reference `@originjs/vite-plugin-federation`. This workspace uses `@module-federation/vite` because it has stronger Vite 8 compatibility and supports serving remotes with `nx serve` in development.

---

## Project Structure

```text
.
├── apps/
│   ├── shell/                 # Host application
│   │   └── src/app/app.tsx    # Loads shop/ProductList via MF
│   └── shop/                  # Remote application
│       └── src/app/
│           ├── product-list.tsx   # Exposed federated module
│           └── products.ts        # Mock product data
├── libs/
│   ├── types/                 # @nx-mfe-workspace/types
│   │   └── src/lib/product.ts
│   └── ui/                    # @nx-mfe-workspace/ui
│       └── src/lib/
│           ├── button/
│           ├── card/
│           └── price/
├── docs/screenshots/
├── nx.json
├── package.json
├── tsconfig.base.json
└── README.md
```

Path aliases (from `tsconfig.base.json`):

- `@nx-mfe-workspace/types` → `libs/types`
- `@nx-mfe-workspace/ui` → `libs/ui`

---

## Running the Application

### Install dependencies

```bash
npm install
```

### Start the Shop Remote first

```bash
npx nx serve shop
```

Shop runs at [http://localhost:4201](http://localhost:4201) and serves `remoteEntry.js`.

### Start the Shell Host

In a second terminal:

```bash
npx nx serve shell
```

Shell runs at [http://localhost:4200](http://localhost:4200) and loads the Shop Product List at runtime.

### Useful scripts

```bash
npm run start:shop      # nx serve shop
npm run start:shell     # nx serve shell
npm test                # run ui + shop + shell tests
npm run build:shop
npm run build:shell
```

> Always start the **Shop remote before the Shell host**. If Shop is down, Shell shows a friendly error instead of crashing.

---

## Shared Types Library

Library: `@nx-mfe-workspace/types`

```typescript
export interface Product {
  id: number;
  name: string;
  price: number;
}
```

The Shop application imports this interface and does **not** redefine it locally:

```typescript
import { Product } from '@nx-mfe-workspace/types';
```

---

## Shared UI Library

Library: `@nx-mfe-workspace/ui`

### Button

Accepts `label` and `onClick`.

```tsx
<Button label="Add to Cart" onClick={handleClick} />
```

### Card

Wraps children in a bordered, shadowed container with spacing.

```tsx
<Card>
  <h2>Wireless Headphones</h2>
</Card>
```

### Price

Accepts a numeric `value` and formats it as **USD** using `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`.

```tsx
<Price value={99.99} />  // renders: $99.99
```

---

## Shop Application

The Shop remote:

- Owns the Product List UI
- Uses the shared `Product` type
- Uses shared `Button`, `Card`, and `Price` components
- Displays at least 4 mock products
- Exposes `./ProductList` through Module Federation
- Can run independently at port `4201`
- **Add to Cart** shows a fixed bottom-right **toast** confirmation (demo only — a full cart/checkout flow is **not** part of this assignment)
- Product cards use a responsive **CSS grid** (`1 / 2 / 3 / 4` columns) with consistent spacing

---

## Module Federation Configuration

### Shop (Remote / Provider)

Configured in `apps/shop/vite.config.mts`:

- Federation name: `shop`
- Exposes: `./ProductList` → `./src/app/product-list.tsx`
- Remote entry: `http://localhost:4201/remoteEntry.js`
- Shares `react` and `react-dom` as singletons

### Shell (Host / Consumer)

Configured in `apps/shell/vite.config.mts`:

- Federation name: `shell`
- Consumes remote `shop` from `http://localhost:4201/remoteEntry.js`
- Lazily imports `shop/ProductList`
- Shares `react` and `react-dom` as singletons

Shell usage (simplified):

```tsx
const RemoteProductList = lazy(() => import('shop/ProductList'));
```

---

## Runtime Composition

The Shell does **not** import Shop source files through the monorepo path aliases for the Product List.

Instead:

1. Shop builds/serves a federated `remoteEntry.js`
2. Shell resolves `shop/ProductList` through Module Federation at runtime
3. The Product List appears inside the Shell layout

This keeps the apps independently deployable while still sharing types and UI via Nx libraries.

---

## Testing

```bash
npm test
# or
npx nx run-many -t test --projects=ui,shop,shell
```

Covered scenarios:

**Shared UI**

- Button renders label and calls `onClick`
- Card renders children
- Price renders USD currency (e.g. `$99.99`)

**Shop**

- Product List renders
- Product names and prices display
- Shared Card and Button are used

**Shell**

- Host layout renders
- Remote Product List import is mocked in unit tests

---

## Screenshots / Demo

Screenshots live in `docs/screenshots/`:

| File | Description |
|---|---|
| `01-workspace-structure.png` | Nx workspace layout (`apps/` + `libs/`) |
| `02-shop-independent.png` | Shop running independently with Product List |
| `03-shell-with-remote.png` | Shell loading Product List from Shop remote |
| `04-runtime-composition.png` | Final Host → Remote → Product List composition |

---

## Challenges & Solutions

1. **Vite 8 + Module Federation**  
   `@originjs/vite-plugin-federation` struggled with Vite 8 serve-mode composition (Host stayed on “Loading…”). Switching to `@module-federation/vite` restored reliable Host ↔ Remote loading with `nx serve`.

2. **Remote unavailable**  
   Shell wraps the federated import in `Suspense` + an error boundary so users see a clear recovery message when Shop is not running.

3. **Unit testing federated imports**  
   Federation transforms are disabled in Vitest mode and `shop/ProductList` is aliased to a local mock.

4. **Shared library boundaries**  
   Types and UI live in Nx libraries with path aliases, so Shop consumes them without duplication.

---

## Architecture Decisions

### Question 1

**What is the responsibility of the Shell application and what is the responsibility of the Shop application?**

- **Shell** is the Host/Consumer: application shell, layout, and runtime composition of remotes.
- **Shop** is the Remote/Provider: owns product UI/data presentation and exposes `ProductList` for federation.

### Question 2

**Why is Module Federation useful for Micro Frontends?**

It lets independently built apps share UI at runtime without merging source trees. Teams can develop/deploy remotes separately while hosts compose them in the browser.

### Question 3

**Why should the Product interface be placed in a shared library instead of being duplicated inside the Shop application?**

A shared type is a single source of truth. Duplication risks drift between apps/libraries and breaks consistency as the monorepo grows.

### Question 4

**What are the benefits of creating a shared UI library in an Nx monorepo?**

Reusable components, consistent UX, less duplicated CSS/markup, and safer refactors through a clear dependency graph.

### Question 5

**What is the difference between an Nx application and an Nx library?**

- **Applications** are deployable/runnable entry points (`shell`, `shop`).
- **Libraries** are reusable building blocks consumed by apps (`types`, `ui`) and are not typically deployed alone.

### Question 6

**What happens if the Shop Remote is unavailable when the Shell tries to load it?**

The lazy import fails. This implementation catches that with an error boundary and shows: “Shop remote unavailable” plus the command to start Shop (`npx nx serve shop`). Production systems may also add retries, circuit breakers, or fallback UI.

### Question 7

**Why is runtime composition different from simply importing the Shop application's source code directly into the Shell?**

A direct import couples build/deploy cycles and turns Shop into a compile-time library. Runtime composition loads a separately served bundle, preserving independent versioning, deployment, and failure isolation.

---

## Conclusion

This workspace shows how an Nx monorepo can organize:

```text
Nx Monorepo
     │
     ├── Shell Host
     ├── Shop Remote
     ├── Shared Types
     └── Shared UI
            │
            ▼
     Runtime Composition
```

Applications stay independently runnable, shared libraries reduce duplication, and Module Federation composes the Product List into the Shell at runtime.

---

## Deadline note

Assignment submission target: **28 August 2026**.
