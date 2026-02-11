
import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, MapPin, Users, Star, ArrowRight, Wind, Image as ImageIcon, MessageSquareQuote } from 'lucide-react';
import SEO from '../components/SEO';
import { EXPERIENCES, TRANSLATIONS, REVIEWS } from '../constants';

const HOME_GALLERY = [
  { url: "https://static.wixstatic.com/media/c96a67_4c8baf4492c345718e72c9f198a13d92~mv2.jpg", alt: "Paragliding Sa Pa" },
  { url: "https://static.wixstatic.com/media/c96a67_604ac0b1dd204e06adb2bb4e481ea930~mv2.jpg", alt: "Tandem Paragliding" },
  { url: "https://static.wixstatic.com/media/c96a67_98a3fa126d0b4f5aace0312a45d7eeee~mv2.jpg", alt: "Mountain Views" },
  { url: "https://static.wixstatic.com/media/c96a67_602de499340d4b6c95f29c3ef53f3ab6~mv2.jpg", alt: "Sapa Skies" },
  { url: "https://static.wixstatic.com/media/c96a67_0afbfa15d74445198d07743ee4188789~mv2.jpg", alt: "Sapa Skies 2" },
  { url: "https://static.wixstatic.com/media/c96a67_782fd09e9eff40e98ca5ebf4960464d8~mv2.jpg", alt: "Takeoff Point" },
  { url: "https://static.wixstatic.com/media/c96a67_e33a56b4d12e4cebbfa9446ca9acf24b~mv2.png", alt: "Flight Path" }
];

const Home: React.FC = () => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  const activeCatalog = useMemo(() => {
    return EXPERIENCES.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
  }, []);

  const featured = useMemo(() => activeCatalog.filter(e => e.featured).slice(0, 3), [activeCatalog]);

  return (
    <div className="space-y-0 text-left">
      <SEO title={isVi ? 'Trải nghiệm Dù lượn & Phiêu lưu tại Việt Nam' : "Paragliding & Adventure Experiences in Vietnam"} description={isVi ? 'Đặt chỗ trải nghiệm dù lượn và paramotor tại Sa Pa và Việt Nam.' : "Book certified tandem paragliding and paramotor experiences in Sapa, Da Nang, and beyond."} />

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[75vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://static.wixstatic.com/media/c96a67_0665dcc6a35241739985eba025460d2c~mv2.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-white w-full animate-fade-in">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-7xl font-black mb-4 leading-tight uppercase tracking-tight" dangerouslySetInnerHTML={{ __html: t.hero_title }}></h1>
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto">{t.hero_subtitle}</p>
            <div className="flex justify-center pt-4">
              <Link to={`${prefix}/experiences/`} className="bg-white text-slate-900 hover:bg-slate-100 px-10 py-4 rounded-xl font-bold text-sm transition-all transform hover:scale-105 shadow-xl inline-flex items-center justify-center text-center w-full sm:w-auto min-h-[3.5rem]">
                {t.btn_view_all}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">{t.featured_title}</h2>
              <p className="text-slate-500 font-medium">{t.featured_subtitle}</p>
            </div>
            <Link to={`${prefix}/experiences/`} className="bg-amber-500 text-emerald-950 hover:bg-emerald-950 hover:text-white px-8 py-4 rounded-2xl font-black uppercase text-sm tracking-[0.2em] flex items-center gap-3 transition-all shadow-xl active:scale-95">
              {t.btn_view_all} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featured.map((exp) => (
              <Link key={exp.id} to={`${prefix}/experiences/${exp.slug}/`} className="group bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 transition-all hover:shadow-xl flex flex-col h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={exp.image} alt={isVi ? exp.name_vi : exp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-emerald-950 text-white px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                    {isVi ? exp.type_vi : exp.type}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-3">
                    <MapPin className="w-3 h-3 text-amber-500" /> {isVi ? exp.city_vi : exp.city}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-amber-600 transition-colors">
                    {isVi ? exp.name_vi : exp.name}
                  </h3>
                  <div className="mt-auto pt-6 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-xl font-black text-emerald-950">
                      {exp.currency === 'USD' ? '$' : ''}{exp.price.toLocaleString()}{exp.currency !== 'USD' ? ` ${exp.currency}` : ''}
                    </span>
                    <span className="text-xs font-bold text-amber-600 flex items-center gap-2">
                      {isVi ? 'Chi tiết' : 'Details'} <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-emerald-950 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
            {[
              { icon: ShieldCheck, title: t.trust_vet_title, desc: t.trust_vet_desc },
              { icon: Users, title: t.trust_exp_title, desc: t.trust_exp_desc },
              { icon: Star, title: t.trust_price_title, desc: t.trust_price_desc },
              { icon: Wind, title: t.trust_audit_title, desc: t.trust_audit_desc }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-emerald-950" />
                </div>
                <h4 className="text-xl font-bold">{item.title}</h4>
                <p className="text-emerald-100/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tight">{t.testimonials_title}</h2>
            <p className="text-slate-500 font-medium">{t.testimonials_subtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col h-full relative overflow-hidden group">
                <div className="absolute top-4 right-4 text-slate-50 group-hover:text-slate-100 transition-colors"><MessageSquareQuote className="w-10 h-10" /></div>
                
                <div className="flex gap-0.5 mb-5 shrink-0">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                </div>

                <div className="flex-grow space-y-3">
                  <h3 className="font-black text-slate-900 text-lg leading-tight uppercase tracking-tight">
                    {isVi ? review.title_vi : review.title}
                  </h3>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed italic">
                    "{isVi ? review.comment_vi : review.comment}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50">
                  <p className="font-black text-slate-900 text-[10px] uppercase tracking-widest truncate">{review.user}</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">— {review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Inspiration */}
      <section className="py-24 px-6 bg-white overflow-hidden text-left">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-amber-600 mb-2">
              <ImageIcon className="w-3.5 h-3.5" /> {isVi ? 'Cảm hứng' : 'Inspiration'}
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tight">{t.inspiration_title}</h2>
            <p className="text-slate-500 font-medium">{t.inspiration_subtitle}</p>
          </div>
          <div className="hidden md:grid grid-cols-4 grid-rows-3 gap-4 h-[800px]">
            {HOME_GALLERY.map((img, idx) => (
               <div key={idx} className={`${idx === 0 ? 'col-span-2 row-span-2' : idx >= 5 ? 'col-span-2 row-span-1' : 'col-span-1 row-span-1'} rounded-[1.5rem] overflow-hidden border border-slate-100 shadow-sm group`}>
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24 pt-24">
        <div className="bg-amber-500 rounded-[2.5rem] p-12 md:p-20 text-center text-emerald-950 space-y-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight uppercase" dangerouslySetInnerHTML={{ __html: t.cta_title }}></h2>
          <p className="text-lg font-bold max-w-2xl mx-auto opacity-80 whitespace-pre-line">{t.cta_subtitle}</p>
          <div className="pt-4">
            <Link to={`${prefix}/experiences/`} className="bg-emerald-950 text-white hover:bg-black px-10 py-5 rounded-xl font-bold uppercase tracking-widest text-sm transition-all inline-flex items-center justify-center text-center w-full sm:w-auto min-h-[4rem]">
              {t.btn_book_now}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
