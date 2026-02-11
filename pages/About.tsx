
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Info, Globe, Compass, TrendingUp, ArrowRight, Mountain } from 'lucide-react';
import SEO from '../components/SEO';
import { TRANSLATIONS } from '../constants';

const About: React.FC = () => {
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';

  return (
    <div className="bg-white min-h-screen text-left">
      <SEO title={t.nav_about} description={t.about_hero} />

      <section className="relative pt-20 pb-8 md:pt-28 md:pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-10 whitespace-pre-line">{t.about_hero}</h1>
            <div className="w-24 h-2 bg-amber-500 rounded-full"></div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-5 pointer-events-none"><Mountain className="w-[800px] h-[800px] text-slate-900" /></div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 space-y-8 order-2 lg:order-1">
            <h2 className="text-3xl font-black text-slate-900 uppercase text-center">{t.about_who}</h2>
            <div className="prose prose-slate prose-xl text-slate-600 font-medium space-y-6">
              {isVi ? (
                 <>
                   <p>Sapa Paragliding Adventure là nền tảng đặt chỗ phiêu lưu được tạo ra bởi những người trực tiếp sống và khám phá tại Việt Nam.</p>
                   <p>Chúng tôi không phải là một đơn vị tổ chức đơn lẻ, cũng không phải một chợ du lịch đại trà. Chúng tôi đóng vai trò là cầu nối tin cậy giữa du khách quốc tế và các đối tác vận hành địa phương được tuyển chọn kỹ lưỡng.</p>
                 </>
              ) : (
                <>
                  <p>Sapa Paragliding Adventure is an adventure-focused booking platform created by people who genuinely live, work, and explore in Vietnam.</p>
                  <p>We are not a single tour operator, nor a mass marketplace. Instead, we act as a trusted bridge between international travelers and carefully selected local adventure providers.</p>
                </>
              )}
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2"><div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl"><img src="https://static.wixstatic.com/media/c96a67_bb768bf7caca42e19e077237c9fe071e~mv2.jpg" alt="" className="w-full h-full object-cover" /></div></div>
        </div>
      </section>

      <section className="py-24 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black text-slate-900 uppercase text-center mb-16">{t.about_why}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: t.about_point1_t, desc: t.about_point1_d },
              { icon: Info, title: t.about_point2_t, desc: t.about_point2_d },
              { icon: Globe, title: t.about_point3_t, desc: t.about_point3_d },
              { icon: Compass, title: t.about_point4_t, desc: t.about_point4_d },
              { icon: TrendingUp, title: t.about_point5_t, desc: t.about_point5_d }
            ].map((p, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 group h-full flex flex-col">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-950 transition-colors"><p.icon className="w-7 h-7 text-emerald-950 group-hover:text-amber-500" /></div>
                <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{p.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-emerald-950 rounded-[3rem] p-12 space-y-8">
            <h2 className="text-2xl md:text-4xl font-black text-white leading-tight uppercase">{t.about_cta_title}</h2>
            <p className="text-emerald-100/60 font-medium max-w-xl mx-auto">{t.about_cta_sub}</p>
            <div className="pt-4"><Link to={`${prefix}/experiences/`} className="bg-amber-500 text-emerald-950 px-8 py-4 rounded-xl font-black uppercase text-xs flex items-center justify-center gap-3 mx-auto w-fit active:scale-95 transition-all">{t.btn_view_all} <ArrowRight className="w-4 h-4" /></Link></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
