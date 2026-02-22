import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

interface LandingProps {
  onEnter: () => void
}

const Landing: React.FC<LandingProps> = ({ onEnter }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut', delay: 0.8 },
    },
    hover: {
      scale: 1.05,
      boxShadow: '0 0 40px rgba(255, 107, 53, 0.6)',
    },
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-dark-900">
      {/* Animated background with gradient */}
      <div className="absolute inset-0 z-0">
        {/* Background gradient animation */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
          style={{ backgroundSize: '200% 200%' }}
        />

        {/* Animated circles for depth */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-accent-orange/10 rounded-full blur-3xl"
          animate={{
            y: [0, 50, 0],
            x: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-20 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl"
          animate={{
            y: [0, -50, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-dark-900/40 backdrop-blur-sm" />
      </div>

      {/* Floating currency symbols animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-accent-saffron/20 select-none"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -50,
              opacity: 0,
            }}
            animate={{
              y: window.innerHeight + 50,
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
            }}
            style={{ fontSize: '60px', fontWeight: 'bold' }}
          >
            ₹
          </motion.div>
        ))}
      </div>

      {/* 3D Rupee Bundle Animation */}
      <div className="absolute inset-0 flex items-center justify-start pl-8 md:pl-20 pointer-events-none" style={{ perspective: '1200px', zIndex: 5 }}>
        <motion.div
          className="relative w-32 h-48 md:w-48 md:h-64"
          animate={{
            rotateX: [0, 30, 0],
            rotateY: [0, 45, 0],
            rotateZ: [0, 20, 0],
            y: [0, -30, 0],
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
          {/* Bundle of rupee notes */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-full rounded-lg flex items-center justify-center font-bold text-white text-2xl md:text-4xl"
              style={{
                background: `linear-gradient(135deg, ${
                  i % 2 === 0
                    ? 'rgba(255, 107, 53, 0.8)'
                    : 'rgba(247, 127, 0, 0.8)'
                }, ${
                  i % 2 === 0
                    ? 'rgba(247, 127, 0, 0.9)'
                    : 'rgba(255, 107, 53, 0.9)'
                })`,
                border: '2px solid rgba(255, 255, 255, 0.3)',
                boxShadow: `0 ${i * 2}px ${20 + i * 2}px rgba(255, 107, 53, ${0.2 + i * 0.02})`,
                transform: `translateY(${i * 4}px) rotateZ(${i * 3}deg)`,
                zIndex: i,
              }}
            >
              ₹500
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo/Brand Animation */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <motion.div
            className="text-6xl md:text-7xl font-bold mb-2 gradient-text"
            animate={{
              textShadow: [
                '0 0 20px rgba(255, 107, 53, 0)',
                '0 0 40px rgba(255, 107, 53, 0.5)',
                '0 0 20px rgba(255, 107, 53, 0)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            BharatTrade
          </motion.div>
          <motion.p
            className="text-6xl md:text-7xl text-dark-400 font-medium mb-4"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Surya
          </motion.p>
          <motion.p
            className="text-lg md:text-xl text-dark-300 font-light tracking-widest uppercase"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Powering Smart Indian Investors
          </motion.p>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants} className="max-w-2xl text-center mb-12">
          <p className="text-dark-200 text-lg md:text-xl leading-relaxed">
            Experience the future of Indian stock market investing with real-time data,
            intelligent insights, and seamless trading all in one place.
          </p>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 w-full max-w-3xl text-center"
        >
          {[
            { icon: '⚡', title: 'Lightning Fast', desc: 'Real-time market data' },
            { icon: '🎯', title: 'Smart Insights', desc: 'AI-powered analysis' },
            { icon: '🛡️', title: 'Secure Trading', desc: 'Bank-grade security' },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              className="glass p-6 rounded-xl"
              whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(255, 107, 53, 0.1)' }}
            >
              <div className="text-4xl mb-2">{feature.icon}</div>
              <h3 className="font-semibold text-accent-orange mb-1">{feature.title}</h3>
              <p className="text-sm text-dark-300">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Enter Market Button */}
        <motion.button
          variants={buttonVariants}
          whileHover="hover"
          onClick={onEnter}
          className="btn-primary flex items-center gap-2 group relative overflow-hidden"
        >
          <span className="relative z-10">Enter Market</span>
          <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-accent-orange to-accent-saffron -z-10"
            initial={{ x: -100 }}
            whileHover={{ x: 100 }}
            transition={{ duration: 0.5 }}
          />
        </motion.button>
      </motion.div>

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-orange to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
    </div>
  )
}

export default Landing
