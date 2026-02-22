import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Loader2 } from 'lucide-react'
import { topGainers as fallbackGainers, topLosers as fallbackLosers, Stock } from '../data/marketData'
import { fetchStocks } from '../api/marketApi'
import { useState, useEffect } from 'react'

const GainersLosers = () => {
  const [gainers, setGainers] = useState<Stock[]>(fallbackGainers)
  const [losers, setLosers] = useState<Stock[]>(fallbackLosers)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStocks = async () => {
      try {
        const gainersData = await fetchStocks('gainer')
        const losersData = await fetchStocks('loser')

        if (gainersData && gainersData.length > 0) setGainers(gainersData)
        if (losersData && losersData.length > 0) setLosers(losersData)
      } catch (error) {
        console.error('Error fetching stocks:', error)
      } finally {
        setLoading(false)
      }
    }
    loadStocks()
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

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05 },
    }),
  }

  const StockTable = ({ data, title, isGainer }: any) => (
    <motion.div
      className="card-base"
      variants={cardVariants}
      whileHover={{ y: -4 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
        <motion.div animate={{ rotate: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          {isGainer ? (
            <TrendingUp size={28} className="text-green-400" />
          ) : (
            <TrendingDown size={28} className="text-red-400" />
          )}
        </motion.div>
        <div>
          <h3 className="text-xl font-bold text-dark-100">{title}</h3>
          <p className="text-sm text-dark-400">
            {data.length} stocks {isGainer ? 'gaining' : 'losing'}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="space-y-3">
        {data.map((stock: any, idx: number) => (
          <motion.div
            key={stock.id || stock.symbol}
            custom={idx}
            variants={rowVariants}
            initial="hidden"
            animate="visible"
            className="glass-sm p-4 rounded-xl hover:bg-white/15 transition-smooth cursor-pointer"
            whileHover={{ x: 4 }}
          >
            <div className="flex items-center justify-between">
              {/* Symbol & Name */}
              <div className="flex-1">
                <p className="font-bold text-dark-100">{stock.symbol}</p>
                <p className="text-xs text-dark-400">{stock.name}</p>
              </div>

              {/* Price */}
              <div className="text-right mx-4">
                <p className="font-bold text-dark-100">
                  ₹{stock.price.toFixed(2)}
                </p>
                <p className="text-xs text-dark-400">
                  Vol: {stock.volume}
                </p>
              </div>

              {/* Change */}
              <div className="text-right w-24">
                <p
                  className={`font-bold ${stock.changePercent >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}
                >
                  {stock.changePercent >= 0 ? '+' : ''}
                  {stock.changePercent.toFixed(2)}%
                </p>
                <p
                  className={`text-xs ${stock.changePercent >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}
                >
                  {stock.changePercent >= 0 ? '+' : ''}
                  ₹{stock.change.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <motion.div
              className="mt-3 w-full h-1 bg-dark-700 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <motion.div
                className={`h-full ${stock.changePercent >= 0
                    ? 'bg-gradient-to-r from-green-400 to-green-300'
                    : 'bg-gradient-to-r from-red-400 to-red-300'
                  }`}
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(100, Math.abs(stock.changePercent) * 10)}%`,
                }}
                transition={{ duration: 0.8, delay: 0.1 }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* View all button */}
      <motion.button
        className="w-full mt-6 px-4 py-3 rounded-xl glass-sm font-semibold text-accent-orange hover:bg-white/10 transition-smooth"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        View All {title} →
      </motion.button>
    </motion.div>
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    )
  }

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <StockTable data={gainers} title="Top Gainers" isGainer={true} />
      <StockTable data={losers} title="Top Losers" isGainer={false} />
    </motion.div>
  )
}

export default GainersLosers
