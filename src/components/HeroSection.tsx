import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-primary/10 to-dark z-10" />
        <img
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=1080&fit=crop&q=80"
          alt="E-sport"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent z-10" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 sm:mb-8"
        >
          <motion.div
            animate={{
              boxShadow: [
                '0 0 20px rgba(123, 31, 162, 0.3)',
                '0 0 60px rgba(123, 31, 162, 0.6)',
                '0 0 20px rgba(123, 31, 162, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 backdrop-blur-sm"
          >
            <span className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              ? Plateforme E-Sport #1 en France
            </span>
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-black mb-4 sm:mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Pariez sur
          </span>
          <br />
          <motion.span
            animate={{
              textShadow: [
                '0 0 20px rgba(64, 224, 208, 0.5)',
                '0 0 40px rgba(64, 224, 208, 0.8)',
                '0 0 20px rgba(64, 224, 208, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white"
          >
            l&apos;E-Sport
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto px-4"
        >
          Rejoignez des milliers de joueurs et misez sur vos ?quipes favorites.
          <br className="hidden sm:block" />
          Fortnite, League of Legends, CS2, Valorant et plus encore.
        </motion.p>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(123, 31, 162, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-2xl hover:shadow-primary/50 transition-all duration-300"
          >
            Commencer maintenant
          </motion.button>
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: 'rgba(123, 31, 162, 0.2)',
            }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-4 sm:py-5 text-base sm:text-lg font-bold text-white rounded-full border-2 border-primary/50 backdrop-blur-sm transition-all duration-300"
          >
            Voir les matchs
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-4"
        >
          {[
            { value: '50K+', label: 'Utilisateurs actifs' },
            { value: '1M?+', label: 'Gains distribu?s' },
            { value: '500+', label: 'Matchs par mois' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="p-4 sm:p-6 rounded-xl bg-gradient-to-br from-dark-light/50 to-primary/10 backdrop-blur-sm border border-primary/20"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 sm:w-8 sm:h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
