# Nx Micro Frontend Workspace

## Overview

This project is a Micro Frontend (MFE) application built using an **Nx monorepo** with **React**, **TypeScript**, and **Module Federation**. It demonstrates how multiple independently developed applications can be composed at runtime while sharing common code through Nx libraries.

The workspace contains:

- **Shell** — Host/Consumer application that loads and renders remote modules
- **Shop** — Remote/Provider application that exposes its Product List component
- **Shared Types Library** — Contains the `Product` interface used across applications
- **Shared UI Library** — Contains reusable `Button`, `Card`, and `Price` components

## Architecture

```
                    ┌─────────────────────┐
                    │      Shell App      │
                    │   Host / Consumer   │
                    │       Port 4200     │
                    └──────────┬──────────┘
                               │
                               │ Module Federation
                               │ (Runtime Load)
                               ▼
                    ┌─────────────────────┐
                    │      Shop App       │
                    │  Remote / Provider  │
                    │       Port 4201     │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
             ┌──────▼──────┐       ┌──────▼──────┐
             │ Shared Types│       │  Shared UI  │
             │   Library   │       │   Library   │
             └─────────────┘       └─────────────┘
```

### Runtime Composition Flow

1. User opens Shell at `http://localhost:4200`
2. Shell starts and renders its layout
3. Shell loads the Shop Remote entry point from `http://localhost:4201/remoteEntry.js`
4. Shop exposes the `ProductList` component
5. Shell dynamically imports and renders `ProductList` inside its UI
6. User sees the Shop Product List embedded within the Shell application

## Technologies Used

| Technology | Purpose |
|------------|---------|
| **Nx** | Monorepo management, build orchestration, dependency graph |
| **React 18** | UI framework with hooks and concurrent features |
| **TypeScript** | Type-safe development with strict mode |
| **Module Federation** | Runtime composition of independently deployed micro frontends |
| **Vite** | Fast development server and optimized builds |
| **Vitest** | Unit and component testing |
| **Testing Library** | React component testing utilities |
| **CSS** | Component-scoped styling |

## Project Structure

```
nx-mfe-workspace/
│
├── apps/
│   ├── shell/                          # Host application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── app.tsx             # Main shell component
│   │   │   │   ├── app.css             # Shell styles
│   │   │   │   └── app.spec.tsx        # Shell tests
│   │   │   ├── main.tsx                # Entry point
│   │   │   └── index.html              # HTML template
│   │   ├── module-federation.config.ts # MF Host config
│   │   ├── vite.config.ts              # Vite + MF plugin config
│   │   ├── project.json                # Nx project config
│   │   └── tsconfig.app.json           # TypeScript config
│   │
│   └── shop/                           # Remote application
│       ├── src/
│       │   ├── app/
│       │   │   ├── app.tsx             # Standalone shop app
│       │   │   ├── app.css             # Shop styles
│       │   │   ├── product-list.tsx    # Exposed ProductList
│       │   │   ├── product-list.css    # ProductList styles
│       │   │   └── product-list.spec.tsx # ProductList tests
│       │   ├── main.tsx                # Entry point
│       │   └── index.html              # HTML template
│       ├── module-federation.config.ts # MF Remote config
│       ├── vite.config.ts              # Vite + MF plugin config
│       ├── project.json                # Nx project config
│       └── tsconfig.app.json           # TypeScript config
│
├── libs/
│   ├── types/                          # Shared TypeScript types
│   │   ├── src/
│   │   │   └── index.ts                # Product interface
│   │   ├── project.json                # Nx library config
│   │   └── tsconfig.lib.json           # TypeScript config
│   │
│   └── ui/                             # Shared UI components
│       ├── src/
│       │   ├── button/
│       │   │   ├── button.tsx          # Button component
│       │   │   ├── button.css          # Button styles
│       │   │   └── button.spec.tsx     # Button tests
│       │   ├── card/
│       │   │   ├── card.tsx            # Card component
│       │   │   ├── card.css            # Card styles
│       │   │   └── card.spec.tsx       # Card tests
│       │   ├── price/
│       │   │   ├── price.tsx           # Price component
│       │   │   ├── price.css           # Price styles
│       │   │   └── price.spec.tsx      # Price tests
│       │   └── index.ts                # Public API exports
│       ├── project.json                # Nx library config
│       ├── tsconfig.lib.json           # TypeScript config
│       └── vite.config.ts              # Test config
│
├── package.json                        # Dependencies & scripts
├── nx.json                             # Nx workspace config
├── tsconfig.base.json                  # Root TypeScript config
├── tsconfig.json                       # Root TS project references
├── vitest.setup.ts                     # Vitest global setup
├── .eslintrc.json                      # ESLint config
├── .prettierrc                         # Prettier config
└── README.md                           # This file
```

