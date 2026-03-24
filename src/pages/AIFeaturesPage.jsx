import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const aiFeatures = [
  {
    title: 'AI Chat Assistant',
    description: '24/7 AI-powered safety guidance and emergency support through natural conversation.',
    icon: '💬',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
  },
  {
    title: 'AI Vision Analysis',
    description: 'Upload photos for real-time safety analysis and threat assessment.',
    icon: '👁️',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  },
  {
    title: 'Behavior Pattern Analysis',
    description: 'Machine learning detects unusual patterns and potential threats.',
    icon: '🧠',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-600',
  },
  {
    title: 'Safe Route Analysis',
    description: 'AI calculates safety scores for routes and suggests safer alternatives.',
    icon: '🗺️',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
  },
  {
    title: 'Speech to Text',
    description: 'Convert voice to text for hands-free emergency documentation.',
    icon: '🎤',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  },
  {
    title: 'Text to Speech',
    description: 'Audible safety instructions and emergency alerts.',
    icon: '🔊',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-600',
  },
  {
    title: 'Route Deviation Detection',
    description: 'Alerts when your route deviates from normal patterns.',
    icon: '⚠️',
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-600',
  },
  {
    title: 'Risk Score Calculation',
    description: 'Real-time risk assessment based on location, time, and behavior.',
    icon: '📊',
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-600',
  },
];

const aiCapabilities = [
  {
    icon: '🤖',
    title: 'Multiple AI Models',
    description: 'Different AI models optimized for various safety scenarios',
    stat: '4+',
    statLabel: 'AI Models',
  },
  {
    icon: '⚡',
    title: 'Real-Time Processing',
    description: 'Instant threat detection and response in milliseconds',
    stat: '<100ms',
    statLabel: 'Response Time',
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    description: 'Your data stays on device with end-to-end encryption',
    stat: '100%',
    statLabel: 'On-Device',
  },
  {
    icon: '📈',
    title: 'Continuous Learning',
    description: 'AI improves continuously from anonymized patterns',
    stat: '24/7',
    statLabel: 'Learning',
  },
];

const AIFeaturesPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent-600 via-accent-500 to-primary-600 text-white py-20 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full mb-6">
                <span className="text-sm font-medium">Powered by Groq AI</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                AI-Powered
                <br />
                <span className="text-white/90">Intelligent Safety</span>
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Advanced machine learning algorithms working 24/7 to keep you safe
                with intelligent threat detection and real-time analysis.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '4+', label: 'AI Models' },
                  { value: '<100ms', label: 'Response' },
                ].map((stat, index) => (
                  <div key={index} className="text-center bg-white/10 backdrop-blur rounded-2xl p-4">
                    <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-white rounded-full blur-3xl opacity-20 animate-pulse" />

                {/* AI Brain Visual */}
                <div className="relative w-72 h-72 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-7xl mb-2">🧠</div>
                    <div className="text-lg font-bold text-accent-600">AI Core</div>
                    <div className="text-sm text-neutral-600">Always Learning</div>
                  </div>
                </div>

                {/* Orbiting Elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-xl">
                    💬
                  </div>
                </div>
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-xl">
                    👁️
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Groq AI?
            </h2>
            <p className="text-lg text-neutral-600">
              Cutting-edge AI technology for maximum safety
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiCapabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="card-feature text-center"
              >
                <div className="text-4xl mb-4">{capability.icon}</div>
                <div className="text-3xl font-bold text-gradient mb-2">{capability.stat}</div>
                <div className="text-sm text-neutral-500 mb-3">{capability.statLabel}</div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{capability.title}</h3>
                <p className="text-neutral-600 text-sm">{capability.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Chat Demo Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                Your AI Safety Companion
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Nirbhaya's AI Chat Assistant is available 24/7 to provide personalized
                safety guidance, answer questions, and help you navigate potentially
                dangerous situations.
              </p>
              <ul className="space-y-4">
                {[
                  'Natural conversation in multiple languages',
                  'Context-aware safety recommendations',
                  'Instant access to emergency resources',
                  'Privacy-focused with on-device processing',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-accent-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-neutral-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Chat UI Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-accent-100 to-primary-100 rounded-3xl p-8"
            >
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-accent-500 to-primary-500 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                      <span className="text-xl">🤖</span>
                    </div>
                    <div>
                      <div className="font-bold text-white">Nirbhaya AI</div>
                      <div className="text-xs text-white/80 flex items-center gap-1">
                        <span className="w-2 h-2 bg-success-400 rounded-full animate-pulse" />
                        Online
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-4 space-y-4 min-h-[300px]">
                  <div className="bg-accent-50 rounded-2xl rounded-tl-none p-4 max-w-[85%]">
                    <p className="text-sm text-neutral-800">Hi! How can I help keep you safe today? 💜</p>
                  </div>

                  <div className="bg-primary-500 text-white rounded-2xl rounded-tr-none p-4 max-w-[85%] ml-auto">
                    <p className="text-sm">I'm walking home alone at night. Any safety tips?</p>
                  </div>

                  <div className="bg-accent-50 rounded-2xl rounded-tl-none p-4 max-w-[85%]">
                    <p className="text-sm text-neutral-800">
                      Here are some tips:
                      <br />• Stay in well-lit areas 🌟
                      <br />• Share your location with trusted contacts
                      <br />• Keep your phone charged
                      <br /><br />Would you like me to alert your emergency contacts?
                    </p>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="border-t border-neutral-200 p-4">
                  <div className="flex items-center gap-3 bg-neutral-100 rounded-full px-4 py-3">
                    <span className="text-neutral-400 text-sm">Type your message...</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Features Grid - Redesigned Layout */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              AI Safety Features
            </h2>
            <p className="text-lg text-neutral-600">
              Intelligent protection powered by machine learning
            </p>
          </motion.div>

          {/* Feature Grid - 2x4 Layout with Larger Cards */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
                  className="card-feature group cursor-pointer"
                >
                  {/* Icon Container with Gradient */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-5 text-3xl shadow-lg group-hover:shadow-xl transition-shadow`}>
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-neutral-900 mb-3 group-hover:text-accent-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="mt-4 flex items-center text-accent-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn more</span>
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Behavior Pattern Analysis Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 rounded-4xl p-8 md:p-12 text-white overflow-hidden relative">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 right-10 w-40 h-40 bg-accent-500 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary-500 rounded-full blur-3xl" />
              </div>

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-center mb-12"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-full mb-6">
                    <span className="text-sm font-medium">🧠 Machine Learning</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Behavior Pattern Analysis
                  </h2>
                  <p className="text-lg text-white/80 max-w-2xl mx-auto">
                    Our AI learns your daily patterns and immediately alerts you when something seems unusual.
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: '📍',
                      title: 'Route Learning',
                      desc: 'AI learns your regular routes and commute patterns',
                      color: 'from-purple-500 to-purple-600',
                    },
                    {
                      icon: '🔍',
                      title: 'Anomaly Detection',
                      desc: 'Identifies unusual behavior and potential threats',
                      color: 'from-pink-500 to-pink-600',
                    },
                    {
                      icon: '🔔',
                      title: 'Instant Alerts',
                      desc: 'Notifies you and contacts of deviations',
                      color: 'from-indigo-500 to-indigo-600',
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white/10 backdrop-blur rounded-2xl p-6 hover:bg-white/15 transition-colors"
                    >
                      <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-4 text-2xl`}>
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-white/70">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Stats Section */}
      <section className="section-padding bg-gradient-to-br from-accent-50 via-white to-primary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              AI That Protects You
            </h2>
            <p className="text-lg text-neutral-600">
              Real-time intelligence for real-world safety
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: '🎯',
                value: '99.9%',
                label: 'Accuracy Rate',
                desc: 'Precise threat detection',
              },
              {
                icon: '⚡',
                value: '<100ms',
                label: 'Processing Time',
                desc: 'Lightning-fast analysis',
              },
              {
                icon: '📱',
                value: '100%',
                label: 'On-Device',
                desc: 'Privacy-first approach',
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white rounded-3xl p-8 shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-neutral-900 mb-2">{stat.label}</div>
                <p className="text-neutral-600 text-sm">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-accent-600 via-accent-500 to-primary-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience AI-Powered Safety
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Download Nirbhaya and let advanced AI protect you 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary bg-white text-accent-600 hover:bg-neutral-100">
                Download App
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/features" className="btn-secondary bg-white/20 backdrop-blur text-white border-white/30 hover:bg-white/30">
                View All Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AIFeaturesPage;
