'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

type Photo = {
  file: string
  title: string
}

const titles = [
  'Our first picture',
  'Best memory',
  'A smile I love',
  'A perfect moment',
  'Forever vibe',
  'One more for us',
]

export default function UploadPhotosClient({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState<Photo | null>(null)

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        <motion.div
          className="absolute inset-0 opacity-25"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(236, 72, 153, 0.2), transparent 35%), radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.2), transparent 30%), radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.18), transparent 35%)',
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
            <Link href="/upload" className="text-gray-300 hover:text-pink-400 transition-colors">Photos</Link>
            <Link href="/memories" className="text-gray-300 hover:text-pink-400 transition-colors">Memories</Link>
          </div>
        </div>
      </motion.nav>

      <main className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent" style={{ fontFamily: 'Playball, cursive' }}>
              Photo Shelf ✨
            </h1>
          </motion.div>

          {photos.length === 0 ? (
            <motion.p
              className="text-center text-pink-100/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No photos found in public/pics yet — drop some in there 📸
            </motion.p>
          ) : (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.file}
                  className="overflow-hidden rounded-[2rem] border border-pink-400/20 bg-white/5 shadow-[0_18px_60px_rgba(0,0,0,0.25)] cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setSelected(photo)}
                >
                  <div className="relative h-64 w-full">
                    <Image
                      src={photo.file}
                      alt={photo.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
                      <p className="text-sm font-semibold text-white">{photo.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-3xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-10 right-0 text-white/80 hover:text-white text-3xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
              <div className="relative h-[80vh] w-full">
                <Image
                  src={selected.file}
                  alt={selected.title}
                  fill
                  className="object-contain rounded-xl"
                  sizes="100vw"
                />
              </div>
              <p className="mt-3 text-center text-white/90 font-semibold">{selected.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}