# Northstar Supply — Nx Microfrontend

## Overview

Northstar Supply is a commerce demo built to show runtime Micro Frontend composition. Its Nx monorepo contains a React shell (host), a React shop (remote), a shared TypeScript contract, and three reusable UI components.

## Architecture

```text
Browser → Shell host (:4200)
              │
              └── runtime Module Federation
                         ▼
                  Shop remote (:4201)
                    ├── ProductList
                    ├── @northstar/types
                    └── @northstar/ui
```

The shell owns the page frame, navigation, hero, and remote loading/error states. The shop owns its catalogue, product data, and cart interaction. Vite Module Federation publishes `shop/ProductList` through `assets/remoteEntry.js`; the shell downloads and renders it in the browser.

## Technologies Used

- Nx 21, React 19, TypeScript, and Vite
- `@originjs/vite-plugin-federation`
- Vitest, Testing Library, and jsdom
- Responsive plain CSS

## Project Structure

```text
apps/
  shell/                 # Host/consumer, port 4200
  shop/                  # Remote/provider, port 4201
libs/
  types/                 # Shared Product interface
  ui/                    # Button, Card, Price
nx.json
package.json
tsconfig.base.json
```

## Running the Application

Requires Node.js 20+.

```bash
npm install
npm start
```

Open `http://localhost:4200`. The command builds both independent artifacts, then serves them together. To run them independently, use two terminals:

```bash
npm run start:shop    # http://localhost:4201
npm run start:shell   # http://localhost:4200
```

Shop is independently viewable at `http://localhost:4201`.

## Shared Types Library

`@northstar/types` exports one `Product` interface with required `id`, `name`, and `price` fields. The Shop imports it; the type is not duplicated in an application.

## Shared UI Library

`@northstar/ui` exports exactly the three requested components:

- `Button` accepts `label` and `onClick`.
- `Card` renders children in a bordered, elevated container.
- `Price` accepts a numeric `value` and formats it as USD using `Intl.NumberFormat`.

## Shop Application

The Shop is independently runnable and remotely consumable. `ProductList` renders four typed products with the shared `Card`, `Button`, and `Price`. “Add to cart” updates its local cart count.

## Module Federation Configuration

Shop exposes `./ProductList` from `./src/app/product-list.tsx`. Shell maps `shop` to `http://localhost:4201/assets/remoteEntry.js` and loads it with `lazy(() => import('shop/ProductList'))`. The feature is therefore not copied into Shell. React and React DOM are declared shared federation dependencies.

## Runtime Composition

1. The user opens Shell on port 4200.
2. Shell renders its independently compiled layout.
3. The browser requests Shop's remote entry from port 4201.
4. Module Federation resolves the exposed Product List.
5. Suspense replaces the loading state with Shop UI.
6. Product interactions execute inside the remote component.

## Testing

```bash
npm test
npm run build
```

Shared UI tests verify the Button label/click, Card children, and USD Price. Shop tests verify products, prices, shared cards/buttons, and cart state. The Shell test verifies the host renders a mocked federated module.

## Screenshots / Demo

After `npm start`, capture:

1. The workspace tree containing `apps/shell`, `apps/shop`, `libs/types`, and `libs/ui`.
2. Shop standalone at `http://localhost:4201`.
3. Shell consuming Shop at `http://localhost:4200`.
4. Browser Network evidence of `remoteEntry.js` loading from port 4201.

Store final evidence in `docs/screenshots/`.

## Challenges & Solutions

- **Remote load timing:** `React.lazy` and Suspense provide a loading state.
- **Remote unavailable:** an error boundary replaces only the remote area with recovery instructions; Shell remains usable.
- **Duplicate React runtimes:** React and React DOM are federation shared dependencies.
- **Consistency:** Nx path aliases let Shop consume shared types and UI without duplication.

## Architecture Decisions

### 1. What are the responsibilities of Shell and Shop?

Shell owns orchestration and global layout. Shop owns the catalogue and feature state and exposes that feature through Module Federation.

### 2. Why is Module Federation useful for Micro Frontends?

It lets separately built and served apps share modules at runtime. Teams can deploy a remote independently while the host composes one user experience.

### 3. Why put Product in a shared library?

A single contract prevents type drift and duplication. Consumers agree on one product shape, checked across the Nx dependency graph.

### 4. What are the benefits of a shared UI library?

It centralizes behavior, accessibility, formatting, and styling, reduces repeated code, and lets components be tested once and reused.

### 5. What is the difference between an Nx application and library?

An application is an executable/deployable entry point with serve and build targets. A library is reusable source consumed by apps or libraries and normally is not served independently.

### 6. What if Shop is unavailable?

The dynamic import rejects. Shell's error boundary displays instructions to start port 4201 and refresh while keeping the rest of Shell rendered. Production could add retry logic, monitoring, or a cached fallback.

### 7. Why is runtime composition different from a source import?

A source import is bundled into Shell at build time, coupling releases. Here the browser resolves `shop/ProductList` from Shop after Shell is built, preserving independent build and deployment boundaries.

## Conclusion

This project demonstrates the complete assignment: Nx organizes two apps and two shared libraries; Shop provides a typed reusable feature; Shell composes the independently served feature at runtime.
