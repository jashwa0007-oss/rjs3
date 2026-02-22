import { motion } from 'framer-motion'
import { MoreVertical, Download } from 'lucide-react'
import { generateChartData } from '../data/marketData'
import SimpleChart from './SimpleChart'

const ChartSection = () => {
  const chartData = generateChartData()

  return (
    <motion.div
      className="card-base"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-bold text-dark-100 mb-1">Nifty 50 Index</h2>
          <p className="text-dark-400">1D • 1,234M Volume • High: 24,856.50 Low: 24,200.25</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            className="p-2 hover:bg-white/10 rounded-lg transition-smooth"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={20} className="text-dark-400" />
          </motion.button>
          <motion.button
            className="p-2 hover:bg-white/10 rounded-lg transition-smooth"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <MoreVertical size={20} className="text-dark-400" />
          </motion.button>
        </div>
      </div>

      {/* Time period selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL'].map((period) => (
          <motion.button
            key={period}
            className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-smooth ${
              period === '1D'
                ? 'bg-gradient-to-r from-accent-saffron to-accent-orange text-dark-900'
                : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {period}
          </motion.button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-80 w-full">
        <SimpleChart data={chartData} />
      </div>

      {/* Chart indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10">
        {[
          { label: 'Open', value: '24,300.45' },
          { label: 'Close', value: '24,512.50' },
          { label: 'High', value: '24,856.50' },
          { label: 'Low', value: '24,200.25' },
        ].map((info, idx) => (
          <motion.div
            key={idx}
            className="glass-sm p-4 rounded-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <p className="text-dark-400 text-xs font-semibold mb-1">{info.label}</p>
            <p className="text-lg font-bold text-dark-100">{info.value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default ChartSection
