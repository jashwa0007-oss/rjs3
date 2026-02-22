import { motion } from 'framer-motion'
import { ChartPoint } from '../data/marketData'

interface SimpleChartProps {
  data: ChartPoint[]
}

const SimpleChart: React.FC<SimpleChartProps> = ({ data }) => {
  if (!data || data.length === 0) return <div>No data available</div>

  const width = 100
  const height = 100
  const padding = 10

  const values = data.map((d) => d.value)
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const range = maxValue - minValue || 1

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding)
    const y =
      height -
      padding -
      ((d.value - minValue) / range) * (height - 2 * padding)
    return { x, y }
  })

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  // Create gradient area
  const areaPathD =
    pathD + ` L ${points[points.length - 1].x} ${height} L ${padding} ${height} Z`

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        {/* Grid lines */}
        {[...Array(5)].map((_, i) => (
          <line
            key={`grid-${i}`}
            x1="0"
            y1={`${(height / 4) * i}`}
            x2={width}
            y2={`${(height / 4) * i}`}
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="0.2"
          />
        ))}

        {/* Gradient area */}
        <motion.path
          d={areaPathD}
          fill="url(#gradient)"
          opacity="0.3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
        />

        {/* Line */}
        <motion.path
          d={pathD}
          stroke="url(#lineGradient)"
          strokeWidth="0.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />

        {/* Current value dot */}
        <motion.circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r="0.5"
          fill="rgba(255, 107, 53, 1)"
          animate={{
            r: [0.5, 0.8, 0.5],
            boxShadow: [
              '0 0 5px rgba(255, 107, 53, 0.5)',
              '0 0 10px rgba(255, 107, 53, 1)',
              '0 0 5px rgba(255, 107, 53, 0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 107, 53, 0.4)" />
            <stop offset="100%" stopColor="rgba(255, 107, 53, 0)" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 107, 53, 0.3)" />
            <stop offset="50%" stopColor="rgba(255, 107, 53, 1)" />
            <stop offset="100%" stopColor="rgba(6, 214, 160, 1)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default SimpleChart