## Running the Application

### Prerequisites

- Node.js 18+ or 20+
- npm 9+ or pnpm 8+

### Installation

```bash
# Install dependencies
npm install
```

### Development Mode

**Important:** The Shop Remote must be running before the Shell Host attempts to load it.

```bash
# Terminal 1 — Start the Shop Remote (runs on port 4201)
npx nx serve shop

# Terminal 2 — Start the Shell Host (runs on port 4200)
npx nx serve shell
```

Or run both in parallel:

```bash
npx nx run-many -t serve -p shell shop --parallel
```

### Access the Applications

| Application | URL | Description |
|-------------|-----|-------------|
| Shell Host | http://localhost:4200 | Main application with embedded Shop Remote |
| Shop Remote | http://localhost:4201 | Standalone Shop with Product List |

### Build for Production

```bash
# Build all applications and libraries
npx nx run-many -t build

# Build specific app
npx nx build shell
npx nx build shop
```

### Run Tests

```bash
# Run all tests
npx nx run-many -t test

# Run tests for specific project
npx nx test shell
npx nx test shop
npx nx test ui
```

## Shared Types Library

The `libs/types` library provides a centralized location for TypeScript interfaces shared across applications.

### Product Interface

```typescript
export interface Product {
  id: number;      // Unique identifier
  name: string;    // Display name
  price: number;   // Price in USD
}
```

### Usage

```typescript
import { Product } from '@nx-mfe-workspace/types';

const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 99.99 },
];
```

The Shop application imports this interface instead of duplicating it, ensuring type consistency across the monorepo.

## Shared UI Library

The `libs/ui` library contains three reusable React components with TypeScript props and CSS styling.

### Button

A clickable button with label and onClick handler.

```typescript
export interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}
```

```tsx
<Button label="Add to Cart" onClick={handleClick} />
```

### Card

A container component with border, shadow, and spacing.

```typescript
export interface CardProps {
  children: ReactNode;
  className?: string;
}
```

```tsx
<Card>
  <h2>Wireless Headphones</h2>
  <p>Product information</p>
</Card>
```

### Price

Displays a numeric value as formatted currency.

```typescript
export interface PriceProps {
  value: number;
  currency?: string;  // Default: 'USD'
  decimals?: number;  // Default: 2
}
```

```tsx
<Price value={99.99} />
// Renders: $99.99

<Price value={99.99} currency="EUR" />
// Renders: €99.99
```

**Currency Format:** Uses `Intl.NumberFormat` with `en-US` locale. Default format is `$XX.XX` (USD).

## Shop Application

The Shop application is a standalone React application that can run independently on port 4201. It contains:

- **Product List** — Displays 4 mock products using shared components
- **Shared Type Usage** — Imports `Product` from `@nx-mfe-workspace/types`
- **Shared UI Usage** — Uses `Button`, `Card`, and `Price` from `@nx-mfe-workspace/ui`

### Product Data

```typescript
const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 99.99 },
  { id: 2, name: 'Laptop Stand', price: 49.99 },
  { id: 3, name: 'Mechanical Keyboard', price: 89.99 },
  { id: 4, name: 'Wireless Mouse', price: 39.99 },
];
```

### Exposed Module

The `ProductList` component is exposed via Module Federation:

```typescript
// module-federation.config.ts
const config: ModuleFederationConfig = {
  name: 'shop',
  exposes: {
    './ProductList': './src/app/product-list.tsx',
  },
};
```

## Module Federation Configuration

### Shop (Remote)

```typescript
// apps/shop/vite.config.ts
federation({
  name: 'shop',
  filename: 'remoteEntry.js',
  exposes: {
    './ProductList': './src/app/product-list.tsx',
  },
  shared: ['react', 'react-dom'],
}),
```

The Shop application:
- Is configured as a Module Federation Remote
- Exposes `ProductList` at `./ProductList`
- Generates `remoteEntry.js` as the entry point
- Shares React and ReactDOM to prevent duplicate loading
- Runs independently on port 4201

### Shell (Host)

