
import React, { useMemo, useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { BLOG_POSTS, BLOG_CATEGORIES, EXPERIENCES, TRANSLATIONS } from '../constants';
import SEO from '../components/SEO';
import { ArrowLeft, ArrowRight, Share2, Tag, BookOpen, ChevronDown, MapPin } from 'lucide-react';

const BlogDetail: React.FC = () => {
  const { slug } = useParams();
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  const post = useMemo(() => BLOG_POSTS.find(p => p.slug === slug), [slug]);
  const category = useMemo(() => BLOG_CATEGORIES.find(c => c.id === post?.category_id), [post]);
  
  const [activeId, setActiveId] = useState<string>('');
  const [isTocOpen, setIsTocOpen] = useState(false);

  const relatedExperiences = useMemo(() => {
    if (!post?.related_experience_slugs) return [];
    return EXPERIENCES.filter(e => post.related_experience_slugs?.includes(e.slug)).slice(0, 3);
  }, [post]);

  // Table of Contents generation
  const tocItems = useMemo(() => {
    if (!post?.sections) return [];
    return post.sections.map((section, idx) => ({
      id: section.id || `section-${idx}`,
      title: section.heading
    }));
  }, [post]);

  // Intersection Observer for Active TOC highlight
  useEffect(() => {
    if (tocItems.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '-120px 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    tocItems.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsTocOpen(false);
  };

  if (!post) return <div className="p-24 text-center">{t.exp_not_found}</div>;

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-amber-100 selection:text-amber-900">
      <SEO 
        title={post.meta_title} 
        description={post.meta_description} 
      />

      {/* Hero Header */}
      <header className="bg-slate-50 border-b border-slate-200/60 pt-24 pb-16 md:pb-24 text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl space-y-8">
            <Link to={`${prefix}/blog/`} className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-amber-600 transition-colors">
              <ArrowLeft className="w-4 h-4" /> {t.blog_back}
            </Link>
            
            <div className="space-y-6">
              <Link to={`${prefix}/blog/paragliding-guide/`} className="bg-amber-500 text-emerald-950 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] inline-block hover:bg-emerald-950 hover:text-white transition-colors">
                {isVi ? category?.name_vi : category?.name}
              </Link>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-8 text-[11px] font-black text-slate-400 uppercase tracking-widest pt-2">
                <span className="flex items-center gap-2">{post.publish_date}</span>
                <span className="flex items-center gap-2 text-slate-900">{post.author}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile/Tablet TOC Toggle */}
      <div className="lg:hidden sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button 
            onClick={() => setIsTocOpen(!isTocOpen)}
            className="w-full flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-slate-900"
          >
            <span>{isVi ? 'Mục lục' : 'Table of Contents'}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isTocOpen ? 'rotate-180' : ''}`} />
          </button>
          {isTocOpen && (
            <nav className="mt-4 pb-4 space-y-3 animate-fade-in text-left">
              {tocItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left text-sm font-bold transition-colors ${activeId === item.id ? 'text-amber-600' : 'text-slate-500'}`}
                >
                  {item.title}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Page Content Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16 text-left">
        
        {/* LEFT SIDEBAR: TOC (Desktop Only) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-32 space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 border-b border-slate-100 pb-4">
              {isVi ? 'Nội dung bài viết' : 'Contents'}
            </h4>
            <nav className="space-y-4">
              {tocItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`group flex items-start gap-4 text-left transition-all duration-300 ${activeId === item.id ? 'translate-x-2' : ''}`}
                >
                  <div className={`w-1 h-6 mt-0.5 rounded-full transition-colors ${activeId === item.id ? 'bg-amber-500' : 'bg-slate-100'}`} />
                  <span className={`text-sm font-bold leading-snug transition-colors ${activeId === item.id ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* CENTER CONTENT */}
        <main className="lg:col-span-6 space-y-24">
          {/* Intro Section */}
          <section className="text-xl text-slate-500 font-medium leading-relaxed italic border-l-4 border-amber-500 pl-8 py-2">
            {post.excerpt}
          </section>

          {/* Dynamic Sections Loop */}
          {post.sections?.map((section, idx) => (
            <section key={section.id || `section-${idx}`} id={section.id || `section-${idx}`} className="space-y-10 scroll-mt-32">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight">
                {section.heading}
              </h2>
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/9] group bg-slate-100">
                <img 
                  src={section.image} 
                  alt={section.alt} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="text-lg text-slate-600 leading-[1.8] font-medium whitespace-pre-line">
                {section.content}
              </div>
            </section>
          ))}

          {/* Footer Metadata */}
          <div className="pt-20 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Tag className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {isVi ? 'Chuyên mục' : 'Category'}: {isVi ? category?.name_vi : category?.name}
              </span>
            </div>
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-slate-400 hover:text-amber-600 transition-colors font-black text-[10px] uppercase tracking-widest">
                <Share2 className="w-4 h-4" /> {isVi ? 'Chia sẻ' : 'Share'}
              </button>
            </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR: Recommended Experiences */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-32 space-y-10">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 border-b border-slate-100 pb-4">
              {isVi ? 'Trải nghiệm liên quan' : 'Recommended'}
            </h4>
            <div className="space-y-8">
              {relatedExperiences.map(exp => (
                <Link 
                  key={exp.id} 
                  to={`${prefix}/experiences/${exp.slug}/`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-amber-200 hover:shadow-xl transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img 
                      src={exp.image} 
                      alt="" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[9px] font-black text-amber-600 uppercase tracking-widest">
                      <MapPin className="w-3 h-3" /> {isVi ? exp.city_vi : exp.city}
                    </div>
                    <h5 className="font-black text-slate-900 leading-snug group-hover:text-amber-600 transition-colors text-sm uppercase">
                      {isVi ? exp.name_vi : exp.name}
                    </h5>
                    <p className="text-[11px] text-slate-500 font-medium line-clamp-1 italic">
                      {isVi ? exp.shortHighlight_vi : exp.shortHighlight}
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-950">
                      {t.btn_book_now} <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTA Block */}
            <div className="bg-emerald-950 rounded-2xl p-8 text-white space-y-6 shadow-2xl">
              <BookOpen className="w-8 h-8 text-amber-500" />
              <h4 className="text-xl font-black uppercase leading-tight tracking-tight">
                {isVi ? 'Sẵn sàng bay?' : 'Ready to fly?'}
              </h4>
              <p className="text-emerald-100/50 text-xs font-medium leading-relaxed">
                {isVi ? 'Đặt ngay chuyến bay dù lượn an toàn tại Sa Pa.' : 'Book your certified paragliding experience in Sapa today.'}
              </p>
              <Link to={`${prefix}/experiences/`} className="block bg-amber-500 text-emerald-950 py-3 rounded-xl text-center text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all">
                {t.btn_view_all}
              </Link>
            </div>
          </div>
        </aside>

      </div>

      {/* Bottom Engagement Block */}
      <section className="bg-slate-50 py-24 border-t border-slate-200/60 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">
            {t.cta_title}
          </h2>
          <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
            {t.cta_subtitle}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
             <Link to={`${prefix}/experiences/`} className="bg-emerald-950 text-white px-12 py-5 rounded-xl font-black uppercase text-[11px] tracking-widest shadow-2xl hover:bg-amber-600 hover:text-emerald-950 transition-all transform hover:scale-105">
                {isVi ? 'Khám phá ngay' : 'Explore Experiences'}
              </Link>
             <Link to={`${prefix}/contact/`} className="bg-white border-2 border-slate-200 text-slate-900 px-12 py-5 rounded-xl font-black uppercase text-[11px] tracking-widest hover:border-amber-500 transition-all">
                {t.nav_contact}
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
