
import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BLOG_POSTS, BLOG_CATEGORIES, TRANSLATIONS } from '../constants';
import SEO from '../components/SEO';
import { Calendar, User, ArrowLeft, ArrowRight, Tag } from 'lucide-react';

const BlogCategoryPage: React.FC = () => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  // Only one category allowed: paragliding-guide
  const category = useMemo(() => BLOG_CATEGORIES.find(c => c.slug === 'paragliding-guide'), []);
  const posts = useMemo(() => {
    return BLOG_POSTS.filter(p => p.category_id === category?.id && p.language === lang && p.status === 'published');
  }, [category, lang]);

  if (!category) return <div className="p-24 text-center">{t.exp_not_found}</div>;

  return (
    <div className="min-h-screen bg-slate-50 py-16 md:py-24 text-left">
      <SEO 
        title={isVi ? category.meta_title_vi : category.meta_title} 
        description={isVi ? category.meta_description_vi : category.meta_description} 
      />

      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <Link to={`${prefix}/blog/`} className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-amber-600 mb-10 transition-colors">
            <ArrowLeft className="w-4 h-4" /> {t.blog_back}
          </Link>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-4">
            <Tag className="w-4 h-4" /> {isVi ? 'Chuyên mục' : 'Category'}
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            {isVi ? category.name_vi : category.name}
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-2xl leading-relaxed">
            {isVi ? category.description_vi : category.description}
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map(post => (
              <article key={post.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
                <Link to={`${prefix}/blog/${post.slug}/`} className="block aspect-[16/10] overflow-hidden relative">
                  <img src={post.featured_image} alt={post.featured_image_alt} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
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
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] p-24 text-center border-2 border-dashed border-slate-200">
             <h3 className="text-xl font-bold text-slate-900 mb-2">{t.no_results}</h3>
             <p className="text-slate-400 text-sm">{t.no_results_sub}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCategoryPage;
