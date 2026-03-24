import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const familyFeatures = [
  {
    title: 'Family Group Management',
    description: 'Create and manage multiple family groups with different permission levels.',
    icon: '👨‍👩‍👧‍👦',
  },
  {
    title: 'Real-Time Location Sharing',
    description: 'Share your live location with family members automatically.',
    icon: '📍',
  },
  {
    title: 'Location History',
    description: 'View location history to see where your loved ones have been.',
    icon: '🗺️',
  },
  {
    title: 'Safe Zone Alerts',
    description: 'Get notified when family members arrive or leave safe zones.',
    icon: '🛡️',
  },
  {
    title: 'Emergency Status',
    description: 'Instant visibility when a family member triggers SOS.',
    icon: '🚨',
  },
  {
    title: 'Private Messaging',
    description: 'Secure in-app messaging with family members.',
    icon: '💬',
  },
];

const FamilyFeaturesPage = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Family Circle & Tracking</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Keep your loved ones safe with real-time location sharing and instant emergency alerts. Family safety made simple.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Family Safety Suite</h2>
            <p className="text-gray-600">Everything your family needs to stay connected and safe</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {familyFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-2xl"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Stay Connected, Stay Safe</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With Nirbhaya's Family Circle, you can always know that your loved ones are safe.
                Real-time location updates every 30 seconds ensure you're always informed.
              </p>
              <ul className="space-y-4">
                {[
                  'View real-time locations of all family members',
                  'Set up safe zones for home, school, or work',
                  'Receive alerts when someone arrives safely',
                  'Instant SOS alerts to entire family',
                  'Location history for peace of mind',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Family Circle</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Mom', status: 'Home', color: 'bg-green-500' },
                    { name: 'Dad', status: 'At Work', color: 'bg-blue-500' },
                    { name: 'Sister', status: 'At School', color: 'bg-purple-500' },
                  ].map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${member.color} rounded-full flex items-center justify-center text-white font-bold`}>
                          {member.name[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{member.name}</div>
                          <div className="text-sm text-gray-500">{member.status}</div>
                        </div>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Protect Your Whole Family</h2>
            <p className="text-lg mb-8 opacity-90">Download Nirbhaya and create your Family Circle today</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FamilyFeaturesPage;
