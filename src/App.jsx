import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/footer';
import { Provider } from 'react-redux';
import store from './store'; // ✅ Import your store

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import WhoWeAre from './pages/WhoWeAre.jsx';
import MissionVision from './pages/MissionVision.jsx';
import Services from './pages/Services.jsx';
import ViewServices from './pages/ViewServices.jsx';
import Projects from './pages/Projects.jsx';
import ViewProjects from './pages/ViewProjects.jsx';
import Certifications from './pages/Certifications.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <Provider store={store}> {/* ✅ Pass the store here */}
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/mission-vision" element={<MissionVision />} />
          <Route path="/services" element={<Services />} />
          <Route path="/view-services/:id" element={<ViewServices />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/view-projects/:id" element={<ViewProjects />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
