
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description }) => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const currentLang = isEn ? 'en' : 'vi';
  
  // Logic to build alternate URLs
  const baseUrl = window.location.origin;
  const path = location.pathname;

  let viUrl = '';
  let enUrl = '';

  // Function to ensure trailing slash
  const normalizePath = (p: string) => {
    if (p === '/') return '/';
    return p.endsWith('/') ? p : `${p}/`;
  };

  if (isEn) {
    // Current is English
    enUrl = `${baseUrl}${normalizePath(path)}`;
    if (path === '/en/home-eng/' || path === '/en/home-eng' || path === '/en/') {
      viUrl = `${baseUrl}/`;
    } else {
      const strippedPath = path.replace(/^\/en/, '');
      viUrl = `${baseUrl}${normalizePath(strippedPath || '/')}`;
    }
  } else {
    // Current is Vietnamese
    viUrl = `${baseUrl}${normalizePath(path)}`;
    if (path === '/') {
      enUrl = `${baseUrl}/en/home-eng/`;
    } else {
      enUrl = `${baseUrl}/en${normalizePath(path)}`;
    }
  }

  useEffect(() => {
    // Set HTML lang attribute
    document.documentElement.lang = currentLang;
    
    // Set document title
    document.title = `${title} | Sapa Paragliding Adventure`;
    
    // Manage meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      (metaDesc as any).name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Manage hreflang links
    const updateHreflang = (rel: string, href: string, hreflang?: string) => {
      let selector = `link[rel="${rel}"]`;
      if (hreflang) selector += `[hreflang="${hreflang}"]`;
      
      let link = document.querySelector(selector);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        if (hreflang) link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    updateHreflang('alternate', enUrl, 'en');
    updateHreflang('alternate', viUrl, 'vi');
    updateHreflang('alternate', viUrl, 'x-default'); // VI is default
    
    // Manage canonical
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.setAttribute('rel', 'canonical');
      document.head.appendChild(canon);
    }
    canon.setAttribute('href', currentLang === 'en' ? enUrl : viUrl);

  }, [title, description, currentLang, enUrl, viUrl]);

  return null;
};

export default SEO;
