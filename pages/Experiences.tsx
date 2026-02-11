
import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Filter, MapPin, Clock, ArrowRight, X, Wind } from 'lucide-react';
import { EXPERIENCES, TRANSLATIONS } from '../constants';
import SEO from '../components/SEO';
import { AdventureType } from '../types';

const Experiences: React.FC = () => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  const [activeType, setActiveType] = useState<AdventureType | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(1000);

  const dynamicCategories = useMemo(() => {
    const uniqueTypes = Array.from(new Set(EXPERIENCES.map(exp => exp.type)));
    return ['All', ...uniqueTypes] as (AdventureType | 'All')[];
  }, []);

  const filtered = useMemo(() => {
    return EXPERIENCES.filter(exp => {
      const matchType = activeType === 'All' || exp.type === activeType;
      const matchPrice = exp.currency === 'VND' || exp.price <= maxPrice;
      return matchType && matchPrice;
    }).sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [activeType, maxPrice]);

  return (
    <div className="min-h-screen bg-slate-50 py-16 md:py-24 text-left">
      <SEO title={isVi ? 'Danh mục Trải nghiệm' : "Experience Catalog"} description={isVi ? 'Khám phá các hoạt động phiêu lưu tuyệt vời tại Việt Nam.' : "Discover elite, vetted adventures across Vietnam's iconic landscapes."} />

      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">{isVi ? 'Danh mục Trải nghiệm' : 'Experience Catalog'}</h1>
          <p className="text-slate-500 text-lg font-medium">{isVi ? 'Khám phá những chuyến phiêu lưu đẳng cấp đã được kiểm chứng.' : 'Discover elite, vetted adventures across Vietnam\'s iconic landscapes.'}</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-72 space-y-10 shrink-0">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm uppercase tracking-widest mb-8">
                <Filter className="w-4 h-4 text-amber-500" /> {t.filter_title}
              </div>
              <div className="space-y-10">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">{t.cat_label}</h4>
                  <div className="flex flex-wrap lg:flex-col gap-2">
                    {dynamicCategories.map(type => (
                      <button key={type} onClick={() => setActiveType(type)} className={`text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeType === type ? 'bg-emerald-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                        {type === 'All' ? t.cat_all : type}
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={() => { setActiveType('All'); setMaxPrice(1000); }} className="w-full text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-amber-600 flex items-center justify-center gap-2 transition-colors">
                  <X className="w-3 h-3" /> {t.filter_clear}
                </button>
              </div>
            </div>
          </aside>

          <div className="flex-grow">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filtered.map(exp => (
                  <Link key={exp.id} to={`${prefix}/experiences/${exp.slug}/`} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col h-full">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={exp.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4 bg-emerald-950/90 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                        {isVi ? exp.type_vi : exp.type}
                      </div>
                    </div>
                    <div className="p-8 flex-grow flex flex-col">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">
                        <span className="flex items-center gap-1.5 shrink-0">
                          <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" /> 
                          {isVi ? exp.city_vi : exp.city}
                        </span>
                        <span className="flex items-start gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" /> 
                          <span>{isVi ? exp.duration_vi : exp.duration}</span>
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-amber-600 transition-colors leading-snug">{isVi ? exp.name_vi : exp.name}</h3>
                      <p className="text-slate-500 text-sm font-medium line-clamp-2 mb-6">{isVi ? exp.description_vi : exp.description}</p>
                      <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-2xl font-black text-emerald-950">
                          {exp.currency === 'USD' ? '$' : ''}{exp.price.toLocaleString()}{exp.currency !== 'USD' ? ` ${exp.currency}` : ''}
                        </span>
                        <div className="bg-amber-500 text-emerald-950 px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-950 hover:text-white transition-all flex items-center gap-2">
                          {isVi ? 'Chi tiết' : 'Details'} <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[2rem] p-24 text-center border-2 border-dashed border-slate-200">
                <Wind className="w-12 h-12 text-slate-200 mx-auto mb-6" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">{t.no_results}</h3>
                <p className="text-slate-400 text-sm">{t.no_results_sub}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiences;
