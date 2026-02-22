import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Heart, Briefcase, TrendingUp, Newspaper, LogOut, X } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  activeNav: string
  onNavChange: (nav: string) => void
  onLogout: () => void
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeNav, onNavChange, onLogout }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'watchlist', icon: Heart, label: 'Watchlist' },
    { id: 'portfolio', icon: Briefcase, label: 'Portfolio' },
    { id: 'orders', icon: TrendingUp, label: 'Orders' },
    { id: 'news', icon: Newspaper, label: 'News' },
  ]

  const sidebarVariants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      x: -300,
      opacity: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
      },
    }),
  }

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-dark-900/50 backdrop-blur-sm z-30 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onNavChange(activeNav)} // Just for visual feedback on mobile
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className="fixed md:relative left-0 top-0 h-screen w-64 glass border-r border-white/10 z-40 p-6 flex flex-col"
        variants={sidebarVariants}
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between mb-8">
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
            BT
          </motion.div>
          <motion.button
            className="md:hidden p-2 hover:bg-white/10 rounded-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavChange(activeNav)}
          >
            <X size={20} className="text-accent-orange" />
          </motion.button>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-2 flex-1">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = activeNav === item.id

            return (
              <motion.button
                key={item.id}
                custom={index}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                onClick={() => onNavChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-smooth ${
                  isActive
                    ? 'bg-gradient-to-r from-accent-saffron to-accent-orange text-dark-900'
                    : 'text-dark-300 hover:bg-white/10'
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={20} />
                <span className="font-semibold">{item.label}</span>
                {isActive && (
                  <motion.div
                    className="ml-auto w-2 h-2 rounded-full bg-dark-900"
                    layoutId="activeIndicator"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
        </nav>

        {/* Logout Button */}
        <motion.button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-smooth font-semibold"
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </motion.button>

        {/* Footer Info */}
        <motion.div
          className="mt-6 p-4 glass-sm rounded-xl text-center text-xs text-dark-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="font-semibold text-dark-200 mb-1">BharatTrade v1.0</p>
          <p>Smart Investing Made Simple</p>
        </motion.div>
      </motion.aside>
    </>
  )
}

export default Sidebar
