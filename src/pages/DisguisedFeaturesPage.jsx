import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const disguisedFeatures = [
  {
    title: 'Fake Incoming Call',
    description: 'Schedule realistic fake calls to escape uncomfortable situations. Fully customizable caller name, ringtone, and timing.',
    icon: '📞',
  },
  {
    title: 'Custom Caller Name',
    description: 'Set any name you want - mom, boss, police. The call will appear to come from your chosen contact.',
    icon: '👤',
  },
  {
    title: 'Shake to Decline',
    description: 'Shake your phone to naturally end the fake call without looking at your phone.',
    icon: '📱',
  },
  {
    title: 'Realistic Call UI',
    description: 'Pixel-perfect recreation of phone call screens for maximum believability.',
    icon: '🖥️',
  },
  {
    title: 'Call Timer',
    description: 'Built-in timer to track fake call duration and auto-end calls.',
    icon: '⏱️',
  },
  {
    title: 'Vibration Patterns',
    description: 'Realistic vibration patterns that mimic actual incoming calls.',
    icon: '📳',
  },
  {
    title: 'Call History',
    description: 'Fake calls appear in your call history for added authenticity.',
    icon: '📋',
  },
  {
    title: 'Fake Message Alert',
    description: 'Discreet fake message notifications that look completely real.',
    icon: '💬',
  },
  {
    title: 'Fake Battery Death',
    description: 'Display fake low battery warning to excuse yourself from situations.',
    icon: '🔋',
  },
  {
    title: 'Disguised App Icons',
    description: 'Change Nirbhaya\'s icon to look like a calculator, notes, weather, or other common apps.',
    icon: '🎭',
  },
];

const DisguisedFeaturesPage = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Disguised Safety Features</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Safety features that blend in. Access emergency tools disguised as everyday apps - nobody will ever know.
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Stealth Safety Tools</h2>
            <p className="text-gray-600">Safety features that look like ordinary apps</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {disguisedFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-2xl flex space-x-4"
              >
                <div className="text-4xl">{feature.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Fake Call - Your Escape Plan</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The fake call feature is your perfect escape from uncomfortable situations. 
                Whether you're on a bad date or need to leave a meeting, just answer your "mom's" call 
                and make a graceful exit.
              </p>
              <ul className="space-y-3">
                {[
                  'Schedule calls up to 24 hours in advance',
                  'Choose from realistic caller names',
                  'Natural shake-to-decline gesture',
                  'Appears in your call history',
                  'Works offline',
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8"
            >
              <div className="bg-white rounded-[2rem] p-4 mx-auto w-64 shadow-2xl">
                <div className="bg-green-500 rounded-[1.5rem] p-6 text-center">
                  <div className="text-4xl mb-4">👩</div>
                  <div className="font-bold text-gray-900 mb-2">Mom</div>
                  <div className="text-sm text-gray-500 mb-6">Calling...</div>
                  <div className="flex justify-around">
                    <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
                      </svg>
                    </div>
                    <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-center text-gray-400 mt-6 text-sm">Disguised call screen</p>
            </motion.div>
          </div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">App Icon Disguises</h2>
            <p className="text-gray-600">Change Nirbhaya's icon to blend in with other apps</p>
          </motion.div>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {['🧮', '📝', '☀️', '📅', '❤️', '🎵', '🛒', '💊'].map((icon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-gray-100 p-4 rounded-xl text-center"
              >
                <div className="text-3xl mb-1">{icon}</div>
                <div className="text-xs text-gray-500">Icon {index + 1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-gray-600 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Safety Disguised as Normalcy</h2>
            <p className="text-lg mb-8 opacity-90">Download Nirbhaya and have safety tools that nobody will notice</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-gray-800 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              Download Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DisguisedFeaturesPage;
