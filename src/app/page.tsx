'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const link = document.createElement('link')
    link.href = 'https://fonts.googleapis.com/css2?family=Playball&display=swap'
    document.head.appendChild(link)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(239, 68, 68, 0.2), transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      <motion.div
        className="fixed pointer-events-none z-50"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-slate-900/50 border-b border-pink-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <motion.h2 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent" style={{ fontFamily: 'Playball, cursive' }}>
            💕 For Sonali
          </motion.h2>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-300 hover:text-pink-400 transition-colors">Home</Link>
            <Link href="/upload" className="text-gray-300 hover:text-pink-400 transition-colors">Upload Photos</Link>
            <Link href="/memories" className="text-gray-300 hover:text-pink-400 transition-colors">Memories</Link>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10">
        <motion.section
          className="min-h-screen flex items-center justify-center px-4 pt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="text-center space-y-12 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex justify-center gap-6 text-6xl">
              <motion.span animate={{ y: [0, -20, 0] }} transition={{ duration: 1.2, delay: 0, repeat: Infinity }}>💕</motion.span>
              <motion.span animate={{ y: [0, -20, 0] }} transition={{ duration: 1.2, delay: 0.2, repeat: Infinity }}>💗</motion.span>
              <motion.span animate={{ y: [0, -20, 0] }} transition={{ duration: 1.2, delay: 0.4, repeat: Infinity }}>💖</motion.span>
            </div>

            <motion.h1
              className="text-7xl md:text-9xl font-black leading-tight"
              style={{ fontFamily: 'Playball, cursive' }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="bg-gradient-to-r from-pink-400 via-red-400 to-pink-300 bg-clip-text text-transparent">
                I love you
              </span>
            </motion.h1>

            <motion.p
              className="text-4xl md:text-5xl font-bold text-pink-400"
              style={{ fontFamily: 'Playball, cursive' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Sonali
            </motion.p>

            <motion.p
              className="text-xl md:text-2xl text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Long distance won't change us 💕
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center mt-12"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 rounded-full font-bold text-lg shadow-lg shadow-pink-500/50 transition-all"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(236, 72, 153, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/upload">Upload Photos ✨</Link>
              </motion.button>

              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-full font-bold text-lg shadow-lg shadow-blue-500/50 transition-all"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/memories">Memories 💫</Link>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.section>
      </main>
    </div>
  )
}
