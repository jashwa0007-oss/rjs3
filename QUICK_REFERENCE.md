# 🚀 BharatTrade - Quick Reference Guide

## ⚡ Quick Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:5173)

# Production
npm run build        # Build for production
npm run preview      # Preview production build locally

# Project Info
npm list             # Show all dependencies
npm audit            # Check for vulnerabilities
```

---

## 🎨 Color Quick Reference

```typescript
// Tailwind Classes Available:
text-accent-orange         // #ff6b35 - Primary CTA
text-accent-saffron        // #f77f00 - Brand color
text-accent-green          // #06d6a0 - Success/Bullish
text-accent-blue           // #118ab2 - Info/Neutral

bg-dark-900 to bg-dark-50  // Dark theme scale
text-dark-100 to text-dark-900

// Examples:
<div className="text-accent-saffron">Branded text</div>
<button className="bg-accent-orange">Action button</button>
```

---

## 📦 Component Imports

```typescript
// Pages
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'

// Components
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MarketOverview from './components/MarketOverview'
import ChartSection from './components/ChartSection'
import GainersLosers from './components/GainersLosers'

// Icons (from lucide-react)
import { TrendingUp, TrendingDown, Menu, Bell } from 'lucide-react'

// Framer Motion
import { motion, AnimatePresence } from 'framer-motion'
```

---

## 🎬 Common Animations

```typescript
// Fade In
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Slide Up
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Hover Scale
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>

// Staggered Children
<motion.div variants={containerVariants} initial="hidden" animate="visible">
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## 📐 Responsive Design Quick Tips

```typescript
// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Hide/Show based on screen
className="hidden md:block"      // Show on medium+ screens only
className="md:hidden"             // Show on mobile only

// Spacing responsive
className="p-4 md:p-8 lg:p-12"   // Increases padding on larger screens

// Font sizes responsive
className="text-lg md:text-2xl lg:text-3xl"

// Common breakpoints:
sm: 640px  | md: 768px  | lg: 1024px  | xl: 1280px  | 2xl: 1536px
```

---

## 🎯 Custom Classes

```typescript
// Glass effect
className="glass"         // Full glass + blur
className="glass-sm"      // Smaller variant

// Buttons
className="btn-primary"   // Orange gradient button
className="btn-secondary" // Dark button with border

// Cards
className="card-base"     // Glass card with hover effect

// Text effects
className="gradient-text" // Gradient colored text
className="glow-effect"   // Glow on hover

// Transitions
className="transition-smooth"  // 300ms ease-out
```

---

## 📊 Data Structures

```typescript
// Market Index
{
  name: "Nifty 50",
  symbol: "NIFTY50",
  value: 24512.50,
  change: 285.30,
  changePercent: 1.18,
  icon: "📈"
}

// Stock
{
  id: "1",
  symbol: "RELIANCE",
  name: "Reliance Industries",
  price: 3245.50,
  change: 125.50,
  changePercent: 4.03,
  volume: "1.2Cr",
  marketCap: "₹15.2L Cr",
  pe: 28.5
}

// Chart Point
{
  time: "12:00",
  value: 24250.50
}
```

---

## 🔧 Commonly Modified Files

| File | Purpose | Modification |
|------|---------|---|
| `tailwind.config.js` | Colors, fonts, animations | Customize design system |
| `src/data/marketData.ts` | Mock data | Replace with real API |
| `src/**/tsx` | Components | Add features, modify UI |
| `index.html` | Meta tags, title | Update branding |
| `package.json` | Dependencies | Add libraries |

---

## 🚀 Folder-by-Folder Guide

### `src/pages/`
- **Landing.tsx** - Welcome page with hero
- **Dashboard.tsx** - Main app layout with sections

### `src/components/`
- **Navbar.tsx** - Top navigation bar
- **Sidebar.tsx** - Left sidebar navigation
- **MarketOverview.tsx** - Index cards (Nifty, Sensex, etc.)
- **ChartSection.tsx** - Chart with time period selector
- **SimpleChart.tsx** - SVG chart visualization
- **GainersLosers.tsx** - Gainers and losers tables

### `src/data/`
- **marketData.ts** - All mock data and interfaces

---

## 💡 Tips & Tricks

### Enable Strict Type Checking
```bash
# Already enabled in tsconfig.json
"strict": true
```

### Add New Navigation Item
```typescript
// In Sidebar.tsx navItems array:
{ id: 'new-page', icon: NewIcon, label: 'New Page' }
```

