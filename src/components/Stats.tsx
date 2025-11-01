import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Stats = () => {
  const lineData = [
    { name: 'Jan', value: 4000 },
    { name: 'F?v', value: 5200 },
    { name: 'Mar', value: 4800 },
    { name: 'Avr', value: 6800 },
    { name: 'Mai', value: 7200 },
    { name: 'Juin', value: 8500 },
  ];

  const barData = [
    { name: 'Fortnite', value: 3500 },
    { name: 'LoL', value: 4200 },
    { name: 'CS:GO', value: 2800 },
    { name: 'Valorant', value: 3100 },
  ];

  const pieData = [
    { name: 'Victoires', value: 65, color: '#4CAF50' },
    { name: 'D?faites', value: 35, color: '#F44336' },
  ];

  const topPlayers = [
    { name: 'ProGamer99', wins: 142, earnings: '12,450?', avatar: '??' },
    { name: 'eSportKing', wins: 128, earnings: '11,200?', avatar: '??' },
    { name: 'LegendPlayer', wins: 115, earnings: '10,100?', avatar: '?' },
  ];

  return (
    <section className="py-16 sm:py-20 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary/20 border border-primary/50 rounded-full text-primary font-semibold text-sm mb-4">
            ?? Statistiques
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Performance de la Plateforme
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            D?couvrez les chiffres impressionnants de notre communaut?
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-light border border-primary/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-secondary">??</span>
              Volume de Paris Mensuel
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid #7B1FA2',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="url(#colorGradient)"
                  strokeWidth={3}
                  dot={{ fill: '#40E0D0', r: 5 }}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7B1FA2" />
                    <stop offset="100%" stopColor="#40E0D0" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-light border border-primary/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-secondary">??</span>
              Jeux les Plus Populaires
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid #7B1FA2',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7B1FA2" />
                    <stop offset="100%" stopColor="#40E0D0" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-dark-light border border-primary/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-secondary">??</span>
              Top Joueurs du Mois
            </h3>
            <div className="space-y-4">
              {topPlayers.map((player, index) => (
                <motion.div
                  key={player.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center justify-between bg-dark p-4 rounded-xl hover:bg-dark/50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{player.avatar}</div>
                    <div>
                      <div className="text-white font-bold">{player.name}</div>
                      <div className="text-gray-400 text-sm">{player.wins} victoires</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-secondary font-bold text-lg">{player.earnings}</div>
                    <div className="text-gray-500 text-sm">Gains</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-dark-light border border-primary/20 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-secondary">??</span>
              Taux de R?ussite
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A2E',
                    border: '1px solid #7B1FA2',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-green-500">65%</div>
                <div className="text-gray-400 text-sm">Taux de victoire</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-secondary">2.5x</div>
                <div className="text-gray-400 text-sm">Multiplicateur moyen</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
