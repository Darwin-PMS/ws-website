import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const resources = [
  {
    category: 'Emergency Helplines',
    icon: '📞',
    items: [
      { name: 'Women Helpline', number: '181' },
      { name: 'Police Emergency', number: '100' },
      { name: 'Ambulance', number: '108' },
      { name: 'National Emergency', number: '112' },
      { name: 'Women in Distress', number: '1091' },
    ],
  },
  {
    category: 'Safety Laws',
    icon: '⚖️',
    items: [
      { name: 'Protection of Women', desc: 'Domestic Violence Act' },
      { name: 'Sexual Harassment', desc: 'POSH Act' },
      { name: 'Crime Against Women', desc: 'IPC Sections' },
      { name: 'Online Safety', desc: 'IT Act Provisions' },
    ],
  },
  {
    category: 'Safety Tutorials',
    icon: '📚',
    items: [
      { name: 'Self-Defense Basics', desc: 'Learn essential techniques' },
      { name: 'Digital Safety', desc: 'Protect your online presence' },
      { name: 'Travel Safety', desc: 'Stay safe while traveling' },
      { name: 'Workplace Safety', desc: 'Office safety guidelines' },
    ],
  },
  {
    category: 'Report Portals',
    icon: '🖥️',
    items: [
      { name: 'National Portal', desc: 'cybercrime.gov.in' },
      { name: 'NCRB', desc: 'Report crimes online' },
      { name: 'State Police', desc: 'Local reporting' },
      { name: 'NGO Support', desc: 'Connected helplines' },
    ],
  },
];

const SafetyResourcesPage = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-orange-600 via-red-500 to-pink-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Safety Resources</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Comprehensive guides, emergency contacts, and legal information to keep you informed and prepared.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{resource.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{resource.category}</h3>
                </div>
                <div className="space-y-3">
                  {resource.items.map((item, iIndex) => (
                    <div key={iIndex} className="flex justify-between items-center p-3 bg-white rounded-xl">
                      <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.desc || item.number}</div>
                      </div>
                      {item.number && (
                        <a
                          href={`tel:${item.number}`}
                          className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
                        >
                          Call
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Safety News & Updates</h2>
            <p className="text-gray-600">Stay informed with the latest safety information</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'New Safety Features Released',
                date: 'March 2026',
                desc: 'Enhanced AI-powered threat detection now available.',
                icon: '🚀',
              },
              {
                title: 'Emergency Services Integration',
                date: 'February 2026',
                desc: 'Direct connection to police control rooms.',
                icon: '🚔',
              },
              {
                title: 'Community Guidelines',
                date: 'January 2026',
                desc: 'Tips for safer travel during festivals.',
                icon: '🎉',
              },
            ].map((news, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <div className="text-4xl mb-4">{news.icon}</div>
                <div className="text-sm text-orange-500 mb-2">{news.date}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{news.title}</h3>
                <p className="text-gray-600 text-sm">{news.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Knowledge is Power</h2>
            <p className="text-lg mb-8 opacity-90">Download Nirbhaya and access all safety resources in one place</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-orange-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              Get the App
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SafetyResourcesPage;