```typescript
// apps/shell/vite.config.ts
federation({
  name: 'shell',
  remotes: {
    shop: 'shop@http://localhost:4201/remoteEntry.js',
  },
  shared: ['react', 'react-dom'],
}),
```

The Shell application:
- Is configured as a Module Federation Host
- Declares `shop` as a remote with entry URL
- Dynamically imports `shop/ProductList` via lazy loading
- Renders the Product List inside its own layout
- Runs on port 4200

### Type Declarations

Remote module types are declared in `src/global.d.ts`:

```typescript
declare module 'shop/ProductList' {
  import { ComponentType } from 'react';
  const ProductList: ComponentType<ProductListProps>;
  export default ProductList;
}
```

## Runtime Composition

The final application demonstrates runtime composition through the following flow:

```
1. User opens Shell (localhost:4200)
        ↓
2. Shell renders its layout (header, intro, footer)
        ↓
3. Shell encounters <ProductList /> (lazy loaded)
        ↓
4. Module Federation runtime fetches
   http://localhost:4201/remoteEntry.js
        ↓
5. Shop Remote's ProductList component is loaded
        ↓
6. Shell renders ProductList inside its remote-section
        ↓
7. User sees the Shop UI embedded within Shell
```

### Key Characteristics

- The Product List is **not** copied or statically imported into the Shell
- The Shop application can be deployed and updated independently
- The Shell only knows the remote's URL, not its internal implementation
- Shared dependencies (React) are loaded only once via the `shared` config

## Testing

Tests are written using **Vitest** and **React Testing Library**.

### Shared UI Tests

| Component | Tests |
|-----------|-------|
| **Button** | Renders correctly, displays label, calls onClick, respects disabled state |
| **Card** | Renders children, applies custom className |
| **Price** | Formats USD correctly, formats EUR correctly, handles whole numbers and zero |

### Shop Tests

| Test | Description |
|------|-------------|
| Renders all products | Verifies 4 products are displayed |
| Displays product prices | Verifies all prices are shown |
| Renders Add to Cart buttons | Verifies 4 buttons exist |
| Calls onAddToCart | Verifies callback is triggered on click |
| Button state changes | Verifies button text updates after click |
| Uses shared Card | Verifies Card CSS class is present |
| Uses shared Button | Verifies Button CSS class is present |

### Shell Tests

| Test | Description |
|------|-------------|
| Renders header | Verifies shell title is displayed |
| Cart badge initial state | Verifies cart shows 0 items |
| Welcome section | Verifies intro text is rendered |
| Remote section heading | Verifies products section is present |

### Running Tests

```bash
# All tests
npx nx run-many -t test

# With coverage
npx nx run-many -t test --coverage

# Watch mode
npx nx test shell --watch
```

## Screenshots / Demo

### 1. Nx Workspace Structure

```
✅ apps/shell/      — Host application
✅ apps/shop/       — Remote application
✅ libs/types/      — Shared types library
✅ libs/ui/         — Shared UI library
```

### 2. Shop Application (Running Independently)

When you run `npx nx serve shop` and visit `http://localhost:4201`:

- Green gradient header with "Shop Remote Application" title
- Info card explaining the Remote's role in Module Federation
- Product catalog with 4 products displayed in a responsive grid
- Each product shows name, price, and "Add to Cart" button

### 3. Shell Application (Loading Shop Remote)

When you run `npx nx serve shell` and visit `http://localhost:4200`:

- Purple gradient header with "Micro Frontend Shop" title
- Cart badge showing item count
- Welcome section explaining the Host/Remote architecture
- Products section loading the Shop Remote dynamically
- Same 4 products rendered inside the Shell layout

### 4. Runtime Composition

```
┌─────────────────────────────────────────────┐
│  🛒 Micro Frontend Shop          Cart: 0    │  ← Shell Header
├─────────────────────────────────────────────┤
│  Welcome to the Shell Application           │  ← Shell Content
│  ...                                        │
├─────────────────────────────────────────────┤
│  📦 Products (Loaded from Shop Remote)      │  ← Shell Section
│  ┌─────────────┐ ┌─────────────┐            │
│  │Wireless     │ │Laptop       │            │
│  │Headphones   │ │Stand        │            │  ← Remote ProductList
│  │$99.99       │ │$49.99       │            │     (loaded at runtime)
│  │[Add to Cart]│ │[Add to Cart]│            │
│  └─────────────┘ └─────────────┘            │
│  ┌─────────────┐ ┌─────────────┐            │
│  │Mechanical   │ │Wireless     │            │
│  │Keyboard     │ │Mouse        │            │
│  │$89.99       │ │$39.99       │            │
│  │[Add to Cart]│ │[Add to Cart]│            │
│  └─────────────┘ └─────────────┘            │
├─────────────────────────────────────────────┤
│  Shell Host Application | Nx + React + MF   │  ← Shell Footer
└─────────────────────────────────────────────┘
```

