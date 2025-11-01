import { motion } from 'framer-motion';

const LiveMatches = () => {
  const matches = [
    {
      id: 1,
      game: 'Fortnite',
      team1: { name: 'Team Alpha', logo: '??', odds: 1.85 },
      team2: { name: 'Team Beta', logo: '?', odds: 2.10 },
      viewers: '12.5K',
      status: 'EN DIRECT',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&q=80',
    },
    {
      id: 2,
      game: 'League of Legends',
      team1: { name: 'Dragons Fury', logo: '??', odds: 1.65 },
      team2: { name: 'Phoenix Rise', logo: '??', odds: 2.30 },
      viewers: '25.3K',
      status: 'EN DIRECT',
      image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&q=80',
    },
    {
      id: 3,
      game: 'CS:GO',
      team1: { name: 'Cyber Warriors', logo: '??', odds: 1.95 },
      team2: { name: 'Night Hawks', logo: '??', odds: 1.90 },
      viewers: '18.7K',
      status: 'EN DIRECT',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&q=80',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-dark-light relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary to-secondary"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-full text-red-400 font-semibold text-sm mb-4">
            ?? LIVE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Matchs en Direct
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Pariez en temps r?el sur les meilleurs tournois e-sport
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-dark rounded-xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={match.image}
                  alt={match.game}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
                <div className="absolute top-3 left-3 px-3 py-1 bg-red-500 rounded-full text-white text-xs font-bold flex items-center gap-1">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  {match.status}
                </div>
                <div className="absolute top-3 right-3 px-3 py-1 bg-dark/80 backdrop-blur-sm rounded-full text-white text-xs font-semibold">
                  ??? {match.viewers}
                </div>
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-primary/80 backdrop-blur-sm rounded-full text-white text-sm font-bold">
                  {match.game}
                </div>
              </div>

              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{match.team1.logo}</span>
                      <span className="text-white font-semibold">{match.team1.name}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-primary/20 hover:bg-primary/40 text-white font-bold rounded-lg transition-colors"
                    >
                      {match.team1.odds}
                    </motion.button>
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="text-gray-500 font-bold">VS</div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{match.team2.logo}</span>
                      <span className="text-white font-semibold">{match.team2.name}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="px-4 py-2 bg-secondary/20 hover:bg-secondary/40 text-white font-bold rounded-lg transition-colors"
                    >
                      {match.team2.odds}
                    </motion.button>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-5 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all"
                >
                  Parier maintenant
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all"
          >
            Voir tous les matchs
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveMatches;
