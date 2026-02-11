
import React, { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { BLOG_POSTS, BLOG_CATEGORIES, TRANSLATIONS } from '../constants';
import SEO from '../components/SEO';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

const Blog: React.FC = () => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  const posts = useMemo(() => {
    return BLOG_POSTS.filter(post => post.language === lang && post.status === 'published');
  }, [lang]);

  return (
    <div className="min-h-screen bg-slate-50 py-16 md:py-24 text-left">
      <SEO 
        title={t.blog_title} 
        description={t.blog_sub} 
      />

      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20 text-center">
          <div className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-4">
            <BookOpen className="w-4 h-4" /> {isVi ? 'Kiến thức phiêu lưu' : 'Adventure Knowledge'}
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">{t.blog_title}</h1>
          <p className="text-slate-500 text-lg font-medium max-w-2xl leading-relaxed mx-auto">{t.blog_sub}</p>
        </header>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map(post => {
            const category = BLOG_CATEGORIES.find(c => c.id === post.category_id);
            return (
              <article key={post.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
                <Link to={`${prefix}/blog/${post.slug}/`} className="block aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={post.featured_image} 
                    alt={post.featured_image_alt} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-950/90 text-white px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      {isVi ? category?.name_vi : category?.name}
                    </span>
                  </div>
                </Link>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-amber-500" /> {post.publish_date}</span>
                    <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-amber-500" /> {post.author}</span>
                  </div>
                  <h2 className="text-xl font-black text-slate-900 mb-4 group-hover:text-amber-600 transition-colors leading-tight">
                    <Link to={`${prefix}/blog/${post.slug}/`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-3 mb-6">{post.excerpt}</p>
                  <div className="mt-auto pt-6 border-t border-slate-50">
                    <Link 
                      to={`${prefix}/blog/${post.slug}/`} 
                      className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 inline-flex items-center gap-2 group-hover:text-amber-600 transition-all"
                    >
                      {t.blog_btn} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Blog;
