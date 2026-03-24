import { motion } from 'framer-motion';

const FeatureCard = ({ feature, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="card-feature group"
    >
      {/* Icon Container */}
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${feature.iconBg || 'bg-gradient-to-br from-primary-500 to-primary-600'}`}>
        <div className="text-white">
          {feature.icon}
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
        {feature.title}
      </h3>
      
      <p className="text-neutral-600 leading-relaxed mb-4">
        {feature.description}
      </p>

      {/* Feature Tags */}
      {feature.tags && (
        <div className="flex flex-wrap gap-2 mt-4">
          {feature.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-medium px-3 py-1 bg-neutral-100 text-neutral-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Learn More Link */}
      {feature.link && (
        <motion.a
          href={feature.link}
          className="inline-flex items-center text-primary-600 font-semibold mt-4 group/link"
          whileHover={{ x: 4 }}
        >
          <span>Learn more</span>
          <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.a>
      )}
    </motion.div>
  );
};

const FeaturesSection = ({ features, title, subtitle }) => {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            {title || 'Features'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            {subtitle || 'Comprehensive Safety Features'}
          </h2>
          <p className="text-lg text-neutral-600">
            Built with 50+ intelligent features to protect you in every situation
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export { FeatureCard, FeaturesSection };