## Challenges & Solutions

### Challenge 1: Module Federation with Vite

**Problem:** Nx's Module Federation setup traditionally uses Webpack, but Vite is faster and more modern.

**Solution:** Used `@module-federation/enhanced/vite` plugin which provides native Vite support for Module Federation. This allows both applications to use Vite while maintaining full MF compatibility.

### Challenge 2: Type Safety for Remote Modules

**Problem:** TypeScript doesn't know about dynamically loaded remote modules, causing type errors.

**Solution:** Created `src/global.d.ts` with module declarations for `shop/ProductList`. This provides type safety when the Shell imports the remote component.

### Challenge 3: Shared Dependencies

**Problem:** Without sharing React, both Shell and Shop would load their own React bundle, causing errors and bloat.

**Solution:** Configured `shared: ['react', 'react-dom']` in both Vite configs. Module Federation ensures only one instance of React is loaded, regardless of how many remotes are consumed.

### Challenge 4: CORS for Remote Entry

**Problem:** The Shop Remote serves `remoteEntry.js` from a different origin (port 4201), which can trigger CORS errors.

**Solution:** Added `cors: true` to the Shop's Vite server configuration, allowing the Shell on port 4200 to fetch the remote entry without cross-origin issues.

### Challenge 5: Testing Federated Components

**Problem:** Vitest cannot resolve remote module imports like `shop/ProductList` during testing.

**Solution:** Used `vi.mock()` in Shell tests to mock the remote module with a local stub component, allowing tests to run without needing the actual remote server.

## Architecture Decisions

### Question 1
**What is the responsibility of the Shell application and what is the responsibility of the Shop application?**

**Shell (Host):**
- Provides the main application layout and navigation structure
- Orchestrates the loading and rendering of remote micro frontends
- Manages global state that spans across remotes (e.g., cart count)
- Handles routing and authentication at the application level
- Acts as the integration point for all micro frontends

**Shop (Remote):**
- Owns and maintains the product catalog UI and logic
- Exposes specific components (ProductList) for consumption by the Host
- Can run independently as a standalone application
- Focuses on a single business domain (e-commerce products)
- Can be developed, tested, and deployed independently

### Question 2
**Why is Module Federation useful for Micro Frontends?**

Module Federation is useful because it enables **runtime integration** of independently built and deployed applications. Key benefits include:

1. **Independent Deployment** — Each MFE can be deployed on its own schedule without rebuilding the entire application
2. **Runtime Loading** — Remotes are loaded dynamically when needed, not bundled at build time
3. **Shared Dependencies** — Common libraries (React, ReactDOM) are loaded only once across all MFEs
4. **Technology Agnostic** — Different teams can use different frameworks/versions as long as they expose compatible modules
5. **Loose Coupling** — The Host only needs to know the remote's URL, not its internal implementation
6. **Versioning** — Different versions of remotes can coexist, enabling gradual rollouts

### Question 3
**Why should the Product interface be placed in a shared library instead of being duplicated inside the Shop application?**

Placing the `Product` interface in a shared library provides several advantages:

1. **Single Source of Truth** — Any change to the Product structure is made in one place and propagates to all consumers
2. **Type Consistency** — Both Host and Remote use the exact same type definition, preventing runtime errors from mismatched shapes
3. **DRY Principle** — Eliminates code duplication across applications
4. **Nx Dependency Graph** — Nx can track which apps depend on the types library and only rebuild affected projects
5. **Easier Refactoring** — Renaming fields or adding properties requires changes in only one location
6. **Documentation** — The shared library serves as a contract between teams

### Question 4
**What are the benefits of creating a shared UI library in an Nx monorepo?**

1. **Design Consistency** — All applications use the same visual components, ensuring a unified user experience
2. **Reduced Bundle Size** — Shared components are built once and referenced by multiple apps
3. **Faster Development** — Teams don't need to rebuild common components for each application
4. **Easier Maintenance** — Bug fixes and design updates apply to all consumers automatically
5. **Testing Efficiency** — Components are tested once in the library, reducing redundant test suites
6. **Nx Caching** — Nx can cache library builds and only rebuild when source files change
7. **Enforced Boundaries** — Nx lint rules prevent circular dependencies and enforce architectural constraints

