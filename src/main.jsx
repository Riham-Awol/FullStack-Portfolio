import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import '@fontsource/anton/latin-400.css';
import '@fontsource/great-vibes/latin-400.css';
import '@fontsource/caveat/latin-500.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import './styles/global.css';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Web from './pages/Web.jsx';
import Mobile from './pages/Mobile.jsx';
import Project from './pages/Project.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Cv from './pages/Cv.jsx';
import { About, Experience, Skills } from './pages/Info.jsx';

// HashRouter keeps every route working on GitHub Pages (no server-side rewrites needed).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="cv" element={<Cv />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="work" element={<Navigate to="/projects" replace />} />
          <Route path="web" element={<Web />} />
          <Route path="mobile" element={<Mobile />} />
          <Route path="projects/:slug" element={<Project />} />
          <Route path="skills" element={<Skills />} />
          <Route path="experience" element={<Experience />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  </React.StrictMode>
);
