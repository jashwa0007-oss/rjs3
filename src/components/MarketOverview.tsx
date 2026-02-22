import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Loader2 } from 'lucide-react'
import { MarketIndex, marketIndices as fallbackIndices } from '../data/marketData'
import { fetchIndices } from '../api/marketApi'
import { useState, useEffect } from 'react'

interface MarketOverviewProps {
  onSelectIndex?: (index: MarketIndex) => void
}

const MarketOverview: React.FC<MarketOverviewProps> = ({ onSelectIndex }) => {
  const [indices, setIndices] = useState<MarketIndex[]>(fallbackIndices)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadIndices = async () => {
      try {
        const data = await fetchIndices()
        if (data && data.length > 0) {
          setIndices(data)
        }
      } catch (error) {
        console.error('Error fetching indices:', error)
      } finally {
        setLoading(false)
      }
    }
    loadIndices()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    )
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {indices.map((index, idx) => {
        const isPositive = index.changePercent >= 0

        return (
          <motion.div
            key={idx}
            className="card-base group cursor-pointer"
            variants={cardVariants}
            whileHover={{
              y: -8,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            }}
            onClick={() => onSelectIndex?.(index)}
          >
            {/* Header with icon and name */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-dark-200 font-semibold mb-1">{index.name}</h3>
                <p className="text-sm text-dark-400">{index.symbol}</p>
              </div>
              <motion.div
                className="text-4xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {index.icon}
              </motion.div>
            </div>

            {/* Value */}
            <div className="mb-6">
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                {index.value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </p>

              {/* Change indicator */}
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: isPositive ? 0 : 180 }}
                  transition={{ duration: 0.3 }}
                >
                  {isPositive ? (
                    <TrendingUp size={20} className="text-green-400" />
                  ) : (
                    <TrendingDown size={20} className="text-red-400" />
                  )}
                </motion.div>

                <span
                  className={`font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}
                >
                  {isPositive ? '+' : ''}
                  {index.change.toFixed(2)}
                </span>
                <span
                  className={`font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}
                >
                  ({isPositive ? '+' : ''}{index.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-dark-700 rounded-full overflow-hidden">
              <motion.div
                className={`h-full ${isPositive ? 'bg-gradient-to-r from-green-400 to-green-300' : 'bg-gradient-to-r from-red-400 to-red-300'}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.abs(index.changePercent) * 10)}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>

            {/* Hover effect overlay */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 107, 53, 0.1) 0%, transparent 80%)',
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )
      })}
    </motion.div>
  )
}

export default MarketOverview
