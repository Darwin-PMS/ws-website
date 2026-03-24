import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const locationFeatures = [
  {
    title: 'Geofencing / Safe Zones',
    description: 'Create virtual boundaries around locations that matter - home, work, school.',
    icon: '🛡️',
  },
  {
    title: 'Safe Zone Alerts',
    description: 'Instant notifications when entering or leaving designated safe zones.',
    icon: '🔔',
  },
  {
    title: 'Dynamic Route Monitoring',
    description: 'Real-time monitoring of your travel route with deviation alerts.',
    icon: '🗺️',
  },
  {
    title: 'Route Re-routing',
    description: 'AI-powered suggestions for safer alternative routes.',
    icon: '🔄',
  },
  {
    title: 'Darkness Reminder',
    description: 'Smart alerts reminding you to be cautious during evening hours.',
    icon: '🌙',
  },
  {
    title: 'Sunset Journey Alerts',
    description: 'Automatic warnings for journeys that may extend past sunset.',
    icon: '🌅',
  },
  {
    title: 'Nearby Safe Points',
    description: 'Find police stations, hospitals, and safe shelters near you.',
    icon: '📍',
  },
  {
    title: 'Parked Car Location',
    description: 'Never lose your car again - save and share parking locations.',
    icon: '🚗',
  },
];

const SmartLocationPage = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-green-600 via-teal-500 to-cyan-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Smart Location Features</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Intelligent location services that keep you aware of your surroundings and guide you to safety.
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Intelligent Location Protection</h2>
            <p className="text-gray-600">Safety-focused features powered by location intelligence</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locationFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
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
              className="bg-gradient-to-br from-green-100 to-teal-100 rounded-3xl p-8"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Create Safe Zone</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600">Zone Name</label>
                    <div className="bg-gray-100 rounded-lg p-3">Home Location</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Radius</label>
                    <div className="bg-gray-100 rounded-lg p-3">500 meters</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Arrival Alert</span>
                    <div className="w-12 h-6 bg-green-500 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Departure Alert</span>
                    <div className="w-12 h-6 bg-green-500 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Geofencing Made Simple</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Set up safe zones around important locations and receive automatic alerts when you 
                or your family members arrive or leave. Perfect for ensuring kids get to school safely 
                or knowing when a loved one gets home.
              </p>
              <ul className="space-y-3">
                {[
                  'Customizable zone sizes (100m - 1km)',
                  'Multiple zones supported',
                  'Smart alerts with customizable triggers',
                  'Works in background for continuous monitoring',
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-green-600 via-teal-500 to-cyan-500 rounded-3xl p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Time-Based Safety Alerts</h2>
              <p className="text-lg mb-8 opacity-90">
                Nirbhaya intelligently monitors time-based safety factors and reminds you to stay cautious during risky periods.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl mb-4">🌙</div>
                  <h3 className="font-bold mb-2">Darkness Reminder</h3>
                  <p className="text-sm opacity-80">Automatic alerts after sunset</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl mb-4">🌅</div>
                  <h3 className="font-bold mb-2">Sunset Warnings</h3>
                  <p className="text-sm opacity-80">Alerts for late evening journeys</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-500 to-teal-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Smart Location Protection</h2>
            <p className="text-lg mb-8 opacity-90">Download Nirbhaya and never worry about getting lost or unsafe again</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              Download Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SmartLocationPage;