### Question 5
**What is the difference between an Nx application and an Nx library?**

| Aspect | Nx Application | Nx Library |
|--------|---------------|------------|
| **Purpose** | Entry point that users interact with | Reusable code consumed by apps or other libs |
| **Deployability** | Can be deployed independently | Bundled into consuming applications |
| **Examples** | Shell, Shop | types, ui |
| **Build Output** | Runnable bundle (HTML, JS, CSS) | Compiled module or component collection |
| **Dependencies** | Can depend on libraries | Can depend on other libraries |
| **Testing** | Integration and E2E tests | Unit and component tests |
| **Port** | Serves on a port (4200, 4201) | No server, imported as a module |

In this project:
- **Shell** and **Shop** are applications because they are user-facing and serve on ports
- **types** and **ui** are libraries because they provide shared code consumed by applications

### Question 6
**What happens if the Shop Remote is unavailable when the Shell tries to load it?**

If the Shop Remote is unavailable, the following occurs:

1. **Network Request Fails** — The browser cannot fetch `http://localhost:4201/remoteEntry.js`
2. **Dynamic Import Rejects** — The `import('shop/ProductList')` promise rejects with an error
3. **React Error Boundary Needed** — Without an error boundary, the entire Shell could crash

**Current Handling:**
The Shell uses React's `Suspense` component with a fallback UI (`Loading Shop Remote...`). However, Suspense alone does not catch errors from failed remote loads.

**Recommended Enhancement:**

```tsx
import { Suspense, lazy, Component, ReactNode } from 'react';

class ErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// Usage in App
<ErrorBoundary fallback={<p>Shop is currently unavailable. Please try again later.</p>}>
  <Suspense fallback={<p>Loading Shop Remote...</p>}>
    <ProductList onAddToCart={handleAddToCart} />
  </Suspense>
</ErrorBoundary>
```

This would gracefully degrade the user experience by showing a friendly error message instead of crashing.

### Question 7
**Why is runtime composition different from simply importing the Shop application's source code directly into the Shell?**

Runtime composition via Module Federation differs from static imports in several fundamental ways:

| Aspect | Runtime Composition (Module Federation) | Static Import |
|--------|----------------------------------------|---------------|
| **Build Time** | Shop is not bundled into Shell at build time | Shop code is bundled into Shell at build time |
| **Deployment** | Shop and Shell deploy independently | Must deploy together as a single unit |
| **Loading** | Shop is loaded from its own server at runtime | Shop code is already in the browser |
| **Updates** | Update Shop without touching Shell | Must rebuild and redeploy entire application |
| **Team Autonomy** | Separate teams own separate codebases | All teams work in the same codebase |
| **Failure Isolation** | Shop failure doesn't crash Shell | Any error in Shop code affects entire app |
| **Bundle Size** | Shell bundle excludes Shop code | Shell bundle includes all imported code |
| **Versioning** | Can load specific versions of Shop | Locked to the version at build time |

The key distinction is that **runtime composition treats the Shop as an external service** that the Shell consumes dynamically, while **static imports treat the Shop as part of the Shell's codebase**. Module Federation enables true micro frontend architecture where teams can develop, test, and deploy independently.

## Conclusion

This project demonstrates a complete Micro Frontend architecture using Nx, React, TypeScript, and Module Federation. The key takeaways are:

1. **Nx Monorepo** provides excellent tooling for organizing multiple applications and shared libraries with dependency graph visualization and affected build detection.

2. **Module Federation** enables true runtime composition, allowing the Shell to load the Shop Remote dynamically without static bundling.

3. **Shared Libraries** (`types` and `ui`) eliminate code duplication and ensure consistency across applications while maintaining clear architectural boundaries.

4. **Independent Runnability** — Both Shell and Shop can run as standalone applications, which is essential for development, testing, and debugging.

5. **Type Safety** — TypeScript with proper module declarations ensures that remote imports are type-safe despite being loaded at runtime.

The architecture successfully separates concerns: the Shell focuses on layout and orchestration, while the Shop focuses on product domain logic. They communicate through well-defined interfaces (exposed modules and shared types), enabling independent evolution of each application.
