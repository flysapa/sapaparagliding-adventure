
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Experiences from './pages/Experiences';
import ProductDetail from './pages/ProductDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import BlogCategoryPage from './pages/BlogCategory';
import About from './pages/About';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

// Helper component to enforce trailing slash for normalization
const TrailingSlashRedirect: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname !== '/' && !pathname.endsWith('/')) {
    return <Navigate replace to={`${pathname}/`} />;
  }
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <TrailingSlashRedirect />
        <Routes>
          {/* Vietnamese Routes (Default) */}
          <Route path="/" element={<Home />} />
          <Route path="/experiences/" element={<Experiences />} />
          <Route path="/experiences/:slug/" element={<ProductDetail />} />
          <Route path="/blog/" element={<Blog />} />
          <Route path="/blog/:slug/" element={<BlogDetail />} />
          <Route path="/blog/paragliding-guide/" element={<BlogCategoryPage />} />
          <Route path="/about-us/" element={<About />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/terms/" element={<Terms />} />
          <Route path="/privacy/" element={<Privacy />} />

          {/* English Routes (Secondary) */}
          <Route path="/en/home-eng/" element={<Home />} />
          <Route path="/en/experiences/" element={<Experiences />} />
          <Route path="/en/experiences/:slug/" element={<ProductDetail />} />
          <Route path="/en/blog/" element={<Blog />} />
          <Route path="/en/blog/:slug/" element={<BlogDetail />} />
          <Route path="/en/blog/paragliding-guide/" element={<BlogCategoryPage />} />
          <Route path="/en/about-us/" element={<About />} />
          <Route path="/en/contact/" element={<Contact />} />
          <Route path="/en/terms/" element={<Terms />} />
          <Route path="/en/privacy/" element={<Privacy />} />

          {/* Fallback & Legacy Redirects */}
          <Route path="/en" element={<Navigate replace to="/en/home-eng/" />} />
          <Route path="/en/" element={<Navigate replace to="/en/home-eng/" />} />
          <Route path="/en/home-eng" element={<Navigate replace to="/en/home-eng/" />} />
          
          <Route path="/vi/*" element={<RouteRedirector />} />
          <Route path="/about" element={<Navigate replace to="/about-us/" />} />
          <Route path="/about/" element={<Navigate replace to="/about-us/" />} />
          <Route path="/en/about" element={<Navigate replace to="/en/about-us/" />} />
          <Route path="/en/about/" element={<Navigate replace to="/en/about-us/" />} />
          
          <Route path="/experience/:slug" element={<ExperienceRedirector />} />
          <Route path="/experience/:slug/" element={<ExperienceRedirector />} />
          <Route path="/en/experience/:slug" element={<ExperienceRedirector en />} />
          <Route path="/en/experience/:slug/" element={<ExperienceRedirector en />} />

          {/* Non-trailing slash version of specific pages */}
          <Route path="/experiences" element={<Navigate replace to="/experiences/" />} />
          <Route path="/blog" element={<Navigate replace to="/blog/" />} />
          <Route path="/blog/paragliding-guide" element={<Navigate replace to="/blog/paragliding-guide/" />} />
          <Route path="/about-us" element={<Navigate replace to="/about-us/" />} />
          <Route path="/contact" element={<Navigate replace to="/contact/" />} />
          <Route path="/terms" element={<Navigate replace to="/terms/" />} />
          <Route path="/privacy" element={<Navigate replace to="/privacy/" />} />
          
          <Route path="/en/experiences" element={<Navigate replace to="/en/experiences/" />} />
          <Route path="/en/blog" element={<Navigate replace to="/en/blog/" />} />
          <Route path="/en/blog/paragliding-guide" element={<Navigate replace to="/en/blog/paragliding-guide/" />} />
          <Route path="/en/about-us" element={<Navigate replace to="/en/about-us/" />} />
          <Route path="/en/contact" element={<Navigate replace to="/en/contact/" />} />
          <Route path="/en/terms" element={<Navigate replace to="/en/terms/" />} />
          <Route path="/en/privacy" element={<Navigate replace to="/en/privacy/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

// Handle /vi/ prefix removal and normalization
const RouteRedirector: React.FC = () => {
  const location = useLocation();
  const newPath = location.pathname.replace(/^\/vi/, '') || '/';
  const normalizedPath = newPath === '/' ? '/' : (newPath.endsWith('/') ? newPath : `${newPath}/`);
  return <Navigate replace to={normalizedPath} />;
};

// Handle /experience/:slug legacy route
const ExperienceRedirector: React.FC<{ en?: boolean }> = ({ en }) => {
  const { slug } = useLocation().pathname.split('/').filter(Boolean).slice(-1).reduce((acc, curr) => ({ slug: curr }), { slug: '' });
  const prefix = en ? '/en' : '';
  return <Navigate replace to={`${prefix}/experiences/${slug}/`} />;
};

export default App;
