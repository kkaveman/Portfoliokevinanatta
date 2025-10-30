import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import ProjectsPage from './components/pages/ProjectsPage';
import GalleryPage from './components/pages/GalleryPage';
import AstroPhotoPage from './components/pages/gallery/AstroPhotoPage';
import PhotoPage from './components/pages/gallery/PhotoPage';
import OrionNebulaPage from './components/pages/gallery/OrionNebulaPage';
import MilkyWayPage from './components/pages/gallery/MilkyWayPage';
import GearsPage from './components/pages/GearsPage';
import ContactPage from './components/pages/ContactPage';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import DumbbellPage from './components/pages/gallery/DumbbellPage';

function App() {
  return (
    <Router>
      <div className="bg-black text-stone-300 font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/astrophoto/*" element={<AstroPhotoPage />} />
            <Route path="/gallery/photo/*" element={<PhotoPage />} />
            <Route path="/gallery/astrophoto/orion_nebula" element={<OrionNebulaPage />} />
            <Route path="/gallery/astrophoto/milky_way" element={<MilkyWayPage />} />
            <Route path="/gallery/astrophoto/dumbbell" element={<DumbbellPage/>} />
            <Route path="/gears" element={<GearsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;