import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const featureCategories = [
  {
    title: 'SOS Emergency Features',
    description: 'Critical emergency response tools that activate with a single tap',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    color: 'from-emergency-500 to-emergency-600',
    bgColor: 'bg-emergency-50',
    features: [
      { name: 'One-Tap SOS Activation', status: 'Complete' },
      { name: 'Live Location Tracking', status: 'Complete' },
      { name: 'Emergency Contacts Management', status: 'Complete' },
      { name: 'Priority-based Contact Ordering', status: 'Complete' },
      { name: 'Emergency SMS to Contacts', status: 'Complete' },
      { name: 'Offline SOS Support', status: 'Complete' },
      { name: 'Audio/Video Recording', status: 'Complete' },
      { name: 'Loud Siren Feature', status: 'Complete' },
      { name: 'Battery & Signal Monitoring', status: 'Complete' },
      { name: 'Auto-call Emergency Services', status: 'Complete' },
    ],
    link: '/sos-features',
    stats: { value: '<3s', label: 'Response Time' },
  },
  {
    title: 'AI-Powered Features',
    description: 'Intelligent threat detection and safety analysis powered by machine learning',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'from-accent-500 to-accent-600',
    bgColor: 'bg-accent-50',
    features: [
      { name: 'AI Chat Assistant', status: 'Complete' },
      { name: 'AI Vision / Image Analysis', status: 'Complete' },
      { name: 'Groq API Integration', status: 'Complete' },
      { name: 'Multiple AI Models', status: 'Complete' },
      { name: 'Speech to Text', status: 'Complete' },
      { name: 'Text to Speech', status: 'Complete' },
      { name: 'Safe Route Analysis', status: 'Complete' },
      { name: 'Safety Score Calculation', status: 'Complete' },
      { name: 'Behavior Pattern Analysis', status: 'Complete' },
      { name: 'Route Deviation Detection', status: 'Complete' },
    ],
    link: '/ai-features',
    stats: { value: '24/7', label: 'AI Monitoring' },
  },
  {
    title: 'Family Circle & Tracking',
    description: 'Real-time location sharing with your trusted family members',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: 'from-primary-500 to-primary-600',
    bgColor: 'bg-primary-50',
    features: [
      { name: 'Family Group Management', status: 'Complete' },
      { name: 'Create Family Circle', status: 'Complete' },
      { name: 'Add Family Members', status: 'Complete' },
      { name: 'Edit Relationships', status: 'Complete' },
      { name: 'Family Location Tracking', status: 'Complete' },
      { name: 'Live Location Updates', status: 'Complete' },
      { name: 'Auto-refresh Location', status: 'Complete' },
      { name: 'Family Places Management', status: 'Complete' },
      { name: 'Location History', status: 'Complete' },
      { name: 'Safe Zone Sharing', status: 'Complete' },
    ],
    link: '/family-features',
    stats: { value: '10+', label: 'Members' },
  },
  {
    title: 'Smart Location Features',
    description: 'Intelligent geofencing and location-based safety alerts',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'from-success-500 to-success-600',
    bgColor: 'bg-success-50',
    features: [
      { name: 'Geofencing / Safe Zones', status: 'Complete' },
      { name: 'Add Safe Zone Location', status: 'Complete' },
      { name: 'Safe Zone Breach Alerts', status: 'Complete' },
      { name: 'Dynamic Route Monitoring', status: 'Complete' },
      { name: 'Route Re-routing Suggestions', status: 'Complete' },
      { name: 'Darkness Reminder', status: 'Complete' },
      { name: 'Sunset Journey Alerts', status: 'Complete' },
      { name: 'Find Nearby Safe Points', status: 'Complete' },
      { name: 'Parked Car Location', status: 'Complete' },
      { name: 'AR Escape Guidance', status: 'Partial' },
    ],
    link: '/smart-location',
    stats: { value: '500m', label: 'Zone Radius' },
  },
  {
    title: 'Disguised Safety Features',
    description: 'Stealth safety tools disguised as everyday apps',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
      </svg>
    ),
    color: 'from-neutral-600 to-neutral-800',
    bgColor: 'bg-neutral-100',
    features: [
      { name: 'Fake Incoming Call', status: 'Complete' },
      { name: 'Custom Caller Name', status: 'Complete' },
      { name: 'Shake-to-Decline Call', status: 'Complete' },
      { name: 'Realistic Call UI', status: 'Complete' },
      { name: 'Call Timer', status: 'Complete' },
      { name: 'Vibration Patterns', status: 'Complete' },
      { name: 'Call History', status: 'Complete' },
      { name: 'Fake Message Alert', status: 'Complete' },
      { name: 'Fake Battery Death', status: 'Complete' },
      { name: 'Disguised App Icons', status: 'Complete' },
    ],
    link: '/disguised-features',
    stats: { value: '8+', label: 'Disguises' },
  },
  {
    title: 'Safety Resources',
    description: 'Emergency helplines, legal information, and educational content',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    features: [
      { name: 'Safety Tutorials', status: 'Complete' },
      { name: 'Tutorial Categories', status: 'Complete' },
      { name: 'Tutorial Search', status: 'Complete' },
      { name: 'Safety News', status: 'Complete' },
      { name: 'Featured News Section', status: 'Complete' },
      { name: 'News Categories', status: 'Complete' },
      { name: 'Safety Laws', status: 'Complete' },
      { name: 'Law Jurisdiction Filter', status: 'Complete' },
      { name: 'Emergency Helplines', status: 'Complete' },
      { name: 'Online Report Portals', status: 'Complete' },
    ],
    link: '/safety-resources',
    stats: { value: '6+', label: 'Helplines' },
  },
];

