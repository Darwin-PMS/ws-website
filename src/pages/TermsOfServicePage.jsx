import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: 'By downloading, installing, or using the Nirbhaya mobile application, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.'
  },
  {
    title: '2. Description of Service',
    content: 'Nirbhaya is a comprehensive women\'s safety application that provides:\n\n• Emergency SOS alerts and location sharing\n• Family circle tracking and monitoring\n• AI-powered safety features\n• Disguised safety tools\n• Safety resources and emergency helplines\n\nThe service is provided free of charge to help ensure women\'s safety.'
  },
  {
    title: '3. User Responsibilities',
    content: 'As a user of Nirbhaya, you agree to:\n\n• Provide accurate and complete information\n• Maintain the security of your account\n• Not misuse or attempt to manipulate the app\n• Not use the app for any illegal purpose\n• Add only legitimate emergency contacts\n• Respect other users\' privacy and safety'
  },
  {
    title: '4. Emergency Services',
    content: 'Important Notice:\n\nNirbhaya is NOT a substitute for emergency services. In case of immediate danger, always contact local emergency services (100, 112, 108) directly. While we strive to provide accurate location information, we cannot guarantee the precision or timeliness of emergency responses.'
  },
  {
    title: '5. Location Sharing',
    content: 'By using Nirbhaya\'s location features, you understand that:\n\n• Your location will be shared with your designated emergency contacts\n• Location data is transmitted in real-time during active tracking\n• You can disable location sharing at any time through app settings\n• Family circle members will be able to see your location based on your privacy settings'
  },
  {
    title: '6. Intellectual Property',
    content: 'All content, features, and functionality of Nirbhaya are owned by us and are protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of our app without our prior written consent.'
  },
  {
    title: '7. Disclaimers',
    content: 'Nirbhaya is provided "as is" without warranties of any kind, either express or implied. We do not guarantee that:\n\n• The app will always be available or uninterrupted\n• The app will meet your specific requirements\n• The app will be completely secure or error-free\n• The app will prevent all safety incidents\n\nUsers should exercise their own judgment and take standard safety precautions.'
  },
  {
    title: '8. Limitation of Liability',
    content: 'To the maximum extent permitted by law, Nirbhaya shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the app. This includes, but is not limited to, damages for loss of data, profits, or personal safety incidents.'
  },
  {
    title: '9. Privacy & Data',
    content: 'Your privacy is important to us. Please refer to our Privacy Policy for detailed information about how we collect, use, and protect your personal data. By using Nirbhaya, you consent to the collection and use of information as described in the Privacy Policy.'
  },
  {
    title: '10. Modifications to Service',
    content: 'We reserve the right to modify, suspend, or discontinue any part of Nirbhaya at any time. We will provide reasonable notice of any significant changes to the service.'
  },
  {
    title: '11. Termination',
    content: 'We may terminate or suspend your access to Nirbhaya immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or the service.'
  },
  {
    title: '12. Governing Law',
    content: 'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in New Delhi, India.'
  },
  {
    title: '13. Contact Information',
    content: 'For questions about these Terms of Service, please contact us:\n\nEmail: legal@nirbhaya.app\nAddress: New Delhi, India'
  }
];

const TermsOfServicePage = () => {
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
              Terms of Service
            </h1>
            <p className="text-xl text-white/90">
              Please read our terms carefully before using Nirbhaya.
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
            <p className="text-neutral-600 mb-6">If you have any questions about our Terms of Service, please contact our support team.</p>
            <Link to="/contact" className="btn-primary">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfServicePage;
