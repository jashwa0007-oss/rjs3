# BharatTrade - Modern Indian Stock Market Web Application UI

A production-ready, premium fintech UI for an Indian stock market trading platform built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

### Landing Page
- **Cinematic Hero Section**: Full-screen animated intro with professional design
- **Gradient Animations**: Smooth fade-in effects and text animations
- **Floating Currency Symbols**: Animated ₹ symbols floating across the screen
- **Interactive Button**: "Enter Market" button with glow effect and hover animations
- **Responsive Design**: Optimized for desktop and mobile devices

### Dashboard
- **Top Navigation Bar**: 
  - Live market indices (Nifty 50, Sensex, BankNifty)
  - Notification bell with pulse animation
  - Profile and settings icons
  
- **Left Sidebar Navigation**:
  - Dashboard
  - Watchlist
  - Portfolio
  - Orders  
  - News
  - Logout button

- **Market Overview Cards**:
  - Real-time index values
  - Change indicators (positive/negative)
  - Animated progress bars
  - Hover effects with elevation

- **Interactive Chart Section**:
  - SVG-based line chart with gradient
  - Time period selector (1D, 1W, 1M, 3M, 6M, 1Y, ALL)
  - Chart indicators (Open, Close, High, Low)
  - Smooth animations

- **Top Gainers & Losers**:
  - Dual-column layout
  - Stock details with volume and market cap
  - Color-coded performance indicators
  - Responsive tables

## 🎨 Design System

### Color Palette
- **Primary Colors**: Saffron (#f77f00), Orange (#ff6b35)
- **Accent Colors**: Green (#06d6a0), Blue (#118ab2)
- **Dark Theme**: Dark grays (900-100 scale)

### Effects
- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Smooth Transitions**: All interactions have 300ms default transitions
- **Micro-animations**: Hover effects, loading states, and state transitions
- **Glow Effects**: Glowing buttons and active states

## 📦 Tech Stack

- **React 18.2**: UI library
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool
- **Tailwind CSS 3.3**: Utility-first CSS framework
- **Framer Motion 10.16**: Advanced animations
- **Lucide React 0.263**: Icon library
- **PostCSS & Autoprefixer**: CSS processing

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation Steps

1. **Clone or Download the Project**
   ```bash
   cd rjs3
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```

5. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
rjs3/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.tsx      # Top navigation bar
│   │   ├── Sidebar.tsx     # Left sidebar navigation
│   │   ├── MarketOverview.tsx  # Market index cards
│   │   ├── ChartSection.tsx    # Chart container
│   │   ├── SimpleChart.tsx     # SVG chart implementation
│   │   └── GainersLosers.tsx   # Gainers and losers tables
│   ├── pages/              # Page components
│   │   ├── Landing.tsx     # Landing/welcome page
│   │   └── Dashboard.tsx   # Main dashboard
│   ├── data/               # Mock data
│   │   └── marketData.ts   # Market indices and stocks
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies and scripts
```

## 🎯 Key Components

### Landing.tsx
- Hero section with cinematic animations
- Gradient overlays and floating elements
- Call-to-action button with glow effect
- Scroll indicator animation

### Dashboard.tsx
- Layout container with sidebar and navbar
- Content grid with staggered animations
- Market overview, charts, and gainers/losers

### MarketOverview.tsx
- Three index cards (Nifty 50, Sensex, BankNifty)
- Real-time values with change indicators
- Animated progress bars
- Hover elevation effects

### ChartSection.tsx
- Period selector buttons
- SVG-based line chart
- Chart indicators row
- Responsive design

### GainersLosers.tsx
- Dual-column layout for gainers and losers
- Individual stock cards with animations
- Performance metrics display
- View all button

## 💡 Customization

### Colors
Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  accent: {
    orange: '#ff6b35',
    saffron: '#f77f00',
    // ... add more colors
  },
}
```

### Animations
Modify animation timing in component files or `index.css`:
```javascript
animate={{ opacity: [0.5, 1, 0.5] }}
transition={{ duration: 3, repeat: Infinity }}
```

### Fonts
Currently using Google Fonts (Poppins, Inter). Update in `index.css` and `tailwind.config.js`.

## 🔄 Data Integration

Currently using mock data from `src/data/marketData.ts`. To integrate real data:

1. Replace `marketData.ts` with actual API calls
2. Update component props to handle real data structure
3. Use React hooks (useState, useEffect) for data fetching
4. Consider using React Query for state management

## 📱 Responsive Design

The UI is fully responsive:
- **Mobile**: Single column layout, collapsible sidebar
- **Tablet**: Optimized spacing and touch targets
- **Desktop**: Full multi-column layout with all features

## ⚡ Performance

- Code splitting with Vite
- Lazy loading components
- Optimized animations (CSS transforms)
- SVG charts for sharp rendering
- Tailwind CSS purging unused styles

## 🔐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is provided as-is for educational and commercial use.

## 🚀 Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Docker
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 📞 Support

For issues or feature requests, please check the project documentation or contact the development team.

---

**BharatTrade** - Powering Smart Indian Investors 📈