const additionalFeatures = [
  {
    title: 'Voice Triggers',
    desc: 'Voice keyword detection and custom emergency keywords',
    icon: '🎤',
    color: 'bg-purple-100 text-purple-600',
    link: '/sos-features'
  },
  {
    title: 'Volume Button SOS',
    desc: 'Configure volume buttons for quick SOS activation',
    icon: '🔊',
    color: 'bg-blue-100 text-blue-600',
    link: '/sos-features'
  },
  {
    title: 'Behavior Analysis',
    desc: 'AI-powered route deviation and anomaly detection',
    icon: '🧠',
    color: 'bg-accent-100 text-accent-600',
    link: '/ai-features'
  },
  {
    title: 'Sensor Features',
    desc: 'Fall detection using accelerometer and gyroscope',
    icon: '📱',
    color: 'bg-cyan-100 text-cyan-600',
    link: '/sos-features'
  },
  {
    title: 'Theme System',
    desc: 'Dark/Light mode with consistent design language',
    icon: '🎨',
    color: 'bg-pink-100 text-pink-600',
    link: '/features'
  },
  {
    title: 'Offline Support',
    desc: 'Offline alert queuing and SOS support',
    icon: '📶',
    color: 'bg-emerald-100 text-emerald-600',
    link: '/sos-features'
  },
  {
    title: 'Push Notifications',
    desc: 'Real-time alerts and notification management',
    icon: '🔔',
    color: 'bg-amber-100 text-amber-600',
    link: '/features'
  },
  {
    title: 'Privacy First',
    desc: 'End-to-end encryption and local data storage',
    icon: '🔒',
    color: 'bg-indigo-100 text-indigo-600',
    link: '/features'
  },
];

const FeaturesPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 text-white py-20 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">50+ Safety Features</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Comprehensive Protection
              <br />
              <span className="text-white/90">For Every Situation</span>
            </h1>

            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              From instant SOS alerts to AI-powered threat detection — discover all the ways
              Nirbhaya keeps you safe 24/7.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { value: '50+', label: 'Features' },
                { value: '6', label: 'Categories' },
                { value: '100%', label: 'Free' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Categories Grid */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Feature Categories
            </h2>
            <p className="text-lg text-neutral-600">
              Six powerful categories of safety features working together to protect you
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300"
              >
                {/* Header */}
                <div className={`bg-gradient-to-br ${category.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                      {category.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{category.stats.value}</div>
                      <div className="text-xs text-white/80">{category.stats.label}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <p className="text-sm text-white/90">{category.description}</p>
                </div>

                {/* Features List */}
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {category.features.slice(0, 6).map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center justify-between">
                        <span className="text-neutral-700 text-sm">{feature.name}</span>
                        {feature.status === 'Complete' ? (
                          <svg className="w-4 h-4 text-success-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <span className="text-xs text-amber-600 font-medium">In Progress</span>
                        )}
                      </li>
                    ))}
                  </ul>

                  {/* More Indicator */}
                  {category.features.length > 6 && (
                    <p className="text-sm text-neutral-500 mb-4">
                      +{category.features.length - 6} more features
                    </p>
                  )}

                  {/* CTA */}
                  <Link
                    to={category.link}
                    className="btn-primary w-full justify-center"
                  >
                    Explore {category.title.split(' ')[0]} Features
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Section */}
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
              Additional Safety Features
            </h2>
            <p className="text-lg text-neutral-600">
              Even more ways Nirbhaya keeps you protected
            </p>
          </motion.div>

          {/* Enhanced Feature Grid - 2x4 Layout with Larger Cards */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalFeatures.map((feature, index) => (
                <Link
                  key={index}
                  to={feature.link || '/features'}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
                  className="card-feature group cursor-pointer"
                >
                  {/* Icon Container with Gradient Background */}
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-5 text-3xl shadow-md group-hover:shadow-lg transition-shadow`}>
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {feature.desc}
                  </p>

                  {/* Learn More Link (appears on hover) */}
                  <div className="mt-4 flex items-center text-primary-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn more</span>
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Feature Highlights Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 md:p-10"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  And Much More...
                </h3>
                <p className="text-neutral-600 mb-6">
                  Nirbhaya comes packed with 50+ safety features designed to protect you in every situation.
                  From voice triggers to fall detection, we've thought of everything.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Offline Mode', 'Panic Button', 'Incognito Mode', 'Auto-Record', 'GPS Tracking'].map((tag, i) => (
                    <span key={i} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-neutral-700 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🔐', label: 'Encrypted' },
                  { icon: '📴', label: 'Offline Ready' },
                  { icon: '🎯', label: 'Accurate' },
                  { icon: '⚡', label: 'Fast' },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 text-center shadow-sm">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="text-sm font-medium text-neutral-700">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Banner */}
      <section className="section-padding bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Nirbhaya?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: '🛡️',
                  value: '50+',
                  label: 'Safety Features',
                  desc: 'More features than any other safety app'
                },
                {
                  icon: '🤖',
                  value: 'AI',
                  label: 'Powered Protection',
                  desc: 'Intelligent threat detection and analysis'
                },
                {
                  icon: '💯',
                  value: '100%',
                  label: 'Free Forever',
                  desc: 'No ads, no subscriptions, no hidden costs'
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-4xl font-bold mb-2">{item.value}</div>
                  <div className="text-lg font-semibold mb-2">{item.label}</div>
                  <p className="text-neutral-400 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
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
              How We Compare
            </h2>
            <p className="text-lg text-neutral-600">
              See how Nirbhaya stacks up against other safety apps
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-4 px-6 text-neutral-600 font-semibold">Features</th>
                  <th className="text-center py-4 px-6 text-primary-600 font-bold text-lg">Nirbhaya</th>
                  <th className="text-center py-4 px-6 text-neutral-400 font-semibold">Other Apps</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'SOS Emergency', nirbhaya: true, other: true },
                  { feature: 'Family Circle Tracking', nirbhaya: true, other: true },
                  { feature: 'AI Safety Features', nirbhaya: true, other: false },
                  { feature: 'Disguised Mode', nirbhaya: true, other: false },
                  { feature: 'Offline SOS', nirbhaya: true, other: false },
                  { feature: 'Fake Call Feature', nirbhaya: true, other: false },
                  { feature: '100% Free', nirbhaya: true, other: false },
                  { feature: 'Safety Resources', nirbhaya: true, other: false },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                    <td className="py-4 px-6 text-neutral-700">{row.feature}</td>
                    <td className="py-4 px-6 text-center">
                      {row.nirbhaya ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-success-100 text-success-600 rounded-full">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-neutral-100 text-neutral-400 rounded-full">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {row.other ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-success-100 text-success-600 rounded-full">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-neutral-100 text-neutral-400 rounded-full">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-600 to-primary-500 rounded-4xl p-8 md:p-16 text-white text-center shadow-glow-primary"
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Experience All 50+ Features?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Download Nirbhaya today and join 100,000+ women who trust us with their safety.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-lg font-bold">App Store</div>
                  </div>
                </a>

                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L3.84,2.15C3.84,2.15 6.05,2.66 6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-lg font-bold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
