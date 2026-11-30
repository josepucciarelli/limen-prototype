import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ReachLayout from '@/components/ReachLayout';
import Home from '@/pages/Home';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import NotFound from '@/pages/NotFound';
import ServicePage from '@/pages/ServicePage';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Diseño nuevo ("Reach"): home y páginas de servicio */}
        <Route element={<ReachLayout />}>
          <Route index element={<Home />} />
          <Route path="servicios/:slug" element={<ServicePage />} />
        </Route>
        {/* Resto del sitio con el layout de siempre */}
        <Route path="/" element={<Layout />}>
          <Route path="contact" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-of-service" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
