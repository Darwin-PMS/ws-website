import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ContactInfo = [
  {
    icon: '📧',
    title: 'Email Support',
    description: 'Get help via email within 24 hours',
    contact: 'support@nirbhaya.app',
    color: 'bg-primary-100 text-primary-600',
    link: 'mailto:support@nirbhaya.app',
  },
  {
    icon: '📞',
    title: 'Emergency Helplines',
    description: '24/7 emergency support numbers',
    contact: '181 - Women Helpline',
    color: 'bg-emergency-100 text-emergency-600',
    link: 'tel:181',
    urgent: true,
  },
  {
    icon: '💬',
    title: 'Live Chat',
    description: 'Chat with our support team',
    contact: 'Start conversation',
    color: 'bg-success-100 text-success-600',
    link: '#',
    comingSoon: true,
  },
  {
    icon: '📍',
    title: 'Headquarters',
    description: 'Visit our office',
    contact: 'New Delhi, India',
    color: 'bg-accent-100 text-accent-600',
    link: '#',
  },
];

const faqItems = [
  {
    question: 'Is Nirbhaya really free to use?',
    answer: 'Yes! Nirbhaya is 100% free with no ads, no subscriptions, and no hidden costs. We believe safety should be accessible to everyone.',
  },
  {
    question: 'How does the SOS feature work?',
    answer: 'When you activate SOS, the app instantly sends your precise location to all your emergency contacts via SMS and push notifications. It also starts recording audio/video evidence and can automatically call emergency services if configured.',
  },
  {
    question: 'Can I use Nirbhaya without internet?',
    answer: 'Yes! Our offline SOS feature works even without internet by sending SMS messages. Your location is cached and sent when connectivity is restored.',
  },
  {
    question: 'Is my data private and secure?',
    answer: 'Absolutely. Your data is encrypted end-to-end and stored locally on your device. We never sell your data to third parties. Your privacy is our priority.',
  },
  {
    question: 'How do I add emergency contacts?',
    answer: 'Go to Settings > Emergency Contacts in the app. You can add up to 10 trusted contacts who will receive your SOS alerts. You can set priority order for alert delivery.',
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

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
              <span className="text-sm font-medium">We're Here to Help</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get in Touch
            </h1>

            <p className="text-xl text-white/90 leading-relaxed">
              Have questions about Nirbhaya? Need help with setup? Our team is here to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="section-padding bg-gradient-to-br from-emergency-50 via-white to-primary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-emergency-600 to-emergency-700 rounded-4xl p-8 md:p-12 text-white"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold">Emergency?</h2>
                </div>
                <p className="text-lg text-white/90 mb-4">
                  If you're in immediate danger, use the SOS button in the app or call these helplines:
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:181" className="px-6 py-3 bg-white text-emergency-600 font-bold rounded-full hover:bg-neutral-100 transition-colors">
                    📞 181 - Women Helpline
                  </a>
                  <a href="tel:112" className="px-6 py-3 bg-white/20 backdrop-blur text-white font-bold rounded-full hover:bg-white/30 transition-colors">
                    📞 112 - Emergency
                  </a>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/10 backdrop-blur rounded-3xl p-6">
                  <div className="text-center">
                    <div className="text-6xl mb-2">🚨</div>
                    <div className="text-sm text-white/80">SOS button always available</div>
                    <div className="text-xs text-white/60 mt-1">Bottom right corner of every page</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Options */}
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
              Contact Options
            </h2>
            <p className="text-lg text-neutral-600">
              Choose the best way to reach us
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ContactInfo.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="card-feature block"
              >
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-4 text-2xl`}>
                  {item.icon}
                </div>
                {item.urgent && (
                  <span className="inline-block px-3 py-1 bg-emergency-100 text-emergency-700 text-xs font-bold rounded-full mb-3">
                    URGENT
                  </span>
                )}
                {item.comingSoon && (
                  <span className="inline-block px-3 py-1 bg-neutral-100 text-neutral-600 text-xs font-bold rounded-full mb-3">
                    COMING SOON
                  </span>
                )}
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600 text-sm mb-3">{item.description}</p>
                <p className="text-primary-600 font-semibold text-sm">{item.contact}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="card-feature p-8">
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Send us a message</h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-success-50 border border-success-200 rounded-2xl p-8 text-center"
                  >
                    <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-success-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-success-800 mb-2">Message Sent!</h3>
                    <p className="text-success-600">We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Name</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Subject</label>
                      <select
                        className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="support">App Support</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="media">Media Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Message</label>
                      <textarea
                        rows={5}
                        className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary w-full justify-center"
                    >
                      Send Message
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* App Support Card */}
              <div className="card-feature p-6">
                <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📱</span>
                  App Support
                </h3>
                <p className="text-neutral-600 text-sm mb-4">Technical support and app-related queries</p>
                <a href="mailto:support@nirbhaya.app" className="flex items-center gap-3 text-primary-600 hover:text-primary-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">support@nirbhaya.app</span>
                </a>
                <p className="text-neutral-500 text-sm mt-2">Response within 24 hours</p>
              </div>

              {/* Download Card */}
              <div className="card-feature p-6 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">📥</span>
                  Download the App
                </h3>
                <p className="text-neutral-300 text-sm mb-4">Get Nirbhaya on your device</p>
                <div className="flex flex-col gap-3">
                  <a href="#" className="flex items-center gap-3 px-4 py-3 bg-white text-neutral-900 rounded-xl font-semibold hover:bg-neutral-100 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    <div>
                      <div className="text-xs">Download on the</div>
                      <div className="text-sm font-bold">App Store</div>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-3 bg-white text-neutral-900 rounded-xl font-semibold hover:bg-neutral-100 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L3.84,2.15C3.84,2.15 6.05,2.66 6.05,2.66Z" />
                    </svg>
                    <div>
                      <div className="text-xs">Get it on</div>
                      <div className="text-sm font-bold">Google Play</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Response Time Card */}
              <div className="card-feature p-6 bg-gradient-to-br from-primary-50 to-accent-50">
                <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⏱️</span>
                  Response Times
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600 text-sm">Email Support</span>
                    <span className="font-semibold text-neutral-900">&lt; 24 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600 text-sm">Emergency</span>
                    <span className="font-semibold text-emergency-600">Instant</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600 text-sm">Live Chat</span>
                    <span className="font-semibold text-neutral-400">Coming Soon</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-neutral-600">
              Quick answers to common questions
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-neutral-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-semibold text-neutral-900 text-left">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-neutral-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-6 py-4 bg-neutral-50 border-t border-neutral-200"
                  >
                    <p className="text-neutral-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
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
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Download Nirbhaya and take control of your safety today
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

export default ContactPage;
