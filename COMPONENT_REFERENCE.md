# BharatTrade - Component Reference & Styling Guide

## 🎨 Design System Overview

### Color System

#### Semantic Colors
```
Dark Theme (Primary):
- dark-900: #0f0f0f (Background)
- dark-800: #404040 (Surface)
- dark-700: #4f4f4f (Secondary surface)
- dark-600: #5d5d5d (Borders)
- dark-500: #6d6d6d (Text muted)
- dark-400: #989898 (Text secondary)
- dark-300: #bdbdbd (Text secondary light)
- dark-200: #dcdcdc (Text light)
- dark-100: #efefef (Primary text)
- dark-50:  #f7f7f7 (Brightest text)

Accent Colors (Indian Heritage Inspired):
- accent-saffron: #f77f00 (Primary brand)
- accent-orange:  #ff6b35 (Secondary accent)
- accent-green:   #06d6a0 (Success/Bullish)
- accent-blue:    #118ab2 (Info/Neutral)
```

### Typography

```typescript
// Font Families
- Poppins: Headers, bold text, emphasis
- Inter: Body text, content, UI elements

// Font Sizes & Weights
- Heading 1: 2.25rem (36px) - 700 (Bold)
- Heading 2: 1.875rem (30px) - 600 (SemiBold)
- Heading 3: 1.5rem (24px) - 600 (SemiBold)
- Body Large: 1.125rem (18px) - 500 (Medium)
- Body: 1rem (16px) - 400 (Regular)
- Body Small: 0.875rem (14px) - 400 (Regular)
- Caption: 0.75rem (12px) - 400 (Regular)
```

### Spacing Scale

```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
```

---

## 📦 Component Library

### 1. **Navbar Component**

```typescript
interface NavbarProps {
  onMenuToggle: () => void
}
```

**Features:**
- Live market indices display
- Notification bell with pulse animation
- Profile and settings icons
- Sticky positioning
- Responsive mobile menu

**Usage:**
```tsx
<Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
```

**Customization:**
```tsx
// Add custom menu items
const customMenuItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' }
]
```

---

### 2. **Sidebar Component**

```typescript
interface SidebarProps {
  isOpen: boolean
  activeNav: string
  onNavChange: (nav: string) => void
  onLogout: () => void
}
```

**Features:**
- Navigation menu with icons
- Active state indicator
- Logout button
- Footer info section
- Mobile overlay
- Smooth animations

**Usage:**
```tsx
<Sidebar
  isOpen={sidebarOpen}
  activeNav={activeNav}
  onNavChange={setActiveNav}
  onLogout={handleLogout}
/>
```

**Adding Navigation Items:**
```typescript
const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'new-feature', icon: Plus, label: 'New Feature' },
  // ...
]
```

---

### 3. **MarketOverview Component**

**Features:**
- Three index cards (Nifty, Sensex, BankNifty)
- Real-time values and change indicators
- Animated progress bars
- Hover elevation effects
- Change color coding (green/red)

**Usage:**
```tsx
<MarketOverview />
```

**Data Structure:**
```typescript
interface MarketIndex {
  name: string          // "Nifty 50"
  symbol: string        // "NIFTY50"
  value: number         // 24512.50
  change: number        // 285.30
  changePercent: number // 1.18
  icon: string         // "📈"
}
```

---

### 4. **ChartSection Component**

**Features:**
- Time period selector
- SVG-based line chart
- Chart indicators row (Open, Close, High, Low)
- Responsive sizing
- Download and menu options

**Usage:**
```tsx
<ChartSection />
```

**Modify Time Periods:**
```typescript
const timePeriods = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL']
// Add new periods as needed
```

---

### 5. **GainersLosers Component**

**Features:**
- Dual-column layout (Gainers & Losers)
- Individual stock cards
- Performance metrics display
- Animated progress bars
- View all button

**Usage:**
```tsx
<GainersLosers />
```

**Stock Data Structure:**
```typescript
interface Stock {
  id: string           // "1"
  symbol: string       // "RELIANCE"
  name: string         // "Reliance Industries"
  price: number        // 3245.50
  change: number       // 125.50
  changePercent: number // 4.03
  volume: string       // "1.2Cr"
  marketCap: string    // "₹15.2L Cr"
  pe: number          // 28.5
}
```

---

## 🎨 CSS Classes & Utilities

### Predefined Classes

**Glass Effect:**
```typescript
className="glass"           // Full glass effect
className="glass-sm"        // Smaller glass effect
```

**Gradient Text:**
```typescript
className="gradient-text"   // Saffron to Green gradient
```

