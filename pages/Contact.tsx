
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MessageCircle, Briefcase } from 'lucide-react';
import SEO from '../components/SEO';
import { TRANSLATIONS, getWhatsAppUrl, SUPPORT_EMAIL } from '../constants';

const Contact: React.FC = () => {
  const location = useLocation();
  const isVi = location.pathname.startsWith('/vi');
  const lang = isVi ? 'vi' : 'en';
  const t = TRANSLATIONS[lang];

  const [activeForm, setActiveForm] = useState<'customer' | 'partner'>('customer');
  const [isRedirecting, setIsRedirecting] = useState(false);

  const [customerData, setCustomerData] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRedirecting(true);
    const msg = `[CUSTOMER ENQUIRY - ${lang.toUpperCase()}]\nName: ${customerData.firstName} ${customerData.lastName}\nEmail: ${customerData.email}\nPhone: ${customerData.phone}\nMessage: ${customerData.message}`;
    setTimeout(() => {
      window.open(getWhatsAppUrl(msg), '_blank');
      setIsRedirecting(false);
    }, 1500);
  };

  return (
    <div className="bg-white py-32 min-h-screen text-left">
      <SEO title={t.nav_contact} description={t.contact_sub} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-32">
        <div className="space-y-20">
          <header className="space-y-6">
            <span className="text-emerald-700 text-[10px] font-black uppercase tracking-[0.4em] block">Unified Support</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tight leading-tight" dangerouslySetInnerHTML={{ __html: t.contact_title }}></h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-md font-medium">{t.contact_sub}</p>
          </header>
          <div className="space-y-12">
            <div className="flex gap-8 group">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-900 group-hover:text-white transition-all"><Mail className="w-6 h-6" /></div>
              <div><h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-2">{t.contact_email}</h4><p className="text-slate-500 font-bold">{SUPPORT_EMAIL}</p></div>
            </div>
            <div className="flex gap-8 group">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-900 group-hover:text-white transition-all"><Phone className="w-6 h-6" /></div>
              <div><h4 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-2">{t.contact_wa}</h4><p className="text-emerald-700 font-black text-xl">+84 58 414 6688</p><p className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest">{t.contact_wa_sub}</p></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-100 rounded-[3.5rem] p-12 md:p-16 shadow-2xl relative overflow-hidden">
          {isRedirecting && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-12 text-center animate-fade-in">
              <div className="w-24 h-24 bg-emerald-100 rounded-[2rem] flex items-center justify-center mb-8 animate-bounce text-emerald-900"><MessageCircle className="w-10 h-10" /></div>
              <h3 className="text-2xl font-black text-slate-950 mb-4">{t.redirect_title}</h3>
              <p className="text-slate-500 font-medium mb-10 leading-relaxed">{t.redirect_sub}</p>
              <div className="w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          <div className="flex gap-4 mb-16 p-2 bg-white rounded-2xl">
            <button onClick={() => setActiveForm('customer')} className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeForm === 'customer' ? 'bg-emerald-900 text-white shadow-xl' : 'text-slate-400'}`}>{t.form_booking}</button>
            <button onClick={() => setActiveForm('partner')} className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeForm === 'partner' ? 'bg-emerald-900 text-white shadow-xl' : 'text-slate-400'}`}>{t.form_partner}</button>
          </div>

          <form className="space-y-10" onSubmit={handleCustomerSubmit}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.form_f_name}</label><input required type="text" value={customerData.firstName} onChange={(e) => setCustomerData({...customerData, firstName: e.target.value})} className="w-full bg-white border-none rounded-2xl px-6 py-4 outline-none font-bold" /></div>
              <div className="space-y-3"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.form_l_name}</label><input required type="text" value={customerData.lastName} onChange={(e) => setCustomerData({...customerData, lastName: e.target.value})} className="w-full bg-white border-none rounded-2xl px-6 py-4 outline-none font-bold" /></div>
            </div>
            <div className="space-y-3"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.form_email}</label><input required type="email" value={customerData.email} onChange={(e) => setCustomerData({...customerData, email: e.target.value})} className="w-full bg-white border-none rounded-2xl px-6 py-4 outline-none font-bold" /></div>
            <div className="space-y-3"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.form_message}</label><textarea required rows={5} value={customerData.message} onChange={(e) => setCustomerData({...customerData, message: e.target.value})} placeholder={t.form_message_ph} className="w-full bg-white border-none rounded-2xl px-6 py-4 outline-none resize-none font-bold"></textarea></div>
            <button type="submit" className="w-full bg-emerald-900 text-white py-6 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-4 active:scale-[0.98]">{t.form_btn_start}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
