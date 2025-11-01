import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { statsData, topGames, recentWinners } from '../data/mockData';

export default function StatsSection() {
  return (
    <section id="statistiques" className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-dark-light to-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 sm:px-6 py-2 mb-4 sm:mb-6 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/50"
          >
            <span className="text-xs sm:text-sm font-semibold text-accent">?? STATISTIQUES</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black mb-3 sm:mb-4 bg-gradient-to-r from-white via-accent to-secondary bg-clip-text text-transparent">
            Performance de la plateforme
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto px-4">
            Suivez les tendances et d?couvrez les performances de nos joueurs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-dark-light to-dark border border-primary/20 rounded-2xl p-4 sm:p-6 md:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 sm:mb-6 text-white flex items-center gap-2 sm:gap-3">
              <span className="w-2 h-8 sm:h-10 bg-gradient-to-b from-primary to-secondary rounded-full" />
              ?volution des gains
            </h3>
            <div className="h-64 sm:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis
                    dataKey="month"
                    stroke="#ffffff40"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis stroke="#ffffff40" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1A2E',
                      border: '1px solid #7B1FA2',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="gains"
                    stroke="#7B1FA2"
                    strokeWidth={3}
                    dot={{ fill: '#7B1FA2', r: 5 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-dark-light to-dark border border-secondary/20 rounded-2xl p-4 sm:p-6 md:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 sm:mb-6 text-white flex items-center gap-2 sm:gap-3">
              <span className="w-2 h-8 sm:h-10 bg-gradient-to-b from-secondary to-accent rounded-full" />
              Nombre de paris
            </h3>
            <div className="h-64 sm:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis
                    dataKey="month"
                    stroke="#ffffff40"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis stroke="#ffffff40" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1A2E',
                      border: '1px solid #40E0D0',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="paris" fill="#40E0D0" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-dark-light to-dark border border-accent/20 rounded-2xl p-4 sm:p-6 md:p-8 lg:col-span-1"
          >
            <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 sm:mb-6 text-white flex items-center gap-2 sm:gap-3">
              <span className="w-2 h-8 sm:h-10 bg-gradient-to-b from-accent to-primary rounded-full" />
              Jeux populaires
            </h3>
            <div className="h-64 sm:h-80 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topGames}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {topGames.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1A1A2E',
                      border: '1px solid #007BFF',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
              {topGames.map((game, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <div
                    className="w-3 h-3 sm:w-4 sm:h-4 rounded-full"
                    style={{ backgroundColor: game.color }}
                  />
                  <span className="text-xs sm:text-sm text-white/80">{game.name}</span>
                  <span className="ml-auto text-xs sm:text-sm font-semibold" style={{ color: game.color }}>
                    {game.percentage}%
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-dark-light to-dark border border-primary/20 rounded-2xl p-4 sm:p-6 md:p-8 lg:col-span-2"
          >
            <h3 className="text-xl sm:text-2xl font-display font-bold mb-4 sm:mb-6 text-white flex items-center gap-2 sm:gap-3">
              <span className="w-2 h-8 sm:h-10 bg-gradient-to-b from-primary to-secondary rounded-full" />
              Derniers gagnants
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {recentWinners.map((winner, index) => (
                <motion.div
                  key={winner.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    x: 5,
                    boxShadow: '0 10px 30px rgba(123, 31, 162, 0.3)',
                  }}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-dark-light/50 rounded-xl border border-white/10 transition-all"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm sm:text-base">
                    {winner.username.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm sm:text-base text-white truncate">
                      {winner.username}
                    </div>
                    <div className="text-xs sm:text-sm text-white/50">{winner.game}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-sm sm:text-lg text-secondary">
                      {winner.amount}
                    </div>
                    <div className="text-xs text-white/40">{winner.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
