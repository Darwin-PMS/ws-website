import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const sections = [
  {
    title: '1. Introduction',
    content: 'At Nirbhaya, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use the Nirbhaya mobile application and our services.'
  },
  {
    title: '2. Information We Collect',
    content: 'We collect the following types of information:\n\n• Personal Information: Name, email address, phone number, and profile information you provide\n• Location Data: GPS coordinates for real-time tracking and safe zone features\n• Emergency Contacts: Information about contacts you add for emergency situations\n• Device Information: Device type, operating system, and unique device identifiers\n• Usage Data: How you interact with the app, features used, and preferences'
  },
  {
    title: '3. How We Use Your Information',
    content: 'We use your information to:\n\n• Provide emergency SOS services and alert your emergency contacts\n• Enable family circle location sharing\n• Offer AI-powered safety features and recommendations\n• Improve and personalize your experience\n• Send important safety alerts and notifications\n• Comply with legal obligations'
  },
  {
    title: '4. Data Sharing & Disclosure',
    content: 'We may share your information in the following circumstances:\n\n• With emergency contacts when you trigger SOS\n• With family members in your trusted circle\n• With law enforcement when required by law\n• With service providers who assist us in operating the app\n\nWe never sell your personal data to third parties.'
  },
  {
    title: '5. Data Security',
    content: 'We implement industry-standard security measures to protect your data:\n\n• End-to-end encryption for all communications\n• Secure data storage on your device\n• Regular security audits and updates\n• Biometric authentication options\n• Local processing of sensitive data'
  },
  {
    title: '6. Your Rights',
    content: 'You have the right to:\n\n• Access your personal data\n• Correct inaccurate data\n• Delete your account and data\n• Export your data\n• Opt-out of non-essential data collection\n• Control location sharing settings'
  },
  {
    title: '7. Children\'s Privacy',
    content: 'Nirbhaya is designed for adults (18+) and guardians using the app for family safety. We do not knowingly collect information from children under 13 without parental consent.'
  },
  {
    title: '8. Changes to This Policy',
    content: 'We may update this Privacy Policy from time to time. We will notify you of any material changes through the app or email. Your continued use of Nirbhaya after such changes constitutes acceptance of the new policy.'
  },
  {
    title: '9. Contact Us',
    content: 'If you have questions or concerns about this Privacy Policy, please contact us:\n\nEmail: privacy@nirbhaya.app\nAddress: New Delhi, India'
  }
];

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 text-white py-20 lg:py-32 overflow-hidden">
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-white/90">
              Your privacy is our priority. Learn how we protect your data.
            </p>
            <p className="text-sm text-white/70 mt-4">Last Updated: March 2026</p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">{section.title}</h2>
                <div className="text-neutral-600 leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Questions?</h2>
            <p className="text-neutral-600 mb-6">If you have any questions about our Privacy Policy, please contact our support team.</p>
            <Link to="/contact" className="btn-primary">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
