import { motion } from 'framer-motion';
import { useState } from 'react';

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className="card-feature"
    >
      {/* Rating Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-neutral-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-neutral-700 leading-relaxed mb-6 italic">
        "{testimonial.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-bold text-lg">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-neutral-900">{testimonial.author}</p>
          <p className="text-sm text-neutral-500">{testimonial.role}</p>
        </div>
      </div>

      {/* Verified Badge */}
      {testimonial.verified && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-neutral-100">
          <svg className="w-4 h-4 text-success-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-xs text-neutral-500">Verified User</span>
        </div>
      )}
    </motion.div>
  );
};

const TestimonialsSection = ({ testimonials, title, subtitle }) => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
            {title || 'Testimonials'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            {subtitle || 'Trusted by Women Everywhere'}
          </h2>
          <p className="text-lg text-neutral-600">
            Real stories from real users who feel safer with Nirbhaya
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const UseCaseSection = () => {
  const [activeScenario, setActiveScenario] = useState(0);

  const scenarios = [
    {
      title: 'Late Night Travel',
      icon: '🌙',
      problem: 'Walking alone after dark',
      solution: 'Nirbhaya tracks your route in real-time and alerts family if you deviate from safe paths.',
      features: ['Live location sharing', 'Route safety scoring', 'Auto-alerts on deviation'],
    },
    {
      title: 'Uncomfortable Situation',
      icon: '😰',
      problem: 'Feeling unsafe in public',
      solution: 'Trigger a fake call to escape awkward encounters with realistic incoming call UI.',
      features: ['Fake incoming calls', 'Custom caller name', 'Shake to decline'],
    },
    {
      title: 'Emergency Response',
      icon: '🚨',
      problem: 'Immediate danger situation',
      solution: 'One-tap SOS sends your location to emergency contacts and starts recording evidence.',
      features: ['Instant alerts', 'Audio/video recording', 'Emergency services call'],
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-emergency-100 text-emergency-700 rounded-full text-sm font-semibold mb-4">
            Real-Life Scenarios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Safety That Adapts to Your Life
          </h2>
          <p className="text-lg text-neutral-600">
            See how Nirbhaya protects you in everyday situations
          </p>
        </motion.div>

        {/* Scenario Tabs */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Tab Buttons */}
          <div className="space-y-4">
            {scenarios.map((scenario, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveScenario(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                  activeScenario === index
                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{scenario.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg">{scenario.title}</h3>
                    <p className={`text-sm ${activeScenario === index ? 'text-white/80' : 'text-neutral-500'}`}>
                      {scenario.problem}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Content Panel */}
          <motion.div
            key={activeScenario}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="card-feature bg-gradient-to-br from-neutral-900 to-neutral-800 text-white"
          >
            <div className="text-5xl mb-6">{scenarios[activeScenario].icon}</div>
            <h3 className="text-2xl font-bold mb-4">{scenarios[activeScenario].title}</h3>
            <p className="text-neutral-300 mb-6 leading-relaxed">
              {scenarios[activeScenario].solution}
            </p>
            <div className="space-y-3">
              {scenarios[activeScenario].features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-success-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-neutral-200">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export { TestimonialCard, TestimonialsSection, UseCaseSection };
