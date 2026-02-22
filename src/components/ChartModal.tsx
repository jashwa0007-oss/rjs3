import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import SimpleChart from './SimpleChart'
import { MarketIndex } from '../data/marketData'

interface ChartModalProps {
  index: MarketIndex | null
  onClose: () => void
}

const ChartModal: React.FC<ChartModalProps> = ({ index, onClose }) => {
  if (!index) return null

  const isPositive = index.changePercent >= 0

  // Generate mock chart data
  const chartData = Array.from({ length: 24 }, (_, i) => ({
    time: `${String(i).padStart(2, '0')}:00`,
    value: index.value + (Math.sin(i / 6) * 500 + Math.random() * 300 - 150),
  }))

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-dark-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="card-base w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{index.icon}</span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-dark-50">
                    {index.name}
                  </h2>
                  <p className="text-sm text-dark-400">{index.symbol}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-4xl font-bold gradient-text">
                  {index.value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </p>
                <span
                  className={`text-lg font-semibold ${
                    isPositive ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {index.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
            <motion.button
              onClick={onClose}
              className="p-3 hover:bg-white/10 rounded-lg transition-smooth"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X size={24} className="text-accent-orange" />
            </motion.button>
          </div>

          {/* Chart Area */}
          <div className="flex-1 p-6 overflow-auto">
            <div className="space-y-6">
              {/* Time Period Selector */}
              <div className="flex gap-2 flex-wrap">
                {['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL'].map((period) => (
                  <motion.button
                    key={period}
                    className={`px-4 py-2 rounded-lg font-semibold transition-smooth ${
                      period === '1D'
                        ? 'bg-gradient-to-r from-accent-saffron to-accent-orange text-dark-900'
                        : 'glass-sm text-dark-300 hover:bg-white/10'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {period}
                  </motion.button>
                ))}
              </div>

              {/* Chart */}
              <motion.div
                className="w-full h-80 rounded-xl glass-sm p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <SimpleChart data={chartData} />
              </motion.div>

              {/* Chart Indicators */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {[
                  { label: 'Open', value: (index.value - 150).toFixed(2) },
                  { label: 'High', value: (index.value + 300).toFixed(2) },
                  { label: 'Low', value: (index.value - 200).toFixed(2) },
                  { label: 'Close', value: index.value.toFixed(2) },
                ].map((indicator) => (
                  <motion.div
                    key={indicator.label}
                    className="glass-sm p-4 rounded-lg"
                    whileHover={{ y: -5 }}
                  >
                    <p className="text-dark-400 text-sm font-medium mb-1">
                      {indicator.label}
                    </p>
                    <p className="text-xl font-bold text-accent-orange">
                      {indicator.value}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Chart Details */}
              <motion.div
                className="glass-sm p-4 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-lg font-semibold text-dark-100 mb-3">
                  Market Details
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-dark-400 mb-1">Volume</p>
                    <p className="font-semibold text-dark-100">1.2Cr</p>
                  </div>
                  <div>
                    <p className="text-dark-400 mb-1">52 Weeks High</p>
                    <p className="font-semibold text-dark-100">
                      {(index.value * 1.15).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-dark-400 mb-1">52 Weeks Low</p>
                    <p className="font-semibold text-dark-100">
                      {(index.value * 0.85).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-dark-400 mb-1">Market Cap</p>
                    <p className="font-semibold text-dark-100">₹200L Cr</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ChartModal
