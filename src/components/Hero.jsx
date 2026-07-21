import { motion } from 'framer-motion'
import { FiArrowDown } from 'react-icons/fi'

const Hero = () => {
  const headingWords = ["Let's", "build", "the", "future."]

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505]" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F5D76E] rounded-full blur-[150px] opacity-10" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#F5D76E] rounded-full blur-[120px] opacity-5" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[#B7B7B7] text-sm tracking-widest uppercase">
            Portfolio 2026
          </span>
        </motion.div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] font-extrabold leading-[0.95] tracking-[-0.03em] mb-8">
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="inline-block mr-3 sm:mr-4 md:mr-5 lg:mr-6"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-[#B7B7B7] text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Crafting digital experiences at the intersection of design and technology.
          Turning bold ideas into reality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 bg-white text-[#050505] px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(245,215,110,0.3)]"
          >
            Get In Touch
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-medium text-[#B7B7B7] border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:text-white hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.03)]"
          >
            View Projects
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#B7B7B7] text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#F5D76E] to-transparent relative overflow-hidden">
          <div
            className="absolute inset-0 bg-white"
            style={{ animation: 'scroll-indicator 1.5s ease-in-out infinite' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
