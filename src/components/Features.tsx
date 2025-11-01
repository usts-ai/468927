import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: '?',
      title: 'Paris en Temps R?el',
      description: 'Pariez instantan?ment sur vos matchs e-sport pr?f?r?s avec des cotes mises ? jour en direct.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: '??',
      title: 'Transactions S?curis?es',
      description: 'Vos paiements sont prot?g?s avec un syst?me de cryptage de niveau bancaire.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: '??',
      title: 'Gains Garantis',
      description: 'Retirez vos gains instantan?ment sans frais cach?s. Transparence totale.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '??',
      title: 'Statistiques D?taill?es',
      description: 'Analysez les performances des ?quipes avec nos outils d\'analyse avanc?s.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '??',
      title: 'Multi-Jeux',
      description: 'Fortnite, LoL, CS:GO, Valorant... Tous vos jeux pr?f?r?s sur une seule plateforme.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: '??',
      title: 'Tournois Exclusifs',
      description: 'Participez ? des tournois priv?s et gagnez des r?compenses exceptionnelles.',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-accent/20 border border-accent/50 rounded-full text-accent font-semibold text-sm mb-4">
            ? Fonctionnalit?s
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Pourquoi Choisir Winalia ?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Une plateforme compl?te pens?e pour les passionn?s d&apos;e-sport
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative bg-dark-light border border-primary/20 group-hover:border-primary/50 rounded-2xl p-6 h-full transition-all duration-300">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}
                >
                  <span className="text-3xl">{feature.icon}</span>
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-3 font-display">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-4`}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary via-secondary to-accent p-1 rounded-2xl max-w-4xl mx-auto"
        >
          <div className="bg-dark rounded-2xl p-8 sm:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
                  Pr?t ? commencer ?
                </h3>
                <p className="text-gray-400 mb-6">
                  Inscrivez-vous maintenant et recevez un bonus de bienvenue de 50? !
                </p>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(123, 31, 162, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg shadow-lg"
                >
                  Cr?er mon compte
                </motion.button>
              </div>
              <div className="relative hidden md:block">
                <motion.img
                  animate={{
                    y: [0, -15, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500&q=80"
                  alt="Gaming"
                  className="rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