### Change Primary Color
```javascript
// In tailwind.config.js:
colors: {
  accent: {
    orange: '#YOUR_COLOR'
  }
}
```

### Add New Chart Period
```typescript
// In ChartSection.tsx:
const periods = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL', 'YOUR_PERIOD']
```

### Disable Animations (if needed)
```typescript
// Add prefers-reduced-motion support:
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}
```

---

## 🐛 Quick Debugging

### Check Console Errors
```javascript
// Open browser DevTools (F12)
// Go to Console tab
// Look for red error messages
```

### Inspect Tailwind Classes
```javascript
// Install Tailwind CSS IntelliSense
// Go to Settings > Extensions > Tailwind
// Enable auto-completion
```

### Debug React Components
```javascript
// Install React DevTools browser extension
// Open DevTools > Components tab
// Inspect component props and state
```

### Check Build Output
```bash
npm run build
# Check dist/ folder size
# Should be ~90-100KB gzipped
```

---

## 📱 Mobile Testing

```bash
# Test responsive design
npm run dev
# Open DevTools (F12)
# Click device toolbar icon (Ctrl+Shift+M)
# Select different devices

# Or test on actual device:
# Run: npm run dev
# Access from phone: http://<YOUR_IP>:5173
```

---

## 🌐 Browser Support

✅ Chrome (latest)  
✅ Firefox (latest)  
✅ Safari (latest)  
✅ Edge (latest)  
✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📚 File Size Reference

| File | Size | Gzipped |
|------|------|---------|
| index.html | 0.51 KB | 0.33 KB |
| CSS Bundle | 20.28 KB | 4.23 KB |
| JS Bundle | 269.78 KB | 86.99 KB |

---

## 🎓 Learning Path

1. **Understand Structure** - Read `README.md`
2. **Explore Components** - Check `COMPONENT_REFERENCE.md`
3. **Modify UI** - Edit colors in `tailwind.config.js`
4. **Add Data** - Update `src/data/marketData.ts`
5. **Enhance Features** - Follow `ENHANCEMENT_GUIDE.md`
6. **Deploy** - Follow `DEPLOYMENT_GUIDE.md`

---

## ⚠️ Common Pitfalls

```typescript
// ❌ Wrong: Hardcoding colors
style={{ color: '#ff6b35' }}

// ✅ Correct: Using Tailwind classes
className="text-accent-orange"

// ❌ Wrong: Inline styles for responsive
style={{ width: isMobile ? '100%' : '50%' }}

// ✅ Correct: Responsive classes
className="w-full md:w-1/2"

// ❌ Wrong: Not using Framer Motion properly
<div animate={{ opacity: 1 }}>Content</div>

// ✅ Correct: Include initial state
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
  Content
</motion.div>
```

---

## 🔍 Important File Locations

```
vite.config.ts               - Vite build config
tailwind.config.js           - Color & animation config
tsconfig.json                - TypeScript config
src/main.tsx                 - App entry point
src/App.tsx                  - Main component
src/pages/                   - Page components
src/components/              - Reusable components
src/data/marketData.ts       - Data & interfaces
```

---

## 📞 Getting Help

1. **Error Messages** - Read console carefully
2. **Documentation** - Check README.md, COMPONENT_REFERENCE.md
3. **Code Comments** - Look for hints in component files
4. **React Docs** - https://react.dev
5. **Tailwind Docs** - https://tailwindcss.com
6. **Framer Docs** - https://www.framer.com/motion/

---

## ✅ Pre-Deployment Checklist

- [ ] `npm run build` completes without errors
- [ ] No TypeScript errors in console
- [ ] All pages render correctly
- [ ] Responsive design works on mobile
- [ ] No broken links or images
- [ ] Performance is acceptable
- [ ] SEO metadata updated
- [ ] Environment variables configured

---

## 🚀 One-Liner Commands

```bash
# Clean rebuild
rm -rf dist node_modules && npm install && npm run build

# Check for vulnerabilities
npm audit

# Format code (if prettier installed)
npx prettier --write "src/**/*.{ts,tsx,css}"

# Check TypeScript
npx tsc --noEmit

# Run dev with host network
npm run dev -- --host
```

---

**Last Updated**: February 18, 2026  
**Version**: 1.0.0  
**Status**: ✅ Production Ready

---

**Need more help?** See the full documentation files:
- 📖 README.md
- 🔧 COMPONENT_REFERENCE.md
- 🛠️ ENHANCEMENT_GUIDE.md
- 🚀 DEPLOYMENT_GUIDE.md
