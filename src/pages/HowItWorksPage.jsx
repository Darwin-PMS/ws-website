import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    title: 'Download & Install',
    description: 'Get Nirbhaya from the App Store or Google Play. Installation takes less than 2 minutes and is completely free.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    visualTitle: 'Free Download',
    visualDescription: 'Available on iOS & Android',
    color: 'from-primary-500 to-primary-600',
  },
  {
    number: '02',
    title: 'Create Your Account',
    description: 'Sign up with your email or phone number. Set up your profile and privacy preferences in under a minute.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    visualTitle: 'Quick Setup',
    visualDescription: 'Email or phone signup',
    color: 'from-accent-500 to-accent-600',
  },
  {
    number: '03',
    title: 'Add Emergency Contacts',
    description: 'Add up to 10 trusted family members and friends who will receive your SOS alerts in case of emergency.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    visualTitle: 'Trusted Contacts',
    visualDescription: 'Up to 10 emergency contacts',
    color: 'from-success-500 to-success-600',
  },
  {
    number: '04',
    title: 'Enable Location Services',
    description: 'Allow location access for real-time tracking and accurate emergency response. Your privacy is always protected.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visualTitle: 'GPS Location',
    visualDescription: 'Precise location tracking',
    color: 'from-primary-500 to-primary-600',
  },
  {
    number: '05',
    title: 'Customize Safety Settings',
    description: 'Configure SOS triggers, safe zones, and alert preferences based on your lifestyle and daily routine.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visualTitle: 'Your Preferences',
    visualDescription: 'Fully customizable',
    color: 'from-accent-500 to-accent-600',
  },
  {
    number: '06',
    title: "You're Protected",
    description: 'You\'re now ready! In any emergency, tap the SOS button or use voice commands for instant help.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    visualTitle: 'Always Protected',
    visualDescription: '24/7 Safety Coverage',
    color: 'from-success-500 to-success-600',
    cardBg: 'bg-gradient-to-br from-success-500 to-success-600',
  },
];

const triggers = [
  { name: 'One-Tap SOS Button', icon: '👆', desc: 'Press and hold for 3 seconds' },
  { name: 'Voice Keywords', icon: '🎤', desc: 'Say "Help" or custom keyword' },
  { name: 'Volume Button Press', icon: '🔊', desc: 'Press volume button 5 times' },
  { name: 'Shake Device', icon: '📱', desc: 'Shake phone vigorously' },
  { name: 'Power Button Press', icon: '⚡', desc: 'Press power button 5 times' },
];

const sosFlow = [
  {
    step: '01',
    title: 'SOS Activated',
    description: 'You trigger SOS via button, voice, or gesture',
    icon: '🔴',
  },
  {
    step: '02',
    title: 'Alerts Sent',
    description: 'Emergency SMS with location sent to all contacts',
    icon: '📨',
  },
  {
    step: '03',
    title: 'Recording Starts',
    description: 'Audio/video evidence captured automatically',
    icon: '🎥',
  },
  {
    step: '04',
    title: 'Live Tracking',
    description: 'Real-time location updates sent every 30 seconds',
    icon: '📍',
  },
  {
    step: '05',
    title: 'Siren Activates',
    description: 'Loud alarm to draw attention and deter threats',
    icon: '🔊',
  },
  {
    step: '06',
    title: 'Emergency Call',
    description: 'Auto-call emergency services if configured',
    icon: '📞',
  },
];

const HowItWorksPage = () => {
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
            className="text-center max-w-3xl mx-auto"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full mb-6">
              <span className="text-sm font-medium">Simple Setup</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get Protected in
              <br />
              <span className="text-white/90">6 Easy Steps</span>
            </h1>

            <p className="text-xl text-white/90 leading-relaxed">
              Nirbhaya makes safety accessible to everyone. Set up your personal safety
              network in under 5 minutes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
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
              Setup Process
            </h2>
            <p className="text-lg text-neutral-600">
              From download to protection in minutes
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="relative mb-12 last:mb-0"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-10 top-20 w-0.5 h-full bg-gradient-to-b from-primary-300 to-primary-500 hidden lg:block" />
                )}

                <div className={`flex flex-col lg:flex-row ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
                  {/* Visual Side */}
                  <div className="flex-1 w-full">
                    <div className={`card-feature p-8 bg-gradient-to-br ${step.color} text-white`}>
                      <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                        <div className="text-white scale-125">{step.icon}</div>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{step.visualTitle}</h3>
                      <p className="text-white/90">{step.visualDescription}</p>
                    </div>
                  </div>

                  {/* Step Number (Center) */}
                  <div className="hidden lg:flex w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-500 rounded-full items-center justify-center shadow-lg flex-shrink-0 z-10">
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>

                  {/* Content Side */}
                  <div className="flex-1 w-full">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">{step.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOS Triggers Section */}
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
              Multiple SOS Triggers
            </h2>
            <p className="text-lg text-neutral-600">
              Activate emergency alerts using various methods - choose what works best for you
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {triggers.map((trigger, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="card-feature text-center"
              >
                <div className="text-4xl mb-3">{trigger.icon}</div>
                <h3 className="font-bold text-neutral-900 text-sm mb-1">{trigger.name}</h3>
                <p className="text-neutral-500 text-xs">{trigger.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOS Flow Section */}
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
              What Happens When You Trigger SOS?
            </h2>
            <p className="text-lg text-neutral-600">
              Six automatic actions that work together to keep you safe
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-4xl p-8 md:p-12 text-white">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sosFlow.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white/10 backdrop-blur rounded-2xl p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-sm font-bold text-white/60">Step {item.step}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/70">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Nirbhaya?
            </h2>
            <p className="text-lg text-neutral-600">
              Trusted by thousands of women across India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: '50+', label: 'Safety Features', icon: '🛡️' },
              { value: '<3s', label: 'SOS Response', icon: '⚡' },
              { value: '100K+', label: 'Active Users', icon: '👥' },
              { value: '24/7', label: 'Support', icon: '💬' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-neutral-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-500 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Using Nirbhaya Today
            </h2>
            <p className="text-xl text-white/90 mb-8">
              It's free, it's easy, and it could save your life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
                Download Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/features" className="inline-flex items-center justify-center px-8 py-4 bg-white/20 backdrop-blur text-white font-bold rounded-2xl border-2 border-white/30 hover:bg-white/30 transition-all duration-300">
                View All Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
