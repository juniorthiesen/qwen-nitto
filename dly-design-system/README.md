# DLY Design System

Modern and comprehensive design system for **DLY - Lingeries e Moda Praia**, built with Next.js, Tailwind CSS, and shadcn/ui patterns.

## 🎨 Design Summary

- **Primary Color:** DLY Rose (#E85D75) - A vibrant, feminine rose color
- **Font:** Poppins (primary) + Playfair Display (accent)
- **Style:** Modern minimal with feminine touches
- **Border Radius:** Rounded 12px (lg) as default
- **Overall Feel:** Elegant, clean, empowering, and accessible

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd dly-design-system
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.
Open [http://localhost:3000/styleguide](http://localhost:3000/styleguide) to view the complete styleguide.

## 📁 Project Structure

```
dly-design-system/
├── app/
│   ├── globals.css          # Design tokens & global styles
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Landing page
│   └── styleguide/
│       ├── layout.tsx       # Styleguide sidebar layout
│       ├── navigation.ts    # Navigation configuration
│       ├── page.tsx         # Design tokens overview
│       └── components/
│           ├── button/
│           ├── card/
│           ├── badge/
│           ├── alert/
│           └── input/
├── components/
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       ├── alert.tsx
│       └── input.tsx
├── lib/
│   ├── utils.ts
│   └── components.ts
├── tailwind.config.js
└── package.json
```

## 🎨 Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | #E85D75 | Main brand color, CTAs |
| `--primary-dark` | #C4455E | Hover states |
| `--primary-light` | #F8B4C4 | Backgrounds, accents |
| `--background` | #F9F7F6 | Page background |
| `--foreground` | #2D3436 | Primary text |
| `--success` | #00B894 | Success states |
| `--warning` | #FDCB6E | Warning states |
| `--destructive` | #D63031 | Error states |
| `--info` | #0984E3 | Info states |

### Typography

- **Primary Font:** Poppins (Google Fonts)
- **Accent Font:** Playfair Display (Google Fonts)
- **Scale:** Display (48px) → H1 (40px) → H2 (32px) → H3 (24px) → H4 (20px) → Body (16px) → Small (14px) → Caption (12px)

### Spacing

Based on 8px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px

### Border Radius

- Default: 12px (lg)
- Range: none (0px) → sm (4px) → md (8px) → lg (12px) → xl (16px) → 2xl (24px) → full (9999px)

## 🧩 Components

### Available Components

1. **Button** - Interactive buttons with variants (default, secondary, outline, ghost, link, destructive) and sizes (sm, md, lg)
2. **Card** - Versatile container with header, content, and footer sections
3. **Badge** - Status indicators and labels (default, secondary, outline, new, sale, exclusive)
4. **Alert** - Feedback messages (default, success, warning, destructive, info)
5. **Input** - Form inputs with labels and validation states

### Usage Example

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ProductCard() {
  return (
    <Card>
      <CardHeader>
        <Badge variant="new">New Arrival</Badge>
        <CardTitle>Lace Bodysuit</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-primary">R$ 149,90</p>
        <Button className="w-full mt-4">Add to Cart</Button>
      </CardContent>
    </Card>
  )
}
```

## 🛠️ Customization

### Modifying Colors

Edit `/app/globals.css` to update CSS variables:

```css
:root {
  --primary: 350 80% 64%; /* HSL format */
  --radius: 0.75rem;
}
```

### Adding New Components

1. Create component in `/components/ui/`
2. Add to navigation in `/app/styleguide/navigation.ts`
3. Create documentation page in `/app/styleguide/components/[name]/page.tsx`

## 📱 Responsive Design

All components are mobile-first and responsive:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- WCAG 2.1 AA compliant color contrast
- Focus states on all interactive elements
- Semantic HTML structure
- ARIA labels where needed

## 📄 License

© 2026 DLY - Todos os direitos reservados

---

Built with ❤️ for DLY - Lingeries e Moda Praia