**Glow Effect:**
```typescript
className="glow-effect"     // Hover-activated glow
```

**Button Styles:**
```typescript
className="btn-primary"     // Primary button (orange gradient)
className="btn-secondary"   // Secondary button (dark)
```

**Card Base:**
```typescript
className="card-base"       // Glass card with hover effect
```

**Transitions:**
```typescript
className="transition-smooth" // 300ms ease-out transition
```

### Responsive Prefixes

```
sm:  (640px+)  - Small devices
md:  (768px+)  - Medium devices
lg:  (1024px+) - Large devices
xl:  (1280px+) - Extra large
2xl: (1536px+) - 2K displays
```

**Example:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Single column on mobile, 2 on tablet, 3 on desktop */}
</div>
```

---

## 🎬 Animation Utilities

### Framer Motion Variants

**Container Stagger:**
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}
```

**Item Animation:**
```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}
```

**Button Hover:**
```typescript
motion.button={
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
}
```

### Tailwind Animations

```
animate-fade-in       // Fade in from transparent
animate-slide-up      // Slide up from bottom
animate-glow-pulse    // Pulsing glow effect
```

---

## 🌐 Responsive Design Patterns

### Mobile-First Layout

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card />
  <Card />
  <Card />
</div>
```

### Hidden Elements

```tsx
{/* Hidden on mobile, show on md and up */}
<div className="hidden md:block">
  Content only for medium+ screens
</div>

{/* Show only on mobile */}
<div className="md:hidden">
  Mobile menu
</div>
```

### Flexible Sidebar Navigation

```tsx
<div className="flex h-screen">
  {/* Sidebar - hidden on mobile */}
  <aside className="hidden md:block w-64">
    <Sidebar />
  </aside>

  {/* Main content - full width on mobile */}
  <main className="flex-1">
    <Content />
  </main>
</div>
```

---

## 🔧 Creating New Components

### Template

```typescript
import { motion } from 'framer-motion'
import { lucideIcon } from 'lucide-react'

interface ComponentProps {
  prop1: string
  prop2?: number
}

const MyComponent: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      className="card-base"
      variants={variants}
      initial="hidden"
      animate="visible"
    >
      {/* Component content */}
    </motion.div>
  )
}

export default MyComponent
```

### TypeScript Best Practices

```typescript
// Define interfaces for props
interface ComponentProps {
  label: string
  value: number
  onChange: (value: number) => void
}

// Use React.FC for functional components
const Component: React.FC<ComponentProps> = ({ label, value, onChange }) => {
  return <div>{label}: {value}</div>
}
```

---

## 🎯 Styling Best Practices

### Do's ✅
- Use Tailwind classes for styling
- Create reusable components
- Follow naming conventions
- Use semantic HTML
- Implement proper accessibility
- Test responsive behavior

### Don'ts ❌
- Avoid inline styles (use classes)
- Don't use !important
- Avoid magic numbers (use spacing scale)
- Don't hardcode colors (use config)
- Avoid excessive nesting

### Performance Tips

1. **Code Splitting:**
```typescript
const Watchlist = lazy(() => import('./pages/Watchlist'))
```

2. **Memoization:**
```typescript
const MemoizedComponent = memo(MyComponent)
```

3. **Optimization:**
```typescript
const optimizedValue = useMemo(() => expensiveCalculation(), [deps])
```

---

## 📚 Icon Library (Lucide React)

### Common Icons Used

```typescript
// Navigation
LayoutDashboard, Heart, Briefcase, TrendingUp, Newspaper

// Market
TrendingUp, TrendingDown, BarChart

// Actions
Menu, Bell, Settings, Download, MoreVertical

// Auth
LogOut, User

// Status
ChevronRight, AlertCircle, CheckCircle
```

### Usage

```typescript
import { TrendingUp } from 'lucide-react'

<TrendingUp size={24} className="text-green-400" />
```

---

## 🔍 Debugging & Development Tools

### Browser DevTools
- **React DevTools**: Component tree, props, state
- **Tailwind DevTools**: Class inspection
- **Network Tab**: API requests (when integrated)

### Console Helpers
```typescript
// Debug component renders
console.log('Component mounted')

// Debug data
console.table(stocks)

// Performance
console.time('operation')
// ... code ...
console.timeEnd('operation')
```

---

## 📖 Additional Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React Documentation](https://react.dev)
- [Lucide Icons](https://lucide.dev)

---

**Component Reference Version**: 1.0.0  
**Last Updated**: February 2026
