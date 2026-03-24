import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import { FeaturesSection } from '../components/FeatureCard';
import { HowItWorksSection } from '../components/StepCard';
import { TestimonialsSection, UseCaseSection } from '../components/TestimonialCard';
import DownloadSection from '../components/DownloadSection';

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: 'SOS Emergency Alert',
    description: 'One-tap emergency alert with instant location sharing to trusted contacts and emergency services.',
    tags: ['One-Tap', 'GPS Location', 'Auto-Call'],
    link: '/sos-features',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Family Circle Tracking',
    description: 'Real-time location sharing with family members. Know your loved ones are safe, always.',
    tags: ['Live Tracking', 'Safe Zones', 'Alerts'],
    link: '/family-features',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'AI-Powered Safety',
    description: 'Smart behavior analysis, route safety scoring, and anomaly detection powered by advanced AI.',
    tags: ['AI Analysis', 'Route Safety', 'Smart Alerts'],
    link: '/ai-features',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Smart Location',
    description: 'Geofencing, safe zone alerts, and AR-powered escape guidance when you need it most.',
    tags: ['Geofencing', 'Safe Zones', 'AR Guidance'],
    link: '/smart-location',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
      </svg>
    ),
    title: 'Disguised Features',
    description: 'Stealth safety features disguised as everyday apps. Your secret safety companion.',
    tags: ['Fake Calls', 'Hidden Mode', 'Privacy'],
    link: '/disguised-features',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Safety Resources',
    description: 'Access emergency helplines, safety laws, and educational resources at your fingertips.',
    tags: ['Helplines', 'Legal Info', 'Tutorials'],
    link: '/safety-resources',
  },
];

const steps = [
  {
    number: '01',
    title: 'Download & Install',
    description: 'Get Nirbhaya from the App Store or Google Play. Installation takes less than 2 minutes.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    visualTitle: 'Free Download',
    visualDescription: 'Available on iOS & Android',
  },
  {
    number: '02',
    title: 'Set Up Your Safety Profile',
    description: 'Create your account and add trusted emergency contacts – family, friends, or colleagues.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    visualTitle: 'Add Contacts',
    visualDescription: 'Up to 5 emergency contacts',
  },
  {
    number: '03',
    title: 'Enable Location Services',
    description: 'Allow location access for real-time tracking and accurate emergency response.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visualTitle: 'Live Tracking',
    visualDescription: 'GPS precision location',
  },
  {
    number: '04',
    title: 'Customize Safety Settings',
    description: 'Configure SOS triggers, safe zones, and alert preferences based on your lifestyle.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    visualTitle: 'Your Preferences',
    visualDescription: 'Fully customizable',
  },
  {
    number: '05',
    title: "You're Protected",
    description: 'You\'re now ready. In any emergency, tap SOS or use voice commands for instant help.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    visualTitle: 'Always Protected',
    visualDescription: '24/7 Safety Coverage',
    cardBg: 'bg-gradient-to-br from-success-500 to-success-600',
  },
];

const testimonials = [
  {
    rating: 5,
    text: "Nirbhaya gave me the confidence to travel alone. The live tracking feature means my parents always know I'm safe. It's like having a guardian angel in my pocket.",
    author: 'Priya Sharma',
    role: 'College Student, Mumbai',
    verified: true,
  },
  {
    rating: 5,
    text: "The fake call feature literally saved me from an uncomfortable situation. I can't believe how realistic it felt. This app is a must-have for every woman.",
    author: 'Ananya Reddy',
    role: 'Software Engineer, Bangalore',
    verified: true,
  },
  {
    rating: 5,
    text: "As a working professional who often travels late, Nirbhaya is my safety net. The SOS feature is incredibly fast and the family tracking gives us all peace of mind.",
    author: 'Meera Patel',
    role: 'Marketing Manager, Delhi',
    verified: true,
  },
];

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection
        features={features}
        title="50+ Safety Features"
        subtitle="Comprehensive Protection for Every Situation"
      />

      {/* How It Works Section */}
      <HowItWorksSection
        steps={steps}
        title="Simple Setup"
        subtitle="Get Protected in 5 Easy Steps"
      />

      {/* Use Case Section */}
      <UseCaseSection />

      {/* Testimonials Section */}
      <TestimonialsSection
        testimonials={testimonials}
        title="Success Stories"
        subtitle="Trusted by Women Across India"
      />

      {/* CTA Section - Emergency Info */}
      <section className="section-padding bg-gradient-to-br from-emergency-50 via-white to-primary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-emergency-600 to-emergency-700 rounded-4xl p-8 md:p-12 text-white text-center shadow-glow-emergency"
          >
            <div className="max-w-4xl mx-auto">
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Emergency? We're Here 24/7
              </h2>
              <p className="text-lg text-white/90 mb-8">
                In case of immediate danger, use the SOS button or call these helplines:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {[
                  { name: 'Women Helpline', number: '181' },
                  { name: 'Police', number: '100' },
                  { name: 'Ambulance', number: '108' },
                  { name: 'Disaster Mgmt', number: '104' },
                  { name: 'Railway Police', number: '139' },
                  { name: 'Child Helpline', number: '1098' },
                ].map((contact, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur rounded-xl p-4">
                    <div className="text-2xl font-bold">{contact.number}</div>
                    <div className="text-sm text-white/80">{contact.name}</div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary bg-white text-emergency-600 hover:bg-neutral-100">
                Learn More About Safety
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download Section */}
      <DownloadSection />
    </div>
  );
};

export default HomePage;
