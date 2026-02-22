import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'

interface LoginProps {
  onLoginSuccess: () => void
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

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
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)

    // Mock authentication - in real app, verify with backend
    if (email && password) {
      onLoginSuccess()
    }
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-dark-900">
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
          style={{ backgroundSize: '200% 200%' }}
        />

        {/* Animated circles */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-accent-orange/10 rounded-full blur-3xl"
          animate={{
            y: [0, 50, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl"
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-dark-900/50 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="w-full max-w-md"
          variants={itemVariants}
        >
          {/* Card */}
          <div className="card-base p-8 md:p-10">
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
              <motion.div
                className="text-5xl font-bold gradient-text mb-2"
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
              <p className="text-dark-400 text-sm">Smart Investing Made Simple</p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-dark-200 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent-orange w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors({ ...errors, email: '' })
                    }}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-dark-800/50 border border-dark-600 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/30 transition-all"
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </motion.div>

              {/* Password Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-semibold text-dark-200 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent-orange w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors({ ...errors, password: '' })
                    }}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 bg-dark-800/50 border border-dark-600 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-accent-orange focus:ring-2 focus:ring-accent-orange/30 transition-all"
                    disabled={isLoading}
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-400 hover:text-accent-orange transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
                {errors.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1"
                  >
                    {errors.password}
                  </motion.p>
                )}
              </motion.div>

              {/* Remember Me & Forgot Password */}
              <motion.div
                variants={itemVariants}
                className="flex items-center justify-between text-sm"
              >
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-dark-800 border border-dark-600 accent-accent-orange cursor-pointer"
                    disabled={isLoading}
                  />
                  <span className="text-dark-300">Remember me</span>
                </label>
                <motion.a
                  href="#"
                  className="text-accent-orange hover:text-accent-saffron transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Forgot password?
                </motion.a>
              </motion.div>

              {/* Login Button */}
              <motion.button
                variants={itemVariants}
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-gradient-to-r from-accent-saffron to-accent-orange text-dark-900 font-bold rounded-lg hover:shadow-lg hover:shadow-accent-orange/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent-orange to-accent-saffron"
                  initial={{ x: -100 }}
                  whileHover={{ x: isLoading ? -100 : 100 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-dark-900 border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <span>Logging in...</span>
                    </>
                  ) : (
                    <>
                      <span>Login to BharatTrade</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </motion.button>

              {/* Sign Up Link */}
              <motion.div
                variants={itemVariants}
                className="text-center text-dark-400 text-sm"
              >
                Don't have an account?{' '}
                <motion.a
                  href="#"
                  className="text-accent-orange font-semibold hover:text-accent-saffron transition-colors"
                  whileHover={{ x: 2 }}
                >
                  Sign up now
                </motion.a>
              </motion.div>
            </form>

            {/* Demo Credentials */}
            <motion.div
              variants={itemVariants}
              className="mt-8 p-4 glass-sm rounded-lg text-xs text-dark-300"
            >
              <p className="font-semibold text-dark-200 mb-2">Demo Credentials:</p>
              <p>Email: demo@bharattrade.com</p>
              <p>Password: demo123</p>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.p
            variants={itemVariants}
            className="text-center text-dark-500 text-sm mt-6"
          >
            © 2026 BharatTrade. All rights reserved.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Login
