import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const sosFeatures = [
  {
    title: 'One-Tap SOS Activation',
    description: 'Instant emergency alert with a single tap. No fumbling with complicated menus when seconds count.',
    icon: '👆',
    color: 'bg-emergency-100 text-emergency-600',
  },
  {
    title: 'Live Location Tracking',
    description: 'Your precise GPS coordinates are shared with emergency contacts in real-time during SOS.',
    icon: '📍',
    color: 'bg-primary-100 text-primary-600',
  },
  {
    title: 'Emergency Contacts',
    description: 'Add up to 10 trusted contacts with priority ordering for alert delivery.',
    icon: '👥',
    color: 'bg-success-100 text-success-600',
  },
  {
    title: 'Audio/Video Recording',
    description: 'Automatic evidence capture when SOS is activated. Recordings are saved securely.',
    icon: '🎥',
    color: 'bg-accent-100 text-accent-600',
  },
  {
    title: 'Loud Siren',
    description: 'Activate a loud siren to draw attention and deter potential threats.',
    icon: '📢',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Offline SOS Support',
    description: 'SOS works even without internet connection using SMS and offline capabilities.',
    icon: '📶',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    title: 'Battery Monitoring',
    description: 'System monitors battery level and warns contacts if device is about to die.',
    icon: '🔋',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    title: 'Auto Emergency Call',
    description: 'Option to automatically call emergency services (112/911) during SOS.',
    icon: '📞',
    color: 'bg-indigo-100 text-indigo-600',
  },
];

const sosSteps = [
  {
    step: '01',
    title: 'Press & Hold',
    desc: 'Hold SOS button for 3 seconds',
    icon: '👆'
  },
  {
    step: '02',
    title: 'Alerts Sent',
    desc: 'Emergency SMS with location to contacts',
    icon: '📨'
  },
  {
    step: '03',
    title: 'Recording Starts',
    desc: 'Audio/video evidence captured automatically',
    icon: '🎥'
  },
  {
    step: '04',
    title: 'Live Tracking',
    desc: 'Real-time location updates to contacts',
    icon: '📍'
  },
  {
    step: '05',
    title: 'Siren Activates',
    desc: 'Loud alarm to draw attention',
    icon: '🔊'
  },
];

const SOSFeaturesPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emergency-600 via-emergency-500 to-emergency-700 text-white py-20 lg:py-32 overflow-hidden">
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
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Emergency Response</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                SOS Emergency
                <br />
                <span className="text-white/90">When Seconds Count</span>
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                One tap sends instant alerts to all your emergency contacts with your
                precise location. Because in an emergency, every second matters.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '<3s', label: 'Response Time' },
                  { value: '10', label: 'Contacts' },
                  { value: '100%', label: 'Offline Ready' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                    <div className="text-sm text-white/80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SOS Button Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-white rounded-full blur-3xl opacity-20 animate-pulse" />

                {/* SOS Button */}
                <div className="relative w-64 h-64 bg-gradient-to-br from-white to-white/80 rounded-full flex items-center justify-center shadow-2xl">
                  <div className="text-center">
                    <div className="text-6xl font-black text-emergency-600 mb-2">SOS</div>
                    <div className="text-sm text-neutral-600 font-medium">Press & Hold 3s</div>
                  </div>
                </div>

                {/* Pulsing Rings */}
                <div className="absolute inset-0 border-4 border-white/30 rounded-full animate-ping" />
                <div className="absolute inset-4 border-4 border-white/20 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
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
              Complete SOS Feature Set
            </h2>
            <p className="text-lg text-neutral-600">
              Everything you need for emergency situations, all in one place
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sosFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="card-feature"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-4 text-2xl`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How SOS Works Section */}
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
              How SOS Works
            </h2>
            <p className="text-lg text-neutral-600">
              Five simple steps that could save your life
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {sosSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className={`flex items-center gap-6 mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-emergency-500 to-emergency-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                  <div className="text-sm font-bold text-emergency-600 mb-1">Step {step.step}</div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">{step.title}</h3>
                  <p className="text-neutral-600">{step.desc}</p>
                </div>

                {/* Connector */}
                {index < sosSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-0.5 bg-gradient-to-r from-emergency-300 to-emergency-500" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Info Banner */}
      <section className="section-padding bg-gradient-to-br from-emergency-50 via-white to-primary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-emergency-600 to-emergency-700 rounded-4xl p-8 md:p-12 text-white text-center"
          >
            <div className="max-w-3xl mx-auto">
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Emergency? We're Here 24/7
              </h2>
              <p className="text-xl text-white/90 mb-8">
                In case of immediate danger, use the SOS button or call these helplines:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {[
                  { name: 'Women Helpline', number: '181' },
                  { name: 'Police', number: '100' },
                  { name: 'Ambulance', number: '108' },
                  { name: 'National Emergency', number: '112' },
                  { name: 'Women in Distress', number: '1091' },
                  { name: 'Child Helpline', number: '1098' },
                ].map((contact, index) => (
                  <a
                    key={index}
                    href={`tel:${contact.number}`}
                    className="bg-white/10 backdrop-blur rounded-xl p-4 hover:bg-white/20 transition-colors"
                  >
                    <div className="text-2xl font-bold">{contact.number}</div>
                    <div className="text-sm text-white/80">{contact.name}</div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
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
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Stay Safe with Nirbhaya
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Download now and have peace of mind knowing help is always one tap away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Download App
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/features" className="btn-secondary">
                View All Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SOSFeaturesPage;
