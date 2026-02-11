
import React, { useMemo, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { MapPin, Clock, Shield, Check, Info, ArrowLeft, MessageCircle, Calendar, Users, PlusCircle, Mountain, Truck, ArrowRight, Image as ImageIcon, Trophy, Sparkles, UserCheck, Activity } from 'lucide-react';
import { EXPERIENCES, TRANSLATIONS, getWhatsAppUrl } from '../constants';
import SEO from '../components/SEO';

const ProductDetail: React.FC = () => {
  const { slug } = useParams();
  const location = useLocation();
  const isEn = location.pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'vi';
  const isVi = lang === 'vi';
  const t = TRANSLATIONS[lang];
  const prefix = isEn ? '/en' : '';
  
  const exp = useMemo(() => EXPERIENCES.find(e => e.slug === slug), [slug]);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [participants, setParticipants] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [pickupLocation, setPickupLocation] = useState('');

  const totalPrice = useMemo(() => {
    if (!exp) return 0;
    const addOnsTotal = exp.addOns?.filter(a => selectedAddOns.includes(a.name)).reduce((sum, a) => sum + a.price, 0) || 0;
    return (exp.price + addOnsTotal) * participants;
  }, [exp, participants, selectedAddOns]);

  const handleWhatsAppBooking = () => {
    if (!exp) return;
    const msg = [
      `Hi Sapa Paragliding Adventure 👋`,
      `[CUSTOMER BOOKING - ${lang.toUpperCase()}]`,
      ``,
      `I’d like to book: ${isVi ? exp.name_vi : exp.name}`,
      `• Price: ${totalPrice.toLocaleString()} ${exp.currency}`,
      selectedDate ? `• Date: ${selectedDate}` : null,
      selectedTime ? `• Time: ${selectedTime}` : null,
      `• Participants: ${participants}`,
      pickupLocation ? `• Pick-up Location: ${pickupLocation}` : null,
      selectedAddOns.length > 0 ? `• Add-ons: ${selectedAddOns.join(', ')}` : null
    ].filter(Boolean).join('\n');
    window.open(getWhatsAppUrl(msg), '_blank');
  };

  const scrollToBooking = () => {
    const element = document.getElementById('booking-section');
    if (element) {
      const offset = 100; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (!exp) return <div className="p-24 text-center">{t.exp_not_found}</div>;

  return (
    <div className="bg-white text-left">
      <SEO title={isVi ? exp.name_vi : exp.name} description={isVi ? exp.shortHighlight_vi : exp.shortHighlight} />
      
      <section className="relative min-h-[400px] md:min-h-[520px] overflow-hidden pt-20">
        <img src={exp.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/30 to-black/40"></div>
        <div className="relative pt-2 pb-12 md:pt-3 md:pb-16 max-w-7xl mx-auto px-6 text-white">
          <Link to={`${prefix}/experiences/`} className="inline-flex items-center gap-3 text-white/80 hover:text-white mb-4 font-black uppercase text-[10px] tracking-[0.3em] transition-all group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1" /> {t.back_catalog}
          </Link>
          <div className="max-w-4xl space-y-6">
            <div className="flex gap-3">
               <span className="bg-amber-500 text-emerald-950 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em]">{isVi ? exp.type_vi : exp.type}</span>
               <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.2em]">{exp.operator}</span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight drop-shadow-2xl">{isVi ? exp.name_vi : exp.name}</h1>
            <div className="flex flex-wrap gap-6 text-[10px] md:text-xs font-black uppercase tracking-widest pt-1">
               <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-500" /> {isVi ? exp.location_vi : exp.location}</div>
               <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-amber-500" /> {isVi ? exp.duration_vi : exp.duration}</div>
               {exp.maxAltitude && <div className="flex items-center gap-2"><Mountain className="w-4 h-4 text-amber-500" /> {isVi ? exp.maxAltitude_vi : exp.maxAltitude}</div>}
            </div>
            <div className="pt-6">
              <button 
                onClick={scrollToBooking}
                className="bg-white text-emerald-950 hover:bg-amber-500 px-10 py-4 rounded-xl font-black uppercase text-xs tracking-[0.2em] transition-all transform hover:scale-105 shadow-2xl flex items-center gap-2"
              >
                {t.btn_book_now}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 flex flex-col gap-20">
          {/* Gallery Section */}
          {exp.gallery && exp.gallery.length >= 3 && (
            <section className="space-y-8">
              <h2 className="text-3xl font-black uppercase tracking-wider flex items-center gap-3">
                <ImageIcon className="w-7 h-7 text-amber-500" />
                {isVi ? 'Thư viện ảnh' : 'Visual Journey'}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 md:grid-rows-2 gap-2 md:gap-4 aspect-[4/3] md:aspect-video lg:aspect-[16/8]">
                <div className="col-span-2 md:row-span-2 rounded-2xl md:rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm group relative">
                  <img src={exp.gallery[0]} alt={`${exp.name} - image 1`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="col-span-1 md:row-span-1 rounded-xl md:rounded-[1.5rem] overflow-hidden border border-slate-200 shadow-sm group relative">
                  <img src={exp.gallery[1]} alt={`${exp.name} - image 2`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="col-span-1 md:row-span-1 rounded-xl md:rounded-[1.5rem] overflow-hidden border border-slate-200 shadow-sm group relative">
                  <img src={exp.gallery[2]} alt={`${exp.name} - image 3`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>
              </div>
            </section>
          )}

          {/* Overview Section */}
          <section className="space-y-6">
            <h2 className="text-3xl font-black uppercase tracking-wider">{t.product_overview}</h2>
            <div className="text-xl text-slate-600 leading-relaxed font-medium whitespace-pre-line">{isVi ? exp.description_vi : exp.description}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
              {(isVi ? exp.highlights_vi : exp.highlights).map((h, i) => (
                <div key={i} className="flex gap-4 p-5 bg-slate-100 rounded-2xl border border-slate-200 items-center">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-sm font-black text-slate-700 uppercase">{h}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Activity details Section */}
          <section className="space-y-12">
            <h2 className="text-3xl font-black uppercase tracking-wider">{t.product_details}</h2>
            <div className="flex flex-wrap gap-x-12 gap-y-10 pt-2">
              {(isVi ? exp.takeOffZone_vi : exp.takeOffZone) && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Điểm cất cánh' : 'Take-off Zone'}</h4>
                  <p className="text-base font-bold text-slate-900 leading-snug">{isVi ? exp.takeOffZone_vi : exp.takeOffZone}</p>
                </div>
              )}
              {(isVi ? exp.landingZone_vi : exp.landingZone) && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Điểm hạ cánh' : 'Landing Zone'}</h4>
                  <p className="text-base font-bold text-slate-900 leading-snug">{isVi ? exp.landingZone_vi : exp.landingZone}</p>
                </div>
              )}
              {exp.distance && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Tổng quãng đường' : 'Total Distance'}</h4>
                  <p className="text-base font-bold text-slate-900 leading-snug">{exp.distance}</p>
                </div>
              )}
              {(isVi ? exp.difficulty_vi : exp.difficulty) && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Độ khó' : 'Difficulty'}</h4>
                  <p className="text-base font-bold text-slate-900 leading-snug">{isVi ? exp.difficulty_vi : exp.difficulty}</p>
                </div>
              )}
              {(isVi ? exp.groupSize_vi : exp.groupSize) && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Số lượng khách' : 'Group Size'}</h4>
                  <p className="text-base font-bold text-slate-900 leading-snug">{isVi ? exp.groupSize_vi : exp.groupSize}</p>
                </div>
              )}
              {exp.weatherDependency && (
                <div className="space-y-1.5 min-w-[150px] max-w-[200px]">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{isVi ? 'Phụ thuộc thời tiết' : 'Weather Dependency'}</h4>
                  <p className={`text-base font-black uppercase ${exp.weatherDependency === 'Low' ? 'text-emerald-600' : exp.weatherDependency === 'High' ? 'text-rose-600' : 'text-amber-600'}`}>
                    {isVi ? exp.weatherDependency_vi : exp.weatherDependency}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Program Section */}
          {exp.itinerary && exp.itinerary.length > 0 && (
            <section className="space-y-10 pt-4">
              <h2 className="text-3xl font-black uppercase tracking-wider">{t.product_program}</h2>
              <div className="relative pl-10 space-y-10">
                <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-slate-100" />
                {exp.itinerary.map((item, i) => (
                  <div key={i} className="relative flex items-start gap-6">
                    <div className="absolute -left-10 flex items-center justify-center w-6 h-6 bg-white border-2 border-amber-500 rounded-full z-10 shadow-sm">
                      <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    </div>
                    <div className="pt-0.5">
                      {item.time && <p className="text-base font-bold text-slate-950 mb-1">{item.time}</p>}
                      <p className="text-base font-semibold text-slate-700 leading-tight">{isVi ? item.activity_vi : item.activity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Included Section */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black uppercase tracking-wider">{t.product_included}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(isVi ? exp.included_vi : exp.included).map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full"><Check className="w-3.5 h-3.5 text-emerald-700" /></div>
                  <span className="text-sm font-semibold text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Safety Section */}
          <section className="bg-slate-50 p-10 md:p-14 rounded-[3rem] border border-slate-200 space-y-8">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl font-black uppercase tracking-wider flex items-center gap-3">
                <Shield className="w-8 h-8 text-emerald-950" />
                {t.product_safety}
              </h2>
              <p className="text-slate-500 font-medium">{t.product_safety_sub}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(isVi ? exp.safety_vi : exp.safety).map((s, i) => (
                <div key={i} className="flex gap-4">
                  <UserCheck className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <p className="text-sm font-bold text-slate-900 leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar / Booking Form */}
        <aside className="space-y-8" id="booking-section">
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 sticky top-32">
            <h3 className="text-2xl font-black text-slate-900 mb-2">{t.booking_form}</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-8">
              {t.booking_from} <span className="text-amber-600 text-lg ml-1">{exp.currency === 'USD' ? '$' : ''}{exp.price.toLocaleString()}{exp.currency !== 'USD' ? ` ${exp.currency}` : ''}</span>
            </p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Calendar className="w-3 h-3" /> {t.booking_date}</label>
                <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Clock className="w-3 h-3" /> {t.booking_time}</label>
                <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none">
                  <option value="">{isVi ? '-- Chọn giờ --' : '-- Select Time --'}</option>
                  <option value="08:00">08:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="13:30">01:30 PM</option>
                  <option value="15:30">03:30 PM</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Users className="w-3 h-3" /> {t.booking_group}</label>
                <div className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl px-4 py-1">
                  <button onClick={() => setParticipants(Math.max(1, participants - 1))} className="p-2 text-slate-400 hover:text-amber-600"><PlusCircle className="w-5 h-5 rotate-45" /></button>
                  <span className="flex-grow text-center font-bold">{participants}</span>
                  <button onClick={() => setParticipants(participants + 1)} className="p-2 text-slate-400 hover:text-amber-600"><PlusCircle className="w-5 h-5" /></button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Truck className="w-3 h-3" /> {t.booking_pickup}</label>
                <input type="text" placeholder={isVi ? "Ví dụ: Khách sạn Sapa" : "e.g. Sapa Hotel"} value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" />
              </div>
              <div className="pt-6 border-t border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">{isVi ? 'Tổng cộng' : 'Total Price'}</span>
                  <span className="text-2xl font-black text-emerald-950">{totalPrice.toLocaleString()} {exp.currency}</span>
                </div>
                <button onClick={handleWhatsAppBooking} className="w-full bg-emerald-950 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-amber-500 hover:text-emerald-950 transition-all active:scale-95 shadow-xl">
                  <MessageCircle className="w-5 h-5" /> {t.booking_wa_btn}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProductDetail;
