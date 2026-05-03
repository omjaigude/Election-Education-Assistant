import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import HowItWorks from './components/HowItWorks';
import RegistrationGuide from './components/RegistrationGuide';
import ElectionTimeline from './components/ElectionTimeline';
import Resources from './components/Resources';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/registration" element={<RegistrationGuide />} />
            <Route path="/timeline" element={<ElectionTimeline />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
