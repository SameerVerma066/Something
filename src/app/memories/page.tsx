'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Memories() {
  const memories = [
    {
      id: 1,
      date: 'Every Single Day',
      title: '💭 Thinking of You',
      description: 'You are always on my mind. From the moment I wake up until I go to sleep, my thoughts are filled with you.',
      emoji: '🌟',
    },
    {
      id: 2,
      date: 'Distance Means Nothing',
      title: '🌍 Miles Apart, Hearts Together',
      description: 'The distance between us is just a number. Our love transcends all boundaries and limitations.',
      emoji: '💕',
    },
    {
      id: 3,
      date: 'Late Night Calls',
      title: '🌙 Our Favorite Time',
      description: 'Those late night talks where time seems to stop and it is just you and me, lost in our world.',
      emoji: '☎️',
    },
    {
      id: 4,
      date: 'Waiting For You',
      title: '⏰ Countdown to Forever',
      description: 'I count down the days until I can see your smile in person, hold your hand, and be by your side.',
      emoji: '📅',
    },
    {
      id: 5,
      date: 'Your Laughter',
      title: '😊 My Favorite Sound',
      description: 'Your laugh is my favorite melody. It brightens even my darkest days and makes everything worthwhile.',
      emoji: '🎵',
    },
    {
      id: 6,
      date: 'Forever & Always',
      title: '💍 Our Future',
      description: 'Distance is temporary, but our love is permanent. I promise to love you through every season of life.',
      emoji: '🌈',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1), transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-slate-900/50 border-b border-pink-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <motion.h2 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent cursor-pointer" style={{ fontFamily: 'Playball, cursive' }}>
              💕 For Sonali
            </motion.h2>
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-300 hover:text-pink-400 transition-colors">Home</Link>
            <Link href="/upload" className="text-gray-300 hover:text-pink-400 transition-colors">Upload Photos</Link>
            <Link href="/memories" className="text-gray-300 hover:text-pink-400 transition-colors">Memories</Link>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: 'Playball, cursive' }}>
              Our Beautiful Memories 💫
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto">
              Moments that make my heart skip a beat
            </p>
          </motion.div>

          <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
            {memories.map((memory, index) => (
              <motion.div key={memory.id} variants={itemVariants} className="group relative">
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 z-10">
                  <motion.div
                    className="w-full h-full rounded-full bg-gradient-to-r from-pink-400 to-red-400 flex items-center justify-center shadow-lg shadow-pink-500/50"
                    animate={{
                      scale: [1, 1.2, 1],
                      boxShadow: [
                        '0 0 20px rgba(236, 72, 153, 0.5)',
                        '0 0 40px rgba(236, 72, 153, 0.8)',
                        '0 0 20px rgba(236, 72, 153, 0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    <span className="text-sm">{memory.emoji}</span>
                  </motion.div>
                </div>

                <div className="hidden md:block absolute left-1/2 top-16 bottom-0 w-0.5 h-20 bg-gradient-to-b from-pink-400 to-transparent" />

                <motion.div
                  className={`md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:pr-12'} ml-16 md:ml-0`}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="bg-gradient-to-br from-pink-500/25 via-purple-500/20 to-indigo-500/20 backdrop-blur border border-pink-300/30 rounded-[1.75rem] p-6 hover:border-pink-300/70 transition-all shadow-[0_18px_60px_rgba(236,72,153,0.16)] group-hover:shadow-[0_24px_80px_rgba(236,72,153,0.24)]">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-lg text-pink-300 font-semibold">{memory.date}</p>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mt-1">{memory.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-100 leading-relaxed text-base md:text-lg">{memory.description}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
