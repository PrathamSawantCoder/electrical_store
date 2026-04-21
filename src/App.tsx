import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import { LanguageProvider } from './context/LanguageContext';

import Emergency from './pages/Emergency';

export default function App() {
  return (
    <Router>
      <LanguageProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/quote" element={<Quote />} />
            {/* <Route path="/emergency" element={<Emergency />} /> */}
          </Routes>
        </Layout>
      </LanguageProvider>
    </Router>
  );
}
