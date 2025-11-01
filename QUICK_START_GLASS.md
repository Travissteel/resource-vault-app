# 🚀 Liquid Glass UI - Quick Start

## One-Minute Setup

### Step 1: Import the Components

```tsx
// At the top of app/experiences/[experienceId]/resource-vault-client.tsx

// ❌ Remove or comment out:
// import { ModernVaultHeader } from '@/components/modern-vault-header';
// import { ModernResourceCard } from '@/components/modern-resource-card';

// ✅ Add:
import { LiquidGlassVaultHeader } from '@/components/liquid-glass-vault-header';
import { LiquidGlassResourceCard } from '@/components/liquid-glass-resource-card';
```

### Step 2: Replace Component Names

```tsx
// ❌ Old:
<ModernVaultHeader {...props} />

// ✅ New:
<LiquidGlassVaultHeader {...props} />

// ❌ Old:
<ModernResourceCard
  resource={resource}
  experienceId={experienceId}
  {...props}
/>

// ✅ New:
<LiquidGlassResourceCard
  resource={resource}
  experienceId={experienceId}
  {...props}
/>
```

### Step 3: Done! 🎉

```bash
pnpm dev
```

That's it! Your app now uses the Liquid Glass UI design system.

---

## 🎨 5-Minute Customization

### Change the Color Theme

Edit `app/globals.css` around line 107:

```css
:root {
  /* Try one of these themes: */

  /* Aurora Blue (default) */
  --glass-bg: #F7FAFF;
  --glass-accent: #0A84FF;

  /* OR Frosted Silver */
  --glass-bg: #F7F8FA;
  --glass-accent: #007AFF;

  /* OR Deep Graphite */
  --glass-bg: #F5F6F7;
  --glass-accent: #5856D6;

  /* OR Blush Glass */
  --glass-bg: #FFF7F8;
  --glass-accent: #FF375F;
}
```

### Adjust Blur Intensity

```css
:root {
  --blur-card: 24px;  /* More blur (default: 16px) */
  --blur-card: 12px;  /* Less blur */
}
```

### Change Card Roundness

```css
:root {
  --radius-glass-card: 24px;  /* More rounded (default: 20px) */
  --radius-glass-card: 12px;  /* Less rounded */
}
```

---

## 🧱 Common Use Cases

### Use Glass Components Anywhere

```tsx
import { GlassCard, GlassButton, GlassInput, GlassBadge } from '@/components/liquid-glass';

// Dashboard Card
<GlassCard hover className="p-6">
  <h3 className="text-xl font-bold mb-2">Total Revenue</h3>
  <p className="text-3xl">$12,345</p>
  <GlassBadge variant="success">+12%</GlassBadge>
</GlassCard>

// Search Input
<GlassInput
  label="Search"
  placeholder="Type to search..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>

// Action Button
<GlassButton variant="primary" onClick={handleSave}>
  Save Changes
</GlassButton>
```

### Create a Glass Modal

```tsx
import { GlassModal, GlassButton, GlassInput } from '@/components/liquid-glass';
import { useState } from 'react';

export function MyModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassButton variant="primary" onClick={() => setOpen(true)}>
        Open Modal
      </GlassButton>

      <GlassModal isOpen={open} onClose={() => setOpen(false)} title="Settings">
        <div className="space-y-4">
          <GlassInput label="Email" type="email" placeholder="you@example.com" />
          <GlassButton variant="primary" className="w-full">Save</GlassButton>
        </div>
      </GlassModal>
    </>
  );
}
```

---

## 🎯 Before & After

### Before (Old)
```tsx
import { ModernVaultHeader } from '@/components/modern-vault-header';
import { ModernResourceCard } from '@/components/modern-resource-card';

<ModernVaultHeader
  experienceName="My Vault"
  experienceDescription="Resources for members"
  resourceCount={50}
  featuredCount={10}
  {...props}
/>

<ModernResourceCard resource={resource} experienceId={id} />
```

### After (Liquid Glass)
```tsx
import { LiquidGlassVaultHeader } from '@/components/liquid-glass-vault-header';
import { LiquidGlassResourceCard } from '@/components/liquid-glass-resource-card';

<LiquidGlassVaultHeader
  experienceName="My Vault"
  experienceDescription="Resources for members"
  resourceCount={50}
  featuredCount={10}
  {...props}
/>

<LiquidGlassResourceCard resource={resource} experienceId={id} />
```

**Same API, better design!** ✨

---

## 📚 Full Documentation

- **Implementation Guide**: `LIQUID_GLASS_IMPLEMENTATION.md`
- **Design Spec**: `/home/travissteel/design-systems/liquid-glass-ui.md`
- **Live Demo**: Open `/home/travissteel/design-systems/liquid-glass-starter.html` in browser

---

**That's it! Enjoy your beautiful new UI! 🎨✨**
