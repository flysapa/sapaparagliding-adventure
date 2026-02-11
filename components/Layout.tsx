
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Wind, Mail, Phone } from 'lucide-react';
import { TRANSLATIONS, SUPPORT_EMAIL } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Rule: EN URLs start with /en/
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];

  const prefix = isEn ? '/en' : '';

  // Mapping paths according to the new sitemap with trailing slashes
  const navLinks = [
    { name: t.nav_home, path: isEn ? '/en/home-eng/' : '/' },
    { name: t.nav_experiences, path: `${prefix}/experiences/` },
    { name: t.nav_blog, path: `${prefix}/blog/` },
    { name: t.nav_about, path: `${prefix}/about-us/` },
    { name: t.nav_contact, path: `${prefix}/contact/` },
  ];

  const toggleLanguage = (targetLang: 'en' | 'vi') => {
    const currentPath = location.pathname;
    
    if (targetLang === 'en' && !isEn) {
      // VI -> EN
      if (currentPath === '/') {
        navigate('/en/home-eng/');
      } else {
        // Ensure path starts with slash if currentPath doesn't for some reason
        const cleanedPath = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
        navigate(`/en${cleanedPath}`);
      }
    } else if (targetLang === 'vi' && isEn) {
      // EN -> VI
      if (currentPath === '/en/home-eng/' || currentPath === '/en/') {
        navigate('/');
      } else {
        navigate(currentPath.replace(/^\/en/, '') || '/');
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to={isEn ? '/en/home-eng/' : '/'} className="flex items-center gap-3 group">
              <div className="bg-amber-500 p-2 rounded-xl transition-transform group-hover:rotate-12 group-hover:scale-110 duration-300">
                <Wind className="w-5 h-5 text-emerald-950" />
              </div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                Sapa <span className="text-amber-600 font-black">Paragliding Adventure</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-black tracking-widest uppercase transition-all hover:text-amber-600 ${
                    location.pathname === link.path ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Language Switcher */}
              <div className="flex items-center gap-3 border-l border-slate-200 pl-6 ml-2">
                <button 
                  onClick={() => toggleLanguage('en')}
                  className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isEn ? 'text-amber-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  EN
                </button>
                <span className="text-slate-200 text-[10px]">/</span>
                <button 
                  onClick={() => toggleLanguage('vi')}
                  className={`text-[10px] font-black uppercase tracking-widest transition-colors ${!isEn ? 'text-amber-600' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  VI
                </button>
              </div>

              <Link
                to={`${prefix}/experiences/`}
                className="bg-emerald-950 text-white px-7 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-amber-600 hover:text-emerald-950 transition-all shadow-lg shadow-emerald-900/10 active:scale-95"
              >
                {t.btn_book_now}
              </Link>
            </div>

            {/* Mobile Toggle */}
            <div className="flex items-center gap-4 md:hidden">
               <button 
                  onClick={() => toggleLanguage(isEn ? 'vi' : 'en')}
                  className="text-[10px] font-black uppercase tracking-widest text-slate-900 bg-slate-100 px-3 py-2 rounded-lg"
                >
                  {isEn ? 'VI' : 'EN'}
                </button>
              <button
                className="text-slate-900 p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-6 space-y-6 animate-fade-in shadow-2xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block text-lg font-black py-2 ${
                  location.pathname === link.path ? 'text-amber-600' : 'text-slate-700'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
                to={`${prefix}/experiences/`}
                onClick={() => setIsMenuOpen(false)}
                className="block text-center bg-amber-500 text-emerald-950 py-4 rounded-xl font-black uppercase tracking-widest text-sm"
            >
                {t.btn_book_now}
            </Link>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-slate-400 py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          {/* Column 1: Logo & Info */}
          <div className="space-y-8 md:max-w-sm text-left">
            <Link to={isEn ? '/en/home-eng/' : '/'} className="flex items-center gap-3">
              <div className="bg-amber-500 p-2 rounded-xl">
                <Wind className="w-5 h-5 text-emerald-950" />
              </div>
              <span className="font-black text-xl tracking-tight text-white">
                Sapa <span className="text-amber-500">Paragliding Adventure</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed font-medium text-emerald-100/60">
              {t.footer_desc}
            </p>
          </div>

          {/* Column 2: Experiences */}
          <div className="md:justify-self-center text-left">
            <h4 className="text-white font-black mb-8 uppercase text-xs tracking-[0.3em]">{t.footer_exp}</h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li><Link to={`${prefix}/experiences/`} className="hover:text-amber-500 transition-colors">{t.footer_tandem}</Link></li>
              <li><Link to={`${prefix}/experiences/`} className="hover:text-amber-500 transition-colors">{t.footer_paramotor}</Link></li>
              <li><Link to={`${prefix}/experiences/`} className="hover:text-amber-500 transition-colors">{t.footer_training}</Link></li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="md:justify-self-end text-left">
            <h4 className="text-white font-black mb-8 uppercase text-xs tracking-[0.3em]">{t.footer_connect}</h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-amber-500" /> {SUPPORT_EMAIL}</li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-amber-500" /> +84 58 414 6688</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-emerald-900/50 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-black uppercase tracking-widest text-emerald-800">
          <p>{t.footer_copy}</p>
          <div className="flex gap-10">
            <Link to={`${prefix}/terms/`} className="hover:text-amber-500 transition-colors uppercase">{isVi ? 'Điều khoản' : 'Terms'}</Link>
            <Link to={`${prefix}/privacy/`} className="hover:text-amber-500 transition-colors uppercase">{isVi ? 'Bảo mật' : 'Privacy'}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
