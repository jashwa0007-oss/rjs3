import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import MarketOverview from '../components/MarketOverview'
import ChartSection from '../components/ChartSection'
import GainersLosers from '../components/GainersLosers'
import ChartModal from '../components/ChartModal'
import { MarketIndex } from '../data/marketData'

interface DashboardProps {
  onLogout: () => void
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeNav, setActiveNav] = useState('dashboard')
  const [selectedIndex, setSelectedIndex] = useState<MarketIndex | null>(null)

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden relative">
      {/* 3D Indian Flag Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-5" style={{ perspective: '1500px' }}>
        <motion.div
          className="relative w-96 h-64"
          animate={{
            rotateY: [0, 25, 0],
            rotateX: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Flag poles */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-2 h-full bg-gradient-to-b from-dark-600 to-dark-800" />

          {/* Flag container */}
          <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-80 h-60">
            {/* Saffron stripe */}
            <motion.div
              className="absolute top-0 left-0 w-full h-1/3 bg-orange-500"
              animate={{
                skewY: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
            />

            {/* White stripe with Ashoka Chakra */}
            <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white flex items-center justify-center">
              <motion.svg
                width="60"
                height="60"
                viewBox="0 0 100 100"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <circle cx="50" cy="50" r="45" fill="none" stroke="#118ab2" strokeWidth="2" />
                {/* Ashoka Chakra spokes */}
                {[...Array(24)].map((_, i) => {
                  const angle = (i * 360) / 24
                  const rad = (angle * Math.PI) / 180
                  return (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={50 + 40 * Math.cos(rad)}
                      y2={50 + 40 * Math.sin(rad)}
                      stroke="#118ab2"
                      strokeWidth="1.5"
                    />
                  )
                })}
              </motion.svg>
            </div>

            {/* Green stripe */}
            <motion.div
              className="absolute bottom-0 left-0 w-full h-1/3 bg-green-600"
              animate={{
                skewY: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 0.5,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Chart Modal */}
      <ChartModal index={selectedIndex} onClose={() => setSelectedIndex(null)} />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Navbar */}
        <Navbar
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Scrollable Content Area */}
        <motion.div
          className="flex-1 overflow-y-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="p-4 md:p-8 space-y-8 pb-8">
            {/* Header */}
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl md:text-4xl font-bold text-dark-100">
                Welcome Back, Investor
              </h1>
              <p className="text-dark-400 mt-2">
                Monday, 18 February 2026 • Market is Open
              </p>
            </motion.div>

            {/* Market Overview Cards */}
            <motion.div variants={itemVariants}>
              <MarketOverview onSelectIndex={setSelectedIndex} />
            </motion.div>

            {/* Chart Section */}
            <motion.div variants={itemVariants}>
              <ChartSection />
            </motion.div>

            {/* Gainers & Losers */}
            <motion.div variants={itemVariants}>
              <GainersLosers />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
