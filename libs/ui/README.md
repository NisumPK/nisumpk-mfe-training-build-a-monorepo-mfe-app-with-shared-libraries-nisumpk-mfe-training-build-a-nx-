# UI Library

Shared React UI components for the Nx MFE workspace.

Styled with **Tailwind CSS** utility classes.

## Components

### Button

```tsx
import { Button } from '@nx-mfe-workspace/ui';

<Button label="Add to Cart" onClick={handleClick} />
```

### Card

```tsx
import { Card } from '@nx-mfe-workspace/ui';

<Card>
  <h2>Wireless Headphones</h2>
</Card>
```

### Price

Formats a numeric value as **USD** using the `en-US` locale via `Intl.NumberFormat`.

```tsx
import { Price } from '@nx-mfe-workspace/ui';

<Price value={99.99} /> // renders: $99.99
```
