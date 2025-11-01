import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { name: 'Twitter', icon: '??', url: '#' },
    { name: 'Discord', icon: '??', url: '#' },
    { name: 'Twitch', icon: '??', url: '#' },
    { name: 'Instagram', icon: '??', url: '#' },
  ];

  const footerLinks = [
    {
      title: 'Plateforme',
      links: ['Paris Live', 'Tournois', 'Classement', 'Comment ?a marche'],
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'FAQ', 'Contact', 'Signaler un bug'],
    },
    {
      title: 'L?gal',
      links: ['Mentions l?gales', 'CGU', 'Politique de confidentialit?', 'Cookies'],
    },
  ];

  return (
    <footer className="bg-dark-light border-t border-primary/20 pt-12 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">W</span>
              </div>
              <span className="text-white font-display font-bold text-2xl">WINALIA</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-sm">
              La plateforme e-sport innovante pour parier sur vos comp?titions pr?f?r?es. 
              Une exp?rience immersive et s?curis?e.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="w-10 h-10 bg-dark rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-secondary transition-all duration-300"
                  aria-label={social.name}
                >
                  <span className="text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-gray-400 hover:text-secondary transition-colors inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-500 text-sm text-center md:text-left">
            ? 2025 Winalia. Tous droits r?serv?s.
          </p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="text-gray-500 hover:text-secondary transition-colors">
              Jouer responsable
            </a>
            <span className="text-gray-700">|</span>
            <a href="#" className="text-gray-500 hover:text-secondary transition-colors">
              +18 ans
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
