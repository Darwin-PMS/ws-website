import { motion } from 'framer-motion';

const StepCard = ({ step, index, isLast }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, margin: '-50px' }}
      className="relative"
    >
      <div className={`flex flex-col lg:flex-row ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
        {/* Visual Side */}
        <div className="flex-1 w-full">
          <div className="relative">
            {/* Step Number Badge */}
            <div className="absolute -top-4 left-6 z-10">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">{step.number}</span>
              </div>
            </div>

            {/* Card Visual */}
            <div className={`card-feature p-8 ${step.cardBg || 'bg-gradient-to-br from-primary-500 to-primary-600'} text-white`}>
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-6">
                <div className="text-white scale-125">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{step.visualTitle || step.title}</h3>
              <p className="text-white/80">{step.visualDescription || step.description}</p>
            </div>
          </div>
        </div>

        {/* Connector Line (Desktop) */}
        {!isLast && (
          <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-primary-300 to-primary-500" />
        )}

        {/* Content Side */}
        <div className="flex-1 w-full">
          <div className="lg:px-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-4">
              {step.title}
            </h3>
            <p className="text-lg text-neutral-600 leading-relaxed mb-6">
              {step.description}
            </p>
            
            {step.details && (
              <ul className="space-y-3">
                {step.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-neutral-700">{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HowItWorksSection = ({ steps, title, subtitle }) => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-24"
        >
          <span className="inline-block px-4 py-2 bg-success-100 text-success-700 rounded-full text-sm font-semibold mb-4">
            {title || 'How It Works'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            {subtitle || 'Get Protected in Minutes'}
          </h2>
          <p className="text-lg text-neutral-600">
            Simple setup, powerful protection. Start your safety journey today.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-12 lg:space-y-16">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { StepCard, HowItWorksSection };
