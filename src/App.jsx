import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';
import SOSFeaturesPage from './pages/SOSFeaturesPage';
import AIFeaturesPage from './pages/AIFeaturesPage';
import FamilyFeaturesPage from './pages/FamilyFeaturesPage';
import SmartLocationPage from './pages/SmartLocationPage';
import DisguisedFeaturesPage from './pages/DisguisedFeaturesPage';
import SafetyResourcesPage from './pages/SafetyResourcesPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/sos-features" element={<SOSFeaturesPage />} />
            <Route path="/ai-features" element={<AIFeaturesPage />} />
            <Route path="/family-features" element={<FamilyFeaturesPage />} />
            <Route path="/smart-location" element={<SmartLocationPage />} />
            <Route path="/disguised-features" element={<DisguisedFeaturesPage />} />
            <Route path="/safety-resources" element={<SafetyResourcesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
