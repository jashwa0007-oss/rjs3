import { motion } from 'framer-motion'
import { Menu, Bell, Settings } from 'lucide-react'
import { marketIndices as fallbackIndices, MarketIndex } from '../data/marketData'
import { fetchIndices } from '../api/marketApi'
import { useState, useEffect } from 'react'

interface NavbarProps {
  onMenuToggle: () => void
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [indices, setIndices] = useState<MarketIndex[]>(fallbackIndices)

  useEffect(() => {
    const loadIndices = async () => {
      try {
        const data = await fetchIndices()
        if (data && data.length > 0) {
          setIndices(data)
        }
      } catch (error) {
        console.error('Error fetching indices in Navbar:', error)
      }
    }
    loadIndices()
  }, [])

  return (
    <motion.nav
      className="glass sticky top-0 z-40 px-4 md:px-8 py-4 border-b border-white/10"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Left: Menu & Logo */}
        <div className="flex items-center gap-4">
          <motion.button
            onClick={onMenuToggle}
            className="p-2 hover:bg-white/10 rounded-lg transition-smooth md:hidden"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Menu size={24} className="text-accent-orange" />
          </motion.button>

          <div className="flex items-center gap-2">
            <motion.div
              className="text-2xl font-bold gradient-text"
              animate={{
                textShadow: [
                  '0 0 10px rgba(255, 107, 53, 0)',
                  '0 0 20px rgba(255, 107, 53, 0.3)',
                  '0 0 10px rgba(255, 107, 53, 0)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ₹
            </motion.div>
            <h1 className="text-xl md:text-2xl font-bold text-dark-50 hidden sm:block">
              BharatTrade
            </h1>
          </div>
        </div>

        {/* Center: Market Indices */}
        <div className="hidden md:flex items-center gap-2 flex-1 mx-8 overflow-x-auto">
          {indices.map((index, idx) => (
            <motion.div
              key={idx}
              className="glass-sm px-3 py-2 whitespace-nowrap flex items-center gap-2 hover:bg-white/15 transition-smooth"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-sm font-semibold text-dark-300">{index.symbol}</span>
              <span className="text-sm text-dark-300">
                {index.value.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                })}
              </span>
              <span
                className={`text-sm font-semibold ${index.changePercent >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}
              >
                {index.changePercent >= 0 ? '+' : ''}
                {index.changePercent.toFixed(2)}%
              </span>
            </motion.div>
          ))}
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-3 md:gap-4">
          <motion.button
            className="p-2 hover:bg-white/10 rounded-lg transition-smooth relative group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Bell size={20} className="text-dark-300 group-hover:text-accent-orange" />
            <motion.span
              className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>

          <motion.button
            className="p-2 hover:bg-white/10 rounded-lg transition-smooth group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Settings size={20} className="text-dark-300 group-hover:text-accent-orange" />
          </motion.button>

          <motion.div
            className="w-10 h-10 rounded-full glass flex items-center justify-center cursor-pointer group"
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-lg group-hover:text-accent-orange transition-smooth">👤</span>
          </motion.div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
