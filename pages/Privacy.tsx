
import React from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { TRANSLATIONS } from '../constants';

const Privacy: React.FC = () => {
  const location = useLocation();
  const isVi = location.pathname.startsWith('/vi');
  const t = TRANSLATIONS[isVi ? 'vi' : 'en'];

  return (
    <div className="bg-white py-20 min-h-screen text-left">
      <SEO title={t.privacy_title} description={t.privacy_title} />
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <h1 className="text-4xl font-black text-slate-900">{t.privacy_title}</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 leading-relaxed">
          {isVi ? (
            <>
              <p>Quyền riêng tư của bạn rất quan trọng với chúng tôi. Chính sách này mô tả cách chúng tôi thu thập và sử dụng dữ liệu.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">1. Thu thập dữ liệu</h2>
              <p>Chúng tôi thu thập thông tin bạn cung cấp qua các biểu mẫu, bao gồm tên, email, số điện thoại và sở thích đặt chỗ.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">2. Sử dụng thông tin</h2>
              <p>Thông tin được sử dụng duy nhất để hỗ trợ yêu cầu đặt chỗ và trao đổi qua WhatsApp/Email.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">3. Chia sẻ với bên thứ ba</h2>
              <p>Chúng tôi không bán dữ liệu của bạn. Dữ liệu chỉ được chia sẻ với các đối tác vận hành cụ thể để xác nhận chuyến đi của bạn.</p>
            </>
          ) : (
            <>
              <p>Your privacy is important to us. This policy describes how Sapa Paragliding Adventure collects and uses your data.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">1. Data Collection</h2>
              <p>We collect information provided voluntarily through our enquiry forms, including name, email, phone number, and booking preferences.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">2. Use of Information</h2>
              <p>Information is used solely to facilitate your booking request and communicate with you via WhatsApp or Email.</p>
              <h2 className="text-xl font-bold text-slate-900 pt-4">3. Third-Party Sharing</h2>
              <p>We do not sell your data. We only share it with vetted adventure operators to ensure your experience is confirmed and safe.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
