
import React from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { TRANSLATIONS } from '../constants';

const Terms: React.FC = () => {
  const location = useLocation();
  const isVi = location.pathname.startsWith('/vi');
  const t = TRANSLATIONS[isVi ? 'vi' : 'en'];

  return (
    <div className="bg-white py-20 min-h-screen text-left">
      <SEO title={t.terms_title} description={t.terms_title} />
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <h1 className="text-4xl font-black text-slate-900">{t.terms_title}</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 leading-relaxed">
          {isVi ? (
            <>
              <p>Chào mừng bạn đến với Sapa Paragliding Adventure. Bằng việc sử dụng website của chúng tôi, bạn đồng ý với các điều khoản sau.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">1. Vai trò Đặt chỗ & Đại lý</h2>
              <p>Sapa Paragliding Adventure hoạt động như một Đại lý Du lịch Trực tuyến (OTA). Chúng tôi kết nối du khách quốc tế và các đối tác vận hành địa phương chuyên nghiệp.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">2. An toàn & Rủi ro</h2>
              <p>Các môn thể thao mạo hiểm luôn tiềm ẩn rủi ro. Mặc dù chúng tôi kiểm duyệt đối tác, người tham gia chịu hoàn toàn trách nhiệm về rủi ro. Bản miễn trừ trách nhiệm phải được ký tại địa điểm bay.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">3. Hủy do Thời tiết</h2>
              <p>Dù lượn phụ thuộc 100% vào thời tiết. Chuyến bay có thể bị hủy hoặc dời lịch đột xuất. Chúng tôi sẽ hoàn tiền đầy đủ hoặc đổi ngày trong trường hợp này.</p>
            </>
          ) : (
            <>
              <p>Welcome to Sapa Paragliding Adventure. By using our website and services, you agree to the following terms.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">1. Booking & Agency Role</h2>
              <p>Sapa Paragliding Adventure acts as an Online Travel Agency (OTA). We facilitate bookings between international travelers and certified local adventure operators.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">2. Safety & Risk</h2>
              <p>Adventure sports carry inherent risks. While we vet our partners for international safety certifications, participants assume all liability. Detailed waivers must be signed with the operating partner on-site.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">3. Weather Cancellations</h2>
              <p>Paragliding is 100% weather-dependent. Flights may be canceled or rescheduled on short notice. Full refunds or alternative dates will be offered in such cases.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Terms;
