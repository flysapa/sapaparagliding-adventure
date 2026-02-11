
import { Experience, BlogPost, Review, BlogCategory } from './types';

// Global WhatsApp Configuration
export const GLOBAL_WA_NUMBER = '84584146688';
export const SUPPORT_EMAIL = "sapaparagliding.adventure@gmail.com";

/**
 * Returns the global WhatsApp redirect URL with a prefilled message
 */
export const getWhatsAppUrl = (message: string) => {
  return `https://wa.me/${GLOBAL_WA_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    id: 'cat1',
    slug: 'paragliding-guide',
    name: 'Paragliding Guide',
    name_vi: 'Hướng dẫn dù lượn',
    description: 'Expert advice, technical tips, and safety protocols for paragliding enthusiasts.',
    description_vi: 'Lời khuyên chuyên gia, mẹo kỹ thuật và quy trình an toàn cho người yêu thích dù lượn.',
    meta_title: 'Paragliding Guides & Expert Tips | Sapa Paragliding Adventure',
    meta_title_vi: 'Hướng dẫn Dù lượn & Lời khuyên Chuyên gia | Sapa Paragliding Adventure',
    meta_description: 'Learn everything you need to know about paragliding in Vietnam, from safety gear to advanced flight techniques.',
    meta_description_vi: 'Tìm hiểu mọi thứ bạn cần biết về dù lượn tại Việt Nam, từ trang bị an toàn đến kỹ thuật bay nâng cao.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b2',
    slug: 'tips-tandem-paragliding-sapa-first-timers-guide',
    language: 'en',
    title: 'Tips for Your Tandem Paragliding Adventure in Sapa: A First-Timer’s Guide',
    category_id: 'cat1',
    excerpt: 'Soaring through the clouds above the terraced rice fields of Sapa is a bucket-list experience that combines adrenaline with breathtaking serenity. At Sapa Paragliding Adventure, we specialize in turning that dream into a reality. If you’ve never flown before, you likely have a few butterflies in your stomach. Don\'t worry—that\'s part of the fun! Here is everything you need to know to ensure your first tandem flight is as smooth as the Sapa breeze.',
    content: '',
    sections: [
      {
        id: 'what-to-expect',
        heading: "What to Expect from a Tandem Paragliding Flight",
        image: "https://static.wixstatic.com/media/c96a67_eb3d0d94340c4a70a5f7e3667095b7c6~mv2.jpg",
        alt: "Tandem paragliding flight over Sapa rice terraces in Vietnam.",
        content: "Tandem paragliding means you are securely harnessed to a professional, certified pilot who handles all the technical aspects of the flight. You don't need any prior experience or knowledge of aerodynamics. It’s designed specifically for first-time flyers—if you can jog a few meters, you can fly! By preparing correctly, you turn a nervous moment into a comfortable, life-changing experience."
      },
      {
        id: 'tip-1',
        heading: "Tip 1: Don’t Worry About Experience",
        image: "https://static.wixstatic.com/media/c96a67_98a3fa126d0b4f5aace0312a45d7eeee~mv2.jpg",
        alt: "Sapa Paragliding Adventure pilot explaining safety instructions to a tourist.",
        content: "The most common misconception is that you need to \"steer\" or \"control\" the wing. You don’t! Your pilot handles the takeoff, the flight path, and the landing. Your only job is to listen to the pre-flight briefing and enjoy the view. You’ll find the experience is much smoother and more stable than most people imagine—it feels more like floating than falling."
      },
      {
        id: 'tip-2',
        heading: "Tip 2: Choose the Right Season & Time of Day",
        image: "https://static.wixstatic.com/media/c96a67_4c8baf4492c345718e72c9f198a13d92~mv2.jpg",
        alt: "Paragliding in Sapa during the sea of clouds season.",
        content: "Sapa’s landscape changes dramatically with the seasons. Morning flights are your best bet for catching the famous \"sea of clouds\" (biển mây). Afternoon flights offer golden lighting perfect for photography, highlighting the vibrant colors of the valley. Remember, weather conditions are more important than the specific month.\n\n👉 Check out our guide on the Best Months for Paragliding in Sa Pa to plan your trip."
      },
      {
        id: 'tip-3',
        heading: "Tip 3: Keep Running During Take-Off",
        image: "https://static.wixstatic.com/media/c96a67_602de499340d4b6c95f29c3ef53f3ab6~mv2.jpg",
        alt: "Tandem paragliding takeoff technique running into the wind.",
        content: "This is the most important rule: When the pilot says “Run,” you must move your legs forward naturally. Do not jump, sit down, or stop mid-way. Even when you feel the harness lifting you off the ground, keep \"walking in the air\" until your pilot says it’s okay to sit. Most first-time flyers stop too early because they feel the lift—trust the process and keep those legs moving!"
      },
      {
        id: 'tip-4',
        heading: "Tip 4: Wear the Right Clothing",
        image: "https://static.wixstatic.com/media/c96a67_0afbfa15d74445198d07743ee4188789~mv2.jpg",
        alt: "Proper footwear and clothing for paragliding in Sapa.",
        content: "What you wear affects your safety and comfort. You must wear closed-toe athletic shoes for the take-off run. Pair them with long pants and a light jacket, as it gets chilly at higher altitudes.\n\nAvoid: Flip-flops, high heels, and skirts or dresses.\n\nDon't forget: Sunglasses to protect your eyes from the wind and glare."
      },
      {
        id: 'tip-5',
        heading: "Tip 5: Eat Light & Stay Hydrated",
        image: "https://static.wixstatic.com/media/c96a67_604ac0b1dd204e06adb2bb4e481ea930~mv2.jpg",
        alt: "Staying hydrated before a paragliding flight in Sapa.",
        content: "Treat paragliding like a light workout. Don’t fly on an empty stomach, but avoid a heavy meal right before your flight to prevent motion sickness. Most importantly, stay hydrated with water but strictly avoid alcohol before flying. Safety and clarity are our top priorities."
      },
      {
        id: 'tip-6',
        heading: "Tip 6: Trust Your Pilot & Equipment",
        image: "https://static.wixstatic.com/media/c96a67_153aeac7f5304af59dd2e97d9a0429b1~mv2.jpg",
        alt: "Safety gear inspection by Sapa Paragliding Adventure.",
        content: "At Sapa Paragliding Adventure, safety is our obsession. Our pilots are highly trained and certified, and we perform rigorous equipment checks before every single flight. We monitor wind conditions constantly—if it isn’t 100% safe, we don’t fly. You are in professional hands."
      },
      {
        id: 'who-can-join',
        heading: "Who Can Join a Tandem Flight?",
        image: "https://static.wixstatic.com/media/c96a67_f30db55e104840069d593a43582db856~mv2.jpg",
        alt: "Diverse group of people enjoying tandem paragliding in Sapa.",
        content: "Paragliding is for everyone! From adventure seekers to those looking to conquer their fear of heights.\n\nWeight limit: Usually 30kg – 100kg.\n\nHealth: No serious heart conditions or recent major surgeries.\n\nBooking: We recommend booking in advance during peak season and keeping a \"buffer day\" in your itinerary in case of weather changes.\n\nReady to fly above the mountains of Sapa? Don't just look at the mountains—conquer them from the sky."
      }
    ],
    featured_image: 'https://static.wixstatic.com/media/c96a67_1a7a052669404fe3a492d5f7ce8f27d6~mv2.png',
    featured_image_alt: 'Tandem paragliding in Sapa, Vietnam',
    meta_title: '6 Tips for Your First Tandem Paragliding in Sapa | Guide',
    meta_description: 'Planning your first tandem paragliding flight in Sapa? Discover 7 essential tips for a safe and breathtaking flight over Muong Hoa Valley.',
    publish_date: 'Feb 10, 2026',
    author: 'Sapa Paragliding Adventure Team',
    status: 'published',
    related_experience_slugs: ['paragliding-standard-flight', 'paramotor-experience-sapa-standard']
  },
  {
    id: 'b2_vi',
    slug: 'meo-bay-du-luon-doi-sapa-cho-nguoi-moi',
    language: 'vi',
    title: 'Bí kíp Chinh phục Dù lượn Đôi tại Sa Pa: Cẩm nang cho Người mới Bắt đầu',
    category_id: 'cat1',
    excerpt: 'Chao lượn giữa những tầng mây, ngắm nhìn những thửa ruộng bậc thang trải dài của Sa Pa là một trải nghiệm "phải thử" một lần trong đời—nơi sự phấn khích tột độ hòa quyện cùng cảm giác bình yên đến lạ kỳ. Tại Sapa Paragliding Adventure, chúng tôi chuyên biến giấc mơ đó của bạn thành hiện thực. Nếu bạn chưa bao giờ bay, cảm giác hồi hộp, "bồn chồn" trong lòng là điều khó tránh khỏi. Nhưng đừng lo, đó chính là một phần của niềm vui! Dưới đây là tất cả những gì bạn cần biết để đảm bảo chuyến bay đôi đầu tiên của mình diễn ra mượt mà như làn gió Sa Pa.',
    content: '',
    sections: [
      {
        id: 'vi-expect',
        heading: "Trải nghiệm bay dù lượn đôi có gì đặc biệt?",
        image: "https://static.wixstatic.com/media/c96a67_eb3d0d94340c4a70a5f7e3667095b7c6~mv2.jpg",
        alt: "Tandem paragliding flight over Sapa rice terraces in Vietnam.",
        content: "Bay dù lượn đôi (tandem) có nghĩa là bạn sẽ được kết nối an toàn với một phi công chuyên nghiệp, có bằng cấp—người sẽ xử lý toàn bộ các khía cạnh kỹ thuật của chuyến bay. Bạn không cần bất kỳ kinh nghiệm hay kiến thức nào về khí động học. Dịch vụ này được thiết kế dành riêng cho những người lần đầu bay—chỉ cần bạn có thể chạy bộ vài mét, bạn hoàn toàn có thể bay! Việc chuẩn bị đúng cách sẽ biến những giây phút lo lắng ban đầu thành một trải nghiệm thay đổi cuộc đời đầy thoải mái."
      },
      {
        id: 'vi-tip-1',
        heading: "Bí kíp 1: Đừng lo lắng về kinh nghiệm",
        image: "https://static.wixstatic.com/media/c96a67_98a3fa126d0b4f5aace0312a45d7eeee~mv2.jpg",
        alt: "Sapa Paragliding Adventure pilot explaining safety instructions to a tourist.",
        content: "Một quan niệm sai lầm phổ biến là bạn cần phải biết điều khiển hay lái cánh dù. Thực tế là không cần! Phi công của bạn sẽ đảm nhận việc cất cánh, lộ trình bay và hạ cánh. Nhiệm vụ duy nhất của bạn là lắng nghe hướng dẫn trước khi bay và tận hưởng tầm nhìn tuyệt đẹp. Bạn sẽ thấy trải nghiệm này êm ái và ổn định hơn tưởng tượng rất nhiều—cảm giác giống như đang trôi bồng bềnh hơn là đang rơi."
      },
      {
        id: 'vi-tip-2',
        heading: "Bí kíp 2: Chọn đúng mùa và thời điểm bay",
        image: "https://static.wixstatic.com/media/c96a67_4c8baf4492c345718e72c9f198a13d92~mv2.jpg",
        alt: "Paragliding in Sapa during the sea of clouds season.",
        content: "Cảnh sắc Sa Pa thay đổi ngoạn mục theo từng mùa. Những chuyến bay buổi sáng là lựa chọn tốt nhất để bạn bắt trọn khoảnh khắc biển mây danh bất hư truyền. Trong khi đó, các chuyến bay buổi chiều lại mang đến ánh sáng vàng rực rỡ, lý tưởng để chụp ảnh và tôn lên sắc màu sống động của thung lũng. Hãy nhớ rằng, điều kiện thời tiết quan trọng hơn cả tháng bạn đi.\n👉 Hãy tham khảo thêm hướng dẫn Các tháng bay dù lượn đẹp nhất tại Sa Pa để lên kế hoạch cho chuyến đi của bạn."
      },
      {
        id: 'vi-tip-3',
        heading: "Bí kíp 3: Luôn chạy khi cất cánh",
        image: "https://static.wixstatic.com/media/c96a67_602de499340d4b6c95f29c3ef53f3ab6~mv2.jpg",
        alt: "Tandem paragliding takeoff technique running into the wind.",
        content: "Đây là quy tắc quan trọng nhất: Khi phi công hô 'Chạy', bạn phải bước chân về phía trước một cách tự nhiên. Đừng nhảy, đừng ngồi xuống hay dừng lại giữa chừng. Ngay cả khi bạn cảm thấy đai an toàn đang nhấc mình rời khỏi mặt đất, hãy cứ tiếp tục bước đi trong không trung cho đến khi phi công báo rằng bạn đã có thể ngồi thoải mái. Nhiều người lần đầu bay thường dừng lại quá sớm vì cảm nhận được lực nâng—hãy tin tưởng vào quy trình và giữ cho đôi chân luôn cử động!"
      },
      {
        id: 'vi-tip-4',
        heading: "Bí kíp 4: Lựa chọn trang phục phù hợp",
        image: "https://static.wixstatic.com/media/c96a67_0afbfa15d74445198d07743ee4188789~mv2.jpg",
        alt: "Proper footwear and clothing for paragliding in Sapa.",
        content: "Trang phục ảnh hưởng trực tiếp đến sự an toàn và thoải mái của bạn. Bạn bắt buộc phải đi giày thể thao kín mũi để chạy đà cất cánh. Hãy kết hợp với quần dài và một chiếc áo khoác nhẹ vì trên cao nhiệt độ sẽ lạnh hơn. \nNên tránh: Dép tông, giày cao gót, váy ngắn hoặc váy dài.\nĐừng quên: Kính râm để bảo vệ mắt khỏi gió và ánh nắng chói chang."
      },
      {
        id: 'vi-tip-5',
        heading: "Bí kíp 5: Ăn nhẹ và uống đủ nước",
        image: "https://static.wixstatic.com/media/c96a67_604ac0b1dd204e06adb2bb4e481ea930~mv2.jpg",
        alt: "Staying hydrated before a paragliding flight in Sapa.",
        content: "Hãy coi việc bay dù lượn như một bài tập thể dục nhẹ nhàng. Đừng bay với cái bụng rỗng, nhưng cũng tránh ăn quá no ngay trước khi bay để ngăn ngừa cảm giác nôn nao. Quan trọng nhất là hãy uống đủ nước nhưng tuyệt đối không sử dụng đồ uống có cồn trước khi bay. Sự an toàn và tỉnh táo luôn là ưu tiên hàng đầu của chúng tôi."
      },
      {
        id: 'vi-tip-6',
        heading: "Bí kíp 6: Tin tưởng vào phi công và thiết bị",
        image: "https://static.wixstatic.com/media/c96a67_153aeac7f5304af59dd2e97d9a0429b1~mv2.jpg",
        alt: "Safety gear inspection by Sapa Paragliding Adventure.",
        content: "Tại Sapa Paragliding Adventure, an toàn là tôn chỉ tối thượng. Các phi công của chúng tôi đều được đào tạo bài bản, có chứng chỉ quốc tế và mọi thiết bị đều được kiểm tra nghiêm ngặt trước mỗi chuyến bay. Chúng tôi theo dõi điều kiện gió liên tục—nếu không an toàn 100%, chúng tôi sẽ không bay. Bạn đang ở trong vòng tay của những chuyên gia thực thụ."
      },
      {
        id: 'vi-who-can-join',
        heading: "Ai có thể tham gia bay dù lượn đôi?",
        image: "https://static.wixstatic.com/media/c96a67_f30db55e104840069d593a43582db856~mv2.jpg",
        alt: "Diverse group of people enjoying tandem paragliding in Sapa.",
        content: "Dù lượn dành cho tất cả mọi người! Từ những người ưa mạo hiểm đến những ai muốn chinh phục nỗi sợ độ cao.\nGiới hạn cân nặng: Thường từ 30kg – 100kg.\nSức khỏe: Không mắc các bệnh tim mạch nghiêm trọng hoặc vừa trải qua các cuộc phẫu thuật lớn.\nĐặt chỗ: Chúng tôi khuyên bạn nên đặt trước trong mùa cao điểm và nên dành ra một 'ngày dự phòng' trong lịch trình đề phòng trường hợp thời tiết thay đổi."
      }
    ],
    featured_image: 'https://static.wixstatic.com/media/c96a67_1a7a052669404fe3a492d5f7ce8f27d6~mv2.png',
    featured_image_alt: 'Tandem paragliding in Sapa, Vietnam',
    meta_title: '6 Mẹo cho lần đầu bay dù lượn đôi tại Sa Pa | Hướng dẫn',
    meta_description: 'Bạn đang lên kế hoạch cho chuyến bay dù lượn đầu tiên tại Sa Pa? Khám phá 6 mẹo thiết yếu để có chuyến bay an toàn.',
    publish_date: '10/02/2026',
    author: 'Sapa Paragliding Adventure Team',
    status: 'published',
    related_experience_slugs: ['paragliding-standard-flight', 'paramotor-experience-sapa-standard']
  }
];

export const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_experiences: "Experiences",
    nav_blog: "Blog",
    nav_about: "About",
    nav_contact: "Contact",
    btn_book_now: "Book Now",
    hero_title: "Paragliding & Adventure\nExperiences in Vietnam",
    hero_subtitle: "Your trusted booking platform for certified outdoor adventures.",
    featured_title: "Featured Adventures",
    featured_subtitle: "Hand-picked experiences vetted for safety and breathtaking views.",
    btn_view_all: "View All",
    trust_vet_title: "Vetted Partners",
    trust_vet_desc: "We only work with certified adventure operators.",
    trust_exp_title: "Local Experts",
    trust_exp_desc: "Guides with years of experience in Vietnam's terrain.",
    trust_price_title: "Fixed Pricing",
    trust_price_desc: "Clear, upfront costs with no hidden fees.",
    trust_audit_title: "Gear Audits",
    trust_audit_desc: "Regular equipment safety checks for all flights.",
    testimonials_title: "What Explorers Say",
    testimonials_subtitle: "Real stories from our adventure community.",
    inspiration_title: "Moments in Motion",
    inspiration_subtitle: "A collection of captured moments from our journeys and experiences.",
    cta_title: "Discover your next adventure\nin Vietnam",
    cta_subtitle: "Join Sapa Paragliding Adventure for an experience of a lifetime.\nCertified pilots and safe, curated routes across Vietnam.",
    footer_desc: "A trusted adventure booking platform connecting travelers with certified paragliding and outdoor experiences across Vietnam.",
    footer_exp: "Experiences",
    footer_connect: "Connect",
    footer_tandem: "Tandem Paragliding",
    footer_paramotor: "Paramotor Flights",
    footer_training: "Pilot Training",
    footer_safety: "Safety Standards",
    footer_copy: "© 2025 Sapa Paragliding Adventure. Vietnam Adventure Agency.",
    cat_all: "All",
    cat_label: "Category",
    filter_title: "Filter Results",
    filter_clear: "Clear Filters",
    no_results: "No results found",
    no_results_sub: "Try adjusting your filters.",
    product_overview: "Experience Overview",
    product_details: "Activity Details",
    product_program: "Program",
    product_itinerary: "Itinerary",
    product_included: "What's Included",
    product_suitable: "Suitable For",
    product_safety: "Safety & Standards",
    product_safety_sub: "Your safety is our absolute priority. We operate under strict international aviation guidelines for all adventure activities.",
    product_bring: "Good to Know",
    booking_form: "Booking form",
    booking_from: "Starting from",
    booking_date: "Preferred Date",
    booking_date_p1: "Preferred starting date",
    booking_time: "Preferred Time",
    booking_group: "Group Size",
    booking_addons: "Available Add-ons",
    booking_pickup: "Pick-up location",
    booking_pickup_sub: "If you can come directly to our office, please enter “Office”.",
    booking_wa_btn: "Book via WhatsApp",
    booking_wa_sub: "Instantly connect with a specialized agent.\nNo commitment until flight confirmation.",
    p1_note: "Note: The course only takes place on Friday, Saturday, and Sunday.",
    contact_title: "Sapa Paragliding Adventure\nLet's connect.",
    contact_sub: "Our team is ready to assist with individual bookings, groups, or long-term partnerships.",
    contact_email: "Email Channel",
    contact_wa: "WhatsApp Support",
    contact_wa_sub: "Global unified channel",
    form_booking: "Booking Enquiry",
    form_partner: "Operator Partner",
    form_f_name: "First Name",
    form_l_name: "Last Name",
    form_email: "Email",
    form_phone: "Phone",
    form_message: "Your Message",
    form_message_ph: "Tell us about your trip...",
    form_btn_start: "Start Conversation",
    form_co_name: "Company Name",
    form_person: "Contact Person",
    form_adv_type: "Adventure Type",
    form_web: "Website / Portfolio",
    form_intro: "Short Introduction",
    form_btn_apply: "Apply via WhatsApp",
    form_sub_note: "By submitting you confirm intent to communicate\non official WhatsApp channels.",
    redirect_title: "REDIRECTION",
    redirect_sub: "Completing your inquiry on WhatsApp. Ensure your app is installed.",
    about_hero: "About Sapa\nParagliding Adventure",
    about_who: "Who we are",
    about_what: "What we do",
    about_why: "Why travel with us",
    about_cta_title: "Discover your next adventure in Vietnam",
    about_cta_sub: "Explore our curated experiences and start planning an unforgettable journey.",
    about_point1_t: "Trusted local partners",
    about_point1_d: "We collaborate only with operators who meet strict standards for safety, professionalism, and experience. Quality always comes before quantity.",
    about_point2_t: "Clear, honest information",
    about_point2_d: "No vague promises or hidden details. Pricing, inclusions, locations, and requirements are presented transparently so you can book with confidence.",
    about_point3_t: "Built for international travelers",
    about_point3_d: "English-first content, simple booking flows, and responsive communication — designed to remove friction and uncertainty.",
    about_point4_t: "Adventure beyond the ordinary",
    about_point4_d: "Our focus is on meaningful experiences — moments that offer perspective, connection, and a sense of achievement, not just photos.",
    about_point5_t: "Room to grow with you",
    about_point5_d: "Whether it’s your first adventure or one of many, our platform is built to evolve alongside Vietnam’s growing outdoor and adventure scene.",
    blog_title: "Adventure Stories",
    blog_sub: "Practical advice, local insights, and safety tips for your high-adrenaline journey through the Vietnamese sky.",
    blog_btn: "Read Story",
    terms_title: "Terms & Conditions",
    privacy_title: "Privacy Policy",
    back_catalog: "Back to Catalog",
    exp_not_found: "Experience Not Found",
    blog_related: "Related Stories",
    blog_back: "Back to Blog",
    blog_cta_title: "Ready to take flight?",
    blog_cta_sub: "Check out our vetted paragliding experiences in Sapa.",
    cat_pg_guide: "Paragliding Guide"
  },
  vi: {
    nav_home: "Trang chủ",
    nav_experiences: "Trải nghiệm",
    nav_blog: "Blog",
    nav_about: "Về chúng tôi",
    nav_contact: "Liên hệ",
    btn_book_now: "Đặt ngay",
    hero_title: "Dù lượn & Phiêu lưu\nngoài trời tại Việt Nam",
    hero_subtitle: "Đặt trải nghiệm an toàn, rõ ràng và dễ dàng chỉ trong vài bước.",
    featured_title: "Trải nghiệm nổi bật",
    featured_subtitle: "Các hoạt động được chọn lọc kỹ, đảm bảo an toàn và mang lại góc nhìn ấn tượng nhất.",
    btn_view_all: "Xem tất cả",
    trust_vet_title: "Đối tác được kiểm duyệt",
    trust_vet_desc: "Chỉ hợp tác với đơn vị vận hành có chứng nhận và đạt tiêu chuẩn an toàn.",
    trust_exp_title: "Đội ngũ giàu kinh nghiệm",
    trust_exp_desc: "Hướng dẫn viên và phi công am hiểu địa hình và điều kiện bay tại Việt Nam.",
    trust_price_title: "Giá rõ ràng",
    trust_price_desc: "Niêm yết minh bạch, không phụ phí ẩn.",
    trust_audit_title: "Thiết bị đạt chuẩn",
    trust_audit_desc: "Tất cả thiết bị được kiểm tra định kỳ trước mỗi chuyến bay.",
    testimonials_title: "Cảm nhận của khách hàng",
    testimonials_subtitle: "Những trải nghiệm chân thực được chia sẻ bởi cộng đồng yêu khám phá của chúng tôi.",
    inspiration_title: "Khoảnh khắc đáng nhớ",
    inspiration_subtitle: "Những khung hình sống động ghi dấu các chuyến phiêu lưu đáng nhớ.",
    cta_title: "Sẵn sàng cho chuyến phiêu lưu tiếp theo?",
    cta_subtitle: "Bay cùng đội ngũ chuyên nghiệp, tận hưởng trải nghiệm an toàn và đáng nhớ tại Việt Nam.",
    footer_desc: "Nền tảng kết nối du khách với các trải nghiệm dù lượn và hoạt động ngoài trời an toàn trên khắp Việt Nam.",
    footer_exp: "Trải nghiệm",
    footer_connect: "Liên hệ",
    footer_tandem: "Dù lượn",
    footer_paramotor: "Dù động cơ",
    footer_training: "Học bay dù lượn",
    footer_safety: "Tiêu chuẩn an toàn",
    footer_copy: "© 2025 Sapa Paragliding Adventure. Đơn vị kết nối các trải nghiệm tại Việt Nam.",
    cat_all: "Tất cả",
    cat_label: "Danh mục",
    filter_title: "Lọc kết quả",
    filter_clear: "Xóa lọc",
    no_results: "Không có kết quả phù hợp",
    no_results_sub: "Bạn thử điều chỉnh bộ lọc để xem thêm lựa chọn khác nhé.",
    product_overview: "Tổng quan",
    product_details: "Chi tiết hoạt động",
    product_program: "Chương trình",
    product_itinerary: "Lịch trình",
    product_included: "Bao gồm",
    product_suitable: "Phù hợp với",
    product_safety: "An toàn & Tiêu chuẩn",
    product_safety_sub: "An toàn luôn là ưu tiên hàng đầu. Mọi hoạt động được thực hiện theo quy chuẩn nghiêm ngặt.",
    product_bring: "Cần chuẩn bị gì",
    booking_form: "Thông tin đặt chỗ",
    booking_from: "Giá từ",
    booking_date: "Chọn ngày",
    booking_date_p1: "Ngày dự kiến tham gia",
    booking_time: "Chọn giờ",
    booking_group: "Số người",
    booking_addons: "Dịch vụ bổ sung",
    booking_pickup: "Điểm đón",
    booking_pickup_sub: "Nếu bạn tự đến văn phòng của chúng tôi, vui lòng nhập “Văn phòng”.",
    booking_wa_btn: "Đặt qua WhatsApp",
    booking_wa_sub: "Trao đổi trực tiếp với tư vấn viên. Chỉ xác nhận đặt lịch khi bạn đồng ý.",
    p1_note: "Lưu ý: Khóa học chỉ diễn ra vào Thứ Sáu, Thứ Bảy và Chủ Nhật.",
    contact_title: "Liên hệ với chúng tôi",
    contact_sub: "Chúng tôi sẵn sàng hỗ trợ đặt chỗ cá nhân, nhóm hoặc hợp tác lâu dài.",
    contact_email: "Email",
    contact_wa: "WhatsApp",
    contact_wa_sub: "Kênh hỗ trợ nhanh chóng",
    form_booking: "Khách hàng",
    form_partner: "Đối tác",
    form_f_name: "Tên",
    form_l_name: "Họ",
    form_email: "Email",
    form_phone: "Số điện thoại",
    form_message: "Nội dung",
    form_message_ph: "Chia sẻ thêm về kế hoạch của bạn...",
    form_btn_start: "Gửi yêu cầu",
    form_co_name: "Tên công ty",
    form_person: "Người liên hệ",
    form_adv_type: "Loại hình hoạt động",
    form_web: "Website / Hồ sơ năng lực",
    form_intro: "Giới thiệu ngắn",
    form_btn_apply: "Gửi thông tin qua WhatsApp",
    form_sub_note: "Khi gửi thông tin, bạn đồng ý trao đổi qua kênh WhatsApp chính thức.",
    redirect_title: "Đang chuyển hướng",
    redirect_sub: "Bạn sẽ hoàn tất yêu cầu trên WhatsApp. Vui lòng đảm bảo ứng dụng đã được cài đặt.",
    about_hero: "Về Sapa\nParagliding Adventure",
    about_who: "Chúng tôi là ai",
    about_what: "Chúng tôi làm gì",
    about_why: "Vì sao chọn chúng tôi",
    about_cta_title: "Khám phá chuyến phiêu lưu của bạn",
    about_cta_sub: "Xem các trải nghiệm được chọn lọc và bắt đầu lên kế hoạch cho hành trình đáng nhớ.",
    about_point1_t: "Đối tác đạt chuẩn",
    about_point1_d: "Chúng tôi chỉ hợp tác với đơn vị đáp ứng tiêu chuẩn nghiêm ngặt về an toàn và chuyên nghiệp.",
    about_point2_t: "Thông tin rõ ràng",
    about_point2_d: "Giá cả, dịch vụ bao gồm và yêu cầu tham gia đều được trình bày minh bạch.",
    about_point3_t: "Quy trình đơn giản",
    about_point3_d: "Đặt chỗ dễ hiểu, phản hồi nhanh chóng, hạn chế tối đa sự phức tạp.",
    about_point4_t: "Trải nghiệm đáng giá",
    about_point4_d: "Không chỉ là một chuyến đi, mà là khoảnh khắc bạn thực sự cảm nhận được sự tự do và chinh phục.",
    about_point5_t: "Đồng hành lâu dài",
    about_point5_d: "Dù bạn là người mới hay đã nhiều lần bay, chúng tôi luôn sẵn sàng đồng hành.",
    blog_title: "Câu chuyện & Kinh nghiệm",
    blog_sub: "Chia sẻ thực tế, kinh nghiệm địa phương và lưu ý an toàn cho hành trình bay tại Việt Nam.",
    blog_btn: "Xem bài viết",
    terms_title: "Điều khoản sử dụng",
    privacy_title: "Chính sách bảo mật",
    back_catalog: "Quay lại danh sách",
    exp_not_found: "Không tìm thấy trải nghiệm phù hợp",
    blog_related: "Bài viết liên quan",
    blog_back: "Quay lại Blog",
    blog_cta_title: "Sẵn sàng cất cánh?",
    blog_cta_sub: "Khám phá các trải nghiệm dù lượn tại Sa Pa của chúng tôi.",
    cat_pg_guide: "Hướng dẫn dù lượn"
  }
};

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    slug: 'paragliding-standard-flight',
    name: 'Paragliding Experience in Sapa – Standard Flight',
    name_vi: 'Trải nghiệm Dù lượn Sapa – Chuyến bay Tiêu chuẩn',
    location: 'Sapa, Lao Cai, Vietnam',
    location_vi: 'Sa Pa, Lào Cai, Việt Nam',
    city: 'Sapa',
    city_vi: 'Sa Pa',
    price: 2390000,
    currency: 'VND',
    type: 'Paragliding',
    type_vi: 'Dù lượn',
    shortHighlight: 'Soar from Vietnam’s highest certified launch site and experience the region’s iconic valleys from the sky.',
    shortHighlight_vi: 'Bay từ điểm cất cánh cao nhất được cấp phép tại Việt Nam và ngắm nhìn thung lũng biểu tượng từ trên cao.',
    description: 'Take off from Vietnam’s highest certified paragliding launch site and glide peacefully above the breathtaking landscapes of northern Vietnam. The Standard Flight is designed for travelers who want to experience the thrill of paragliding in a safe, smooth, and comfortable way — no experience required.\n\nFlying tandem with an experienced pilot, you’ll float over terraced rice fields, winding rivers, and mountain ridgelines before landing gently in the wide, open Ta Van landing zone. Whether it’s your first flight or another highlight in your adventure journey, this experience offers a spectacular and worry-free way to see Sapa from above.',
    description_vi: 'Cất cánh từ điểm bay dù lượn cao nhất được cấp phép tại Việt Nam và lướt nhẹ nhàng trên khung cảnh hùng vĩ của miền Bắc Việt Nam. Chuyến bay Tiêu chuẩn được thiết kế cho những du khách muốn trải nghiệm cảm giác mạnh một cách an toàn và thoải mái — không cần kinh nghiệm.\n\nBay cùng phi công chuyên nghiệp, bạn sẽ lướt qua những thửa ruộng bậc thang, dòng sông uốn lượn và những dãy núi trùng điệp trước khi hạ cánh nhẹ nhàng tại bãi hạ Ta Vạn. Dù là lần đầu hay một cột mốc mới, đây là cách tuyệt vời nhất để ngắm nhìn Sa Pa.',
    highlights: [
      'Tandem flight with an experienced, certified pilot',
      'Vietnam’s Highest Certified Take-Off Site',
      'Smooth landing in Ta Van village',
      'Ideal for first-time flyers',
      'Pick-Up & Drop-Off Included'
    ],
    highlights_vi: [
      'Bay đôi cùng phi công chuyên nghiệp có bằng cấp',
      'Điểm cất cánh cao nhất được cấp phép tại Việt Nam',
      'Hạ cánh nhẹ nhàng tại bản Tả Van',
      'Lý tưởng cho người bay lần đầu',
      'Bao gồm xe đưa đón tận nơi'
    ],
    duration: 'Varies depending on weather conditions',
    duration_vi: 'Thay đổi tùy theo điều kiện thời tiết',
    image: 'https://static.wixstatic.com/media/9c5b42_81eb1bb76e594a559081923b7a2d54bd~mv2.jpg',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_bb768bf7caca42e19e077237c9fe071e~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_52e184787931481f8f67db51d738e84c~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_4c8baf4492c345718e72c9f198a13d92~mv2.jpg'
    ],
    featured: true,
    included: [
      'Pick-up and drop-off within Sapa town',
      'Tandem paragliding flight with certified pilot',
      'Full safety equipment (helmet, harness)',
      'Safety briefing before flight',
      'Insurance coverage',
      'Bottled water',
      'Small souvenir gift',
      'GoPro video footage (included)'
    ],
    included_vi: [
      'Xe đưa đón trong khu vực thị trấn Sa Pa',
      'Bay dù lượn đôi cùng phi công chuyên nghiệp',
      'Thiết bị an toàn đầy đủ (mũ bảo hiểm, đai ngồi)',
      'Hướng dẫn an toàn trước chuyến bay',
      'Bảo hiểm du lịch',
      'Nước uống đóng chai',
      'Quà lưu niệm nhỏ',
      'Video GoPro'
    ],
    excluded: ['Lunch', 'Personal Expenses'],
    excluded_vi: ['Bữa trưa', 'Chi phí cá nhân'],
    requirements: ['Age: 6+', 'No heart conditions'],
    requirements_vi: ['Tuổi: 6+', 'Không có bệnh tim mạch'],
    safety: [
      'Operated by certified pilots from Fly Sapa Paragliding',
      'International-standard safety equipment',
      'Insurance included for all participants',
      'Flights conducted only in suitable weather conditions'
    ],
    safety_vi: [
      'Vận hành bởi phi công chứng chỉ quốc tế từ Fly Sapa Paragliding',
      'Thiết bị an toàn tiêu chuẩn quốc tế',
      'Bảo hiểm cho mọi hành khách',
      'Chỉ bay khi điều kiện thời tiết đảm bảo'
    ],
    operator: 'Fly Sapa Paragliding',
    takeOffZone: 'Ham Rong Mountain, Sapa',
    takeOffZone_vi: 'Núi Hàm Rồng, Sa Pa',
    landingZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    landingZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    maxAltitude: 'Vietnam’s Highest Certified Take-Off Site',
    maxAltitude_vi: 'Điểm cất cánh cao nhất Việt Nam',
    weatherDependency: 'Medium',
    weatherDependency_vi: 'Trung bình',
    suitableFor: [
      'First-time paragliding participants',
      'Travelers seeking a scenic, high-impact experience with minimal physical effort',
      'Adventure seekers wanting a safe introduction to paragliding'
    ],
    suitableFor_vi: [
      'Người lần đầu bay dù lượn',
      'Du khách muốn ngắm cảnh hùng vĩ mà không cần gắng sức',
      'Người yêu phiêu lưu muốn bắt đầu an toàn'
    ],
    whatToBring: [
      'No prior paragliding experience required',
      'Basic physical fitness is sufficient',
      'Flight time and route depend on weather conditions',
      'Comfortable clothing and closed shoes recommended'
    ],
    whatToBring_vi: [
      'Không yêu cầu kinh nghiệm bay trước đó',
      'Sức khỏe cơ bản là đủ',
      'Thời gian bay và đường bay phụ thuộc thời tiết',
      'Nên mặc quần áo thoải mái và đi giày kín'
    ],
    addOns: [
      { name: 'Drone / Flycam Footage', name_vi: 'Quay Drone / Flycam', price: 500000, description: 'Aerial video capturing your flight from the outside', description_vi: 'Quay video từ trên cao bằng drone ghi lại toàn bộ hành trình' }
    ],
    transportationHighlight: 'Pick-Up & Drop-Off Included',
    transportationHighlight_vi: 'Bao gồm xe đưa đón tận nơi',
    order: 10
  },
  {
    id: 'sapa-paramotor-standard',
    slug: 'paramotor-experience-sapa-standard',
    name: 'Paramotor Experience in Sapa – Standard Flight',
    name_vi: 'Trải nghiệm Bay Dù động cơ Sa Pa – Chuyến bay Tiêu chuẩn',
    location: 'Sapa, Lao Cai, Vietnam',
    location_vi: 'Sa Pa, Lào Cai, Việt Nam',
    city: 'Sapa',
    city_vi: 'Sa Pa',
    price: 2390000,
    currency: 'VND',
    type: 'Paramotor',
    type_vi: 'Dù động cơ',
    shortHighlight: 'Smooth, no-run take-off with stable flights over the iconic Muong Hoa Valley.',
    shortHighlight_vi: 'Cất cánh nhẹ nhàng không cần chạy đà, bay ổn định trên thung lũng Mường Hoa.',
    description: 'Take off smoothly from our dedicated flight park in Ta Van village and enjoy over 12 minutes of powered flight above the breathtaking Muong Hoa Valley. Unlike traditional paragliding, paramotor flights require no running at launch and are far less affected by weather conditions — making the experience more relaxed, predictable, and accessible.\n\nThis experience is ideal for first-timers, families, and groups. Everyone can stay together at the take-off area, watch each flight, and share the excitement as it unfolds. Once airborne, sit back comfortably while your certified pilot handles everything, gliding effortlessly above terraced rice fields, rivers, and local villages for a truly immersive aerial perspective of Sapa.',
    description_vi: 'Cất cánh nhẹ nhàng từ sân bay chuyên dụng tại bản Tả Van và tận hưởng hơn 12 phút bay động cơ trên thung lũng Mường Hoa hùng vĩ. Khác với dù lượn truyền thống, paramotor không cần chạy đà khi cất cánh và ít bị ảnh hưởng bởi thời tiết — giúp trải nghiệm thư giãn và ổn định hơn.\n\nTrải nghiệm này lý tưởng cho người bay lần đầu, gia đình và nhóm bạn. Mọi người có thể ở cùng nhau tại khu vực cất cánh, theo dõi từng chuyến bay và chia sẻ niềm vui. Khi đã lên không trung, bạn chỉ cần ngồi thoải mái trong khi phi công chuyên nghiệp xử lý mọi việc.',
    highlights: [
      'Smooth, no-run take-off',
      'Stable, weather-resilient flights',
      'Group-friendly experience',
      'Scenic Muong Hoa Valley views',
      'Comfortable seated flight'
    ],
    highlights_vi: [
      'Cất cánh nhẹ nhàng, không cần chạy đà',
      'Bay ổn định, ít phụ thuộc thời tiết',
      'Phù hợp cho nhóm đông người',
      'Tầm nhìn tuyệt đẹp thung lũng Mường Hoa',
      'Đai ngồi bay thoải mái'
    ],
    duration: '12-15 minutes flight time',
    duration_vi: 'Thời gian bay 12-15 phút',
    image: 'https://static.wixstatic.com/media/c96a67_7b1eb86436094cd88d3a25880ad89689~mv2.png',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_c95ccdb07de1421b82fed4ae4fe655d3~mv2.png',
      'https://static.wixstatic.com/media/c96a67_162ef13d71b4473aa8d2094f44803c32~mv2.avif',
      'https://static.wixstatic.com/media/c96a67_64452cfb7f874544b256a13fccf57752~mv2.jpg'
    ],
    featured: true,
    included: [
      'Hotel pickup & drop-off (Sapa town)',
      'Certified paramotor pilot',
      'Full safety equipment & briefing',
      'Flight insurance',
      'Bottled water',
      'Small souvenir',
      'Flight certificate',
      'GoPro footage'
    ],
    included_vi: [
      'Xe đưa đón tại khách sạn (Sa Pa)',
      'Phi công paramotor chuyên nghiệp',
      'Thiết bị an toàn & hướng dẫn đầy đủ',
      'Bảo hiểm bay',
      'Nước uống',
      'Quà lưu niệm',
      'Chứng chỉ bay',
      'Video GoPro'
    ],
    excluded: ['Personal meals', 'Gratuities'],
    excluded_vi: ['Bữa ăn cá nhân', 'Tiền tip'],
    requirements: [
      'No running required',
      'Suitable for all ages (with parental consent for minors)',
      'Basic physical health'
    ],
    requirements_vi: [
      'Không yêu cầu chạy đà',
      'Phù hợp mọi lứa tuổi (trẻ em cần sự đồng ý của cha mẹ)',
      'Sức khỏe cơ bản'
    ],
    safety: [
      'Certified Fly Sapa Paragliding pilots',
      'Regular engine and wing safety audits',
      'Seated flight configuration for maximum stability',
      'Comprehensive pre-flight safety briefing'
    ],
    safety_vi: [
      'Phi công Fly Sapa Paragliding chuyên nghiệp',
      'Kiểm định an toàn động cơ và cánh dù định kỳ',
      'Cấu hình bay đai ngồi đảm bảo ổn định tối đa',
      'Hướng dẫn an toàn chi tiết trước khi bay'
    ],
    operator: 'Fly Sapa Paragliding',
    takeOffZone: 'Ta Van Village, Muong Hoa, Sapa',
    takeOffZone_vi: 'Bản Ta Vạn, Mường Hoa, Sa Pa',
    landingZone: 'Ta Van Village, Muong Hoa, Sapa',
    landingZone_vi: 'Bản Tả Van, Mường Hoa, Sa Pa',
    weatherDependency: 'Low',
    weatherDependency_vi: 'Thấp',
    suitableFor: [
      'First-timers and families',
      'Photography enthusiasts',
      'Large groups wanting to stay together'
    ],
    suitableFor_vi: [
      'Người bay lần đầu và gia đình',
      'Người đam mê nhiếp ảnh',
      'Nhóm đông người muốn đi cùng nhau'
    ],
    whatToBring: [
      'No running required',
      'Suitable for all ages (with parental consent for minors)',
      'Basic physical health',
      'No prior paragliding experience required',
      'Comfortable clothing and closed shoes recommended'
    ],
    whatToBring_vi: [
      'Không yêu cầu chạy đà',
      'Phù hợp với mọi lứa tuổi (trẻ em cần có sự đồng ý của cha mẹ)',
      'Sức khỏe thể chất cơ bản',
      'Không yêu cầu kinh nghiệm bay trước đó',
      'Nên mặc quần áo thoải mái và đi giày kín'
    ],
    addOns: [
      { name: 'Drone / Flycam Footage', name_vi: 'Quay Drone / Flycam', price: 500000, description: 'Aerial video capturing your flight from the outside', description_vi: 'Video từ trên cao ghi lại toàn cảnh chuyến bay' }
    ],
    transportationHighlight: 'Hotel Pickup & Drop-off Included',
    transportationHighlight_vi: 'Bao gồm xe đưa đón tại khách sạn',
    order: 20
  },
  {
    id: 'sapa-paramotor-extended',
    slug: 'paramotor-experience-sapa-extended',
    name: 'Paramotor Experience in Sapa – Extended Sapa Flight',
    name_vi: 'Trải nghiệm Bay Dù động cơ Sa Pa – Chuyến bay Mở rộng',
    location: 'Sapa, Lao Cai, Vietnam',
    location_vi: 'Sa Pa, Lào Cai, Việt Nam',
    city: 'Sapa',
    city_vi: 'Sa Pa',
    price: 3390000,
    currency: 'VND',
    type: 'Paramotor',
    type_vi: 'Dù động cơ',
    shortHighlight: 'Premium 20+ minute cross-country flight climbing to over 1,600m above Sapa.',
    shortHighlight_vi: 'Chuyến bay cao cấp trên 20 phút, leo lên độ cao 1,600m trên bầu trời Sa Pa.',
    description: 'Lift off smoothly from our flight park in Ta Van Village and enjoy an extended paramotor journey across the skies of Sapa. This premium flight takes you climbing to over 1,600 meters above sea level, covering more than 20 km and staying airborne for over 20 minutes — a true cross-country flying experience.\n\nUnlike shorter scenic flights, this route carries you high above Muong Hoa Valley, Sapa town, and the surrounding mountain ranges, offering wide, uninterrupted panoramic views that very few visitors ever get to see. Thanks to the powered paramotor, there is no running at take-off, minimal waiting time, and far fewer weather-related delays.\n\nSit back comfortably while your certified pilot handles everything, and enjoy a longer, smoother, and more immersive flight.',
    description_vi: 'Cất cánh nhẹ nhàng từ bản Tả Van và tận hưởng hành trình paramotor mở rộng trên bầu trời Sa Pa. Chuyến bay cao cấp này đưa bạn lên độ cao hơn 1,600m so với mực nước biển, hành trình dài hơn 20km và bay hơn 20 phút — trải nghiệm bay xuyên quốc gia thực thụ.\n\nKhác với các chuyến bay ngắn, lộ trình này đưa bạn lên cao hẳn thung lũng Mường Hoa, thị trấn Sa Pa và các dãy núi xung quanh, mang lại tầm nhìn toàn cảnh không giới hạn. Nhờ có động cơ, chuyến bay cất cánh dễ dàng, không cần chờ đợi lâu và ít bị trễ do thời tiết.\n\nNgồi thoải mái và tận hưởng chuyến bay dài hơn, mượt mà hơn.',
    highlights: [
      'Extended flight time (20+ minutes)',
      'Cross-country route over Sapa',
      'Max altitude over 1,600 m',
      'No running take-off',
      'Comfortable powered flight'
    ],
    highlights_vi: [
      'Thời gian bay dài (trên 20 phút)',
      'Lộ trình bay rộng khắp Sa Pa',
      'Độ cao tối đa trên 1,600m',
      'Không cần chạy đà cất cánh',
      'Bay động cơ êm ái, thoải mái'
    ],
    duration: '20-25 minutes flight time',
    duration_vi: 'Bay 20-25 phút',
    image: 'https://static.wixstatic.com/media/c96a67_24648df3994e4104af612b45ab4131b7~mv2.jpg',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_7b1eb86436094cd88d3a25880ad89689~mv2.png',
      'https://static.wixstatic.com/media/c96a67_90013c5cc803411db3730bfbc86ac7b7~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_91591b2f4c1c4ff99ea6e9e4efdda412~mv2.jpg'
    ],
    featured: true,
    included: [
      'Free pick-up and drop-off (Sapa town)',
      'Certified pilot & safety briefing',
      'Insurance coverage',
      'GoPro video recording',
      'Bottled water',
      'Small souvenir gift',
      'Flight certificate'
    ],
    included_vi: [
      'Xe đưa đón miễn phí tại Sa Pa',
      'Phi công chuyên nghiệp & hướng dẫn an toàn',
      'Bảo hiểm du lịch',
      'Video GoPro hành trình',
      'Nước uống đóng chai',
      'Quà lưu niệm nhỏ',
      'Chứng chỉ bay'
    ],
    excluded: ['Personal meals', 'Gratuities'],
    excluded_vi: ['Bữa ăn cá nhân', 'Tiền tip'],
    requirements: [
      'Suitable for all ages (with parental consent for minors)',
      'Basic physical health'
    ],
    requirements_vi: [
      'Phù hợp mọi lứa tuổi (trẻ em cần sự đồng ý của cha mẹ)',
      'Sức khỏe cơ bản'
    ],
    safety: [
      'Certified Fly Sapa Paragliding pilots',
      'International-standard engine and wing safety protocols',
      'Redundant flight monitoring systems',
      'Comprehensive pre-flight safety orientation'
    ],
    safety_vi: [
      'Phi công Fly Sapa Paragliding chuyên nghiệp',
      'Quy trình an toàn động cơ và cánh dù chuẩn quốc tế',
      'Hệ thống giám sát bay dự phòng',
      'Hướng dẫn an toàn toàn diện trước bay'
    ],
    operator: 'Fly Sapa Paragliding',
    takeOffZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    takeOffZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    landingZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    landingZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    maxAltitude: '1,600m ASL',
    maxAltitude_vi: '1,600m so với mực nước biển',
    weatherDependency: 'Low',
    weatherDependency_vi: 'Thấp',
    suitableFor: [
      'Adventure seekers',
      'Photography enthusiasts',
      'Extended flight enthusiasts'
    ],
    suitableFor_vi: [
      'Người yêu thích phiêu lưu',
      'Người đam mê nhiếp ảnh',
      'Người muốn bay lâu hơn'
    ],
    whatToBring: [
      'Suitable for all ages (with parental consent for minors)',
      'Basic physical health'
    ],
    whatToBring_vi: [
      'Phù hợp mọi lứa tuổi (trẻ em cần sự đồng ý của cha mẹ)',
      'Sức khỏe cơ bản'
    ],
    addOns: [
      { name: 'Drone / Flycam footage', name_vi: 'Quay Drone / Flycam', price: 500000, description: 'Aerial video capturing your flight from the outside', description_vi: 'Video từ trên cao ghi lại toàn cảnh chuyến bay' }
    ],
    transportationHighlight: 'Free Pick-Up & Drop-Off Included',
    transportationHighlight_vi: 'Bao gồm xe đưa đón miễn phí',
    order: 25
  },
  {
    id: 'sapa-trek-fly-tour',
    slug: 'trek-fly-tour-sapa',
    name: 'Trek & Fly Tour in Sapa – Valley Hike & Paramotor Flight',
    name_vi: 'Tour Trek & Fly Sa Pa – Đi bộ Thung lũng & Bay Paramotor',
    location: 'Sapa, Lao Cai, Vietnam',
    location_vi: 'Sa Pa, Lào Cai, Việt Nam',
    city: 'Sapa',
    city_vi: 'Sa Pa',
    price: 120,
    currency: 'USD',
    type: 'Trek & Fly',
    type_vi: 'Trek & Fly',
    shortHighlight: 'Authentic valley trek through ethnic villages combined with a scenic paramotor flight.',
    shortHighlight_vi: 'Tour đi bộ thung lũng bản làng dân tộc kết hợp bay paramotor ngắm cảnh.',
    description: 'Combine an authentic trek through Sapa’s most scenic valleys with a memorable paramotor flight above the iconic Muong Hoa rice terraces.\n\nThis small-group experience begins with a guided hike through Y Linh Ho, Lao Chai, and Ta Van villages, where you’ll walk along terraced fields, rivers, and local ethnic communities. After the trek, you’ll transfer to the take-off site and enjoy a smooth, adrenaline-free paramotor flight, offering a unique aerial perspective of the landscapes you explored on foot.\n\nDesigned for travelers who want both cultural immersion and a once-in-a-lifetime view from the sky, the Trek & Fly Tour balances gentle adventure, comfort, and unforgettable scenery in one seamless day.',
    description_vi: 'Kết hợp chuyến trekking thực thụ qua những thung lũng đẹp nhất Sa Pa với chuyến bay paramotor đáng nhớ trên những ruộng bậc thang Mường Hoa.\n\nTrải nghiệm nhóm nhỏ này bắt đầu bằng việc đi bộ qua các bản Ý Linh Hồ, Lao Chải và Ta Vạn, nơi bạn sẽ dạo bước giữa những thửa ruộng, dòng suối và cộng đồng dân tộc thiểu số. Sau đó, bạn sẽ chuyển sang khu vực bay để tận hưởng chuyến bay paramotor nhẹ nhàng, mang lại góc nhìn từ trên cao độc đáo về những nơi bạn vừa đi qua.\n\nĐược thiết kế cho những du khách muốn vừa trải nghiệm văn hóa, vừa muốn ngắm cảnh từ bầu trời, tour Trek & Fly cân bằng giữa phiêu lưu nhẹ nhàng, sự thoải mái và cảnh đẹp khó quên.',
    highlights: [
      'Extended flight time (15–20 minutes)',
      'Cross-country route over Sapa valleys',
      'Max altitude over 1,600 m',
      'No running take-off required',
      'Comfortable powered flight'
    ],
    highlights_vi: [
      'Thời gian bay mở rộng (15–20 phút)',
      'Lộ trình bay trên các thung lũng Sa Pa',
      'Độ cao tối đa trên 1,600m',
      'Không cần chạy đà cất cánh',
      'Bay động cơ êm ái, đai ngồi thoải mái'
    ],
    duration: '6–8 hours',
    duration_vi: '6–8 tiếng',
    distance: '~8–12 km',
    groupSize: '5–10 participants',
    groupSize_vi: '5–10 khách',
    difficulty: 'Moderate',
    difficulty_vi: 'Trung bình',
    image: 'https://static.wixstatic.com/media/c96a67_fec590e1bedf45dcb9e31d517b06c89d~mv2.jpeg',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_7b1eb86436094cd88d3a25880ad89689~mv2.png',
      'https://static.wixstatic.com/media/c96a67_64452cfb7f874544b256a13fccf57752~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_2902a8eb65724f11ab07d46c36e8b7b8~mv2.jpg'
    ],
    featured: true,
    included: [
      'English-speaking local trekking guide',
      'Hotel pickup & drop-off (Sapa town)',
      'Bottled water, light snacks, packed lunch',
      'First-aid kit and guide insurance',
      'Paramotor flight (15–20 minutes)',
      'Certified pilot & full safety equipment',
      'GoPro photos & video',
      'Flight certificate & souvenir'
    ],
    included_vi: [
      'Hướng dẫn viên trek tiếng Anh/Việt bản địa',
      'Xe đưa đón tại khách sạn (Sa Pa)',
      'Nước uống, đồ ăn nhẹ, bữa trưa dã ngoại',
      'Bộ sơ cứu và bảo hiểm hướng dẫn',
      'Bay Paramotor (15–20 phút)',
      'Phi công chuyên nghiệp & thiết bị an toàn',
      'Ảnh & video GoPro',
      'Chứng chỉ bay & quà lưu niệm'
    ],
    excluded: ['Personal gear', 'Tips for guides'],
    excluded_vi: ['Thiết bị cá nhân', 'Tiền tip hướng dẫn viên'],
    requirements: ['Suitable for most fitness levels', 'Comfortable hiking shoes required'],
    requirements_vi: ['Phù hợp với hầu hết mức độ thể lực', 'Cần giày leo núi thoải mái'],
    safety: [
      'Certified Fly Sapa Paragliding pilots',
      'Experienced local trekking guides',
      'Flight and trekking insurance included',
      'Vetted equipment and route safety checks'
    ],
    safety_vi: [
      'Phi công Fly Sapa Paragliding chuyên nghiệp',
      'Hướng dẫn viên trek bản địa giàu kinh nghiệm',
      'Bao gồm bảo hiểm bay và trekking',
      'Kiểm tra an toàn thiết bị và lộ trình kỹ lưỡng'
    ],
    operator: 'Fly Sapa Paragliding',
    takeOffZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    takeOffZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    landingZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    landingZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    itinerary: [
      { time: '08:00', activity: 'Meet & pickup in Sapa', activity_vi: 'Gặp gỡ và đón khách tại Sa Pa' },
      { time: '08:30', activity: 'Start trekking from Y Linh Ho', activity_vi: 'Bắt đầu trekking từ Ý Linh Hồ' },
      { time: '10:15', activity: 'Visit Lao Chai village', activity_vi: 'Thăm bản Lao Chải' },
      { time: '12:00', activity: 'Arrive at Ta Van village', activity_vi: 'Đến bản Tả Van' },
      { time: '13:00', activity: 'Transfer to paramotor take-off site', activity_vi: 'Di chuyển đến bãi cất cánh paramotor' },
      { time: '13:30', activity: 'Paramotor flight experience (15–20 min)', activity_vi: 'Trải nghiệm bay paramotor (15–20 phút)' },
      { time: '14:30', activity: 'Photo time & relaxation', activity_vi: 'Nghỉ ngơi và chụp ảnh' },
      { time: '15:00', activity: 'Transfer back to Sapa', activity_vi: 'Di chuyển về lại Sa Pa' }
    ],
    suitableFor: ['Cultural explorers', 'Nature lovers', 'Adventure seekers'],
    suitableFor_vi: ['Khám phá văn hóa', 'Người yêu thiên nhiên', 'Người thích phiêu lưu'],
    whatToBring: [
      'Suitable for most fitness levels',
      'Comfortable hiking shoes required'
    ],
    whatToBring_vi: [
      'Phù hợp với hầu hết mức độ thể lực',
      'Cần giày leo núi thoải mái'
    ],
    order: 35
  },
  {
    id: 'sapa-paragliding-discovery-lesson',
    slug: '3-hour-paragliding-discovery-lesson-sapa',
    name: '3-Hour Paragliding Discovery Lesson in Sapa',
    name_vi: 'Lớp học Khám phá Dù lượn 3 tiếng tại Sa Pa',
    location: 'Fly Sapa Landing Zone – Ta Van Village, Muong Hoa, Sapa, Vietnam',
    location_vi: 'Bãi hạ Fly Sapa – Bản Tả Van, Sa Pa, Việt Nam',
    city: 'Sapa',
    city_vi: 'Sa Pa',
    price: 3390000,
    currency: 'VND',
    type: 'Training',
    type_vi: 'Học bay dù lượn',
    shortHighlight: 'Your first real step into the world of human flight. Learn fundamentals and perform short solo flights.',
    shortHighlight_vi: 'Bước chân đầu tiên vào thế giới bầu trời. Học những điều cơ bản và thực hiện chuyến bay đơn ngắn.',
    description: 'Your first real step into the world of human flight.\n\nThis immersive 3-hour paragliding discovery lesson is designed for complete beginners who want more than a sightseeing flight. Guided by certified instructors, you’ll learn the fundamentals of paragliding, practice real take-offs, and perform short solo flights in a safe, controlled environment — all set in one of Sapa’s most beautiful mountain valleys.',
    description_vi: 'Bước chân thực sự đầu tiên của bạn vào bầu trời.\n\nLớp học khám phá dù lượn kéo dài 3 tiếng này được thiết kế cho những người mới bắt đầu muốn trải nghiệm nhiều hơn một chuyến bay ngắm cảnh. Dưới sự hướng dẫn của các huấn luyện viên chuyên nghiệp, bạn sẽ học những điều cơ bản, thực hành cất cánh thực tế và thực hiện các chuyến bay đơn ngắn trong môi trường an toàn, có kiểm soát — tại một trong những thung lũng đẹp nhất Sa Pa.',
    highlights: [
      '3-Hour Immersive Lesson',
      'Small Group (Max 5 participants)',
      'Instructor-Guided Solo Flights',
      'All Equipment Included',
      'Beginner Handbook Included',
      'Hotel Pickup & Drop-Off'
    ],
    highlights_vi: [
      'Lớp học chuyên sâu 3 tiếng',
      'Nhóm nhỏ (Tối đa 5 người)',
      'Bay đơn có hướng dẫn của HLV',
      'Bao gồm toàn bộ thiết bị',
      'Tặng sổ tay cho người mới bắt đầu',
      'Bao gồm xe đưa đón'
    ],
    duration: '3 hours (Lesson), 4-5 hours (Total)',
    duration_vi: '3 tiếng học (Tổng 4-5 tiếng)',
    groupSize: 'Max 5 participants',
    groupSize_vi: 'Tối đa 5 khách',
    difficulty: 'Beginner',
    difficulty_vi: 'Người mới bắt đầu',
    image: 'https://static.wixstatic.com/media/9c5b42_ed3d3ae935d14896bb0f0df25a9cdf6a~mv2.jpg',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_db27e3dc70934aeab7f0472b13151b4b~mv2.jpg',
      'https://static.wixstatic.com/media/9c5b42_a544f953769745899519f9a722a3b047~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_a94dd5ddacf24ebc8e6f437932b4dce0~mv2.png'
    ],
    featured: true,
    included: [
      'Professional paragliding lesson',
      'Full paragliding equipment',
      'Certified instructors & support crew',
      'Hotel pickup & drop-off (Sapa area)',
      'Beginner handbook (take home)',
      'Drinking water',
      'Sports insurance',
      'Completion certificate'
    ],
    included_vi: [
      'Lớp học dù lượn chuyên nghiệp',
      'Toàn bộ thiết bị dù lượn',
      'HLV chuyên nghiệp & đội ngũ hỗ trợ',
      'Xe đưa đón tại khách sạn (khu vực Sa Pa)',
      'Sổ tay hướng dẫn người mới',
      'Nước uống',
      'Bảo hiểm thể thao',
      'Chứng chỉ hoàn thành'
    ],
    excluded: ['Lunch', 'Personal snacks'],
    excluded_vi: ['Bữa trưa', 'Đồ ăn nhẹ cá nhân'],
    requirements: [
      'Beginner – No prior experience required',
      'Age: 15+',
      'Basic physical fitness'
    ],
    requirements_vi: [
      'Mới bắt đầu – Không yêu cầu kinh nghiệm',
      'Tuổi: 15+',
      'Sức khỏe cơ bản'
    ],
    safety: [
      'Supervised by certified instructors from Fly Sapa Paragliding',
      'Controlled low-altitude environment for safety',
      'Regular equipment safety audits',
      'Progressive learning path for absolute beginners'
    ],
    safety_vi: [
      'Giám sát bởi HLV chuyên nghiệp từ Fly Sapa Paragliding',
      'Môi trường bay thấp có kiểm soát an toàn',
      'Kiểm định thiết bị định kỳ',
      'Lộ trình học lũy tiến cho người mới hoàn toàn'
    ],
    operator: 'Fly Sapa Paragliding',
    takeOffZone: 'Fly Sapa Landing Zone (Ground Practice)',
    takeOffZone_vi: 'Bãi hạ Fly Sapa (Thực hành mặt đất)',
    landingZone: 'Ta Van Village, Muong Hoa Valley, Sapa',
    landingZone_vi: 'Bản Tả Van, Thung lũng Mường Hoa, Sa Pa',
    itinerary: [
      /* Fixed: Removed duplicate 'activity' properties */
      { time: '', activity: 'Equipment Introduction & Basic Theory (30 mins)', activity_vi: 'Giới thiệu thiết bị & Lý thuyết cơ bản (30 phút)' },
      { time: '', activity: 'Ground Handling & Forward Launch Practice (1 hour)', activity_vi: 'Thực hành mặt đất & Kỹ thuật cất cánh (1 tiếng)' },
      { time: '', activity: 'Mini Solo Flights – Tow Technique (1 hour)', activity_vi: 'Bay đơn mini – Kỹ thuật kéo dù (1 tiếng)' },
      { time: '', activity: 'Review & Certification', activity_vi: 'Tổng kết & Trao chứng chỉ' },
      { time: '', activity: 'Optional Ceremonial Tandem Flight (Add-on)', activity_vi: 'Bay đôi kỷ niệm tùy chọn (Dịch vụ thêm)' }
    ],
    suitableFor: ['Adrenaline seekers', 'Travelers'],
    suitableFor_vi: ['Người tìm kiếm cảm giác mạnh', 'Khách du lịch'],
    whatToBring: [
      'Beginner – No prior experience required',
      'Age: 15+',
      'Basic physical fitness'
    ],
    whatToBring_vi: [
      'Người mới bắt đầu – Không yêu cầu kinh nghiệm',
      'Tuổi: 15+',
      'Sức khỏe cơ bản'
    ],
    addOns: [
      { name: 'Drone video', name_vi: 'Video Drone', price: 500000, description: 'Aerial video capturing your progress from the outside', description_vi: 'Video từ trên cao ghi lại quá trình luyện tập của bạn' },
      { name: 'Ceremonial tandem flight (high altitude)', name_vi: 'Chuyến bay đôi kỷ niệm (độ cao lớn)', price: 2000000, description: 'High-altitude tandem to celebrate your first day as a pilot', description_vi: 'Bay đôi ở độ cao lớn để chúc mừng ngày đầu làm phi công' }
    ],
    transportationHighlight: 'Hotel Pickup & Drop-Off Included',
    transportationHighlight_vi: 'Bao gồm xe đưa đón tại khách sạn',
    order: 40
  },
  {
    id: 'hanoi-p1-training',
    slug: 'paragliding-3-day-p1-training-hanoi',
    name: 'Paragliding 3-Day Training Course – P1 License (Near Hanoi)',
    name_vi: 'Khóa Đào tạo Dù lượn 3 Ngày – Bằng P1 (Gần Hà Nội)',
    location: 'Cao Son, Luong Son, Hoa Binh, Vietnam',
    location_vi: 'Cao Sơn, Lương Sơn, Hòa Bình, Việt Nam',
    city: 'Hoa Binh (Near Hanoi)',
    city_vi: 'Hòa Bình (Gần Hà Nội)',
    price: 700,
    currency: 'USD',
    type: 'Training',
    type_vi: 'Học bay dù lượn',
    shortHighlight: 'Get your international P1 license. Immersive 3-day course with equipment, accommodation, and certification included.',
    shortHighlight_vi: 'Sở hữu chứng chỉ P1 quốc tế. Khóa học 3 ngày chuyên sâu bao gồm thiết bị, lưu trú và chứng nhận.',
    description: 'If you’re serious about learning to fly on your own, this 3-day P1 paragliding training course is the ideal starting point.\n\nConducted near Hanoi by May Paragliding School, this immersive program takes you from basic theory to real mountain flights under full instructor supervision. Over three intensive days, you’ll build solid fundamentals, gain real airtime, and graduate with an internationally recognized FAI (IPPI P1) certification — all at a fraction of the cost compared to similar courses overseas.',
    description_vi: 'Nếu bạn nghiêm túc muốn học bay một mình, khóa đào tạo dù lượn P1 3 ngày này là điểm khởi đầu lý tưởng.\n\nĐược tổ chức gần Hà Nội bởi Trường dù lượn Mây, chương trình chuyên sâu này đưa bạn từ lý thuyết cơ bản đến các chuyến bay thực tế từ núi dưới sự giám sát toàn diện của giáo viên. Trong 3 ngày tập trung, bạn sẽ xây dựng nền tảng vững chắc, có thời gian bay thực và tốt nghiệp với chứng chỉ FAI (IPPI P1) được quốc tế công nhận — với chi phí thấp hơn nhiều so với các khóa học tương tự ở nước ngoài.',
    highlights: [
      'FAI (IPPI P1) Certification',
      '8 Structured Training Sessions',
      '3–5 Instructor-Guided Mountain Flights',
      'Weekly Schedule: Friday, Saturday, Sunday',
      'Full Equipment Rental Included',
      'Accommodation & Meals Provided',
      'Flight insurance within the course'
    ],
    highlights_vi: [
      'Chứng chỉ FAI (IPPI P1)',
      '8 buổi đào tạo bài bản',
      '3–5 chuyến bay núi có HLV hướng dẫn',
      'Lịch trình hàng tuần: Thứ 6, Thứ 7, Chủ Nhật',
      'Bao gồm thuê toàn bộ thiết bị',
      'Cung cấp chỗ nghỉ & ăn uống',
      'Bảo hiểm bay trong suốt khóa học'
    ],
    duration: '3 Days / 2 Nights (Fri, Sat, Sun)',
    duration_vi: '3 Ngày / 2 Đêm (Thứ 6-CN)',
    difficulty: 'Beginner to early-intermediate',
    difficulty_vi: 'Người mới đến trình độ cơ bản',
    image: 'https://static.wixstatic.com/media/c96a67_782fd09e9eff40e98ca5ebf4960464d8~mv2.jpg',
    gallery: [
      'https://static.wixstatic.com/media/c96a67_0473b520a0a94e109eec81bf9475f506~mv2.jpg',
      'https://static.wixstatic.com/media/9c5b42_ed3d3ae935d14896bb0f0df25a9cdf6a~mv2.jpg',
      'https://static.wixstatic.com/media/c96a67_db27e3dc70934aeab7f0472b13151b4b~mv2.jpg'
    ],
    featured: true,
    included: [
      'Professional paragliding training course',
      'Full paragliding equipment rental',
      'Certified instructors & personalized guidance',
      'Accommodation and meals (3 days / 2 nights)',
      'Flight insurance within the course',
      'International P1 certification (IPPI) upon completion'
    ],
    included_vi: [
      'Khóa học đào tạo dù lượn chuyên nghiệp',
      'Thuê toàn bộ thiết bị dù lượn',
      'HLV chuyên nghiệp & hướng dẫn cá nhân',
      'Chỗ ở và ăn uống (3 ngày / 2 đêm)',
      'Bảo hiểm bay trong khóa học',
      'Chứng chỉ P1 quốc tế (IPPI) khi hoàn thành'
    ],
    excluded: ['Transportation to/from Hanoi', 'Personal gear', 'Tips', 'Gratuities'],
    excluded_vi: ['Di chuyển đến/từ Hà Nội', 'Thiết bị cá nhân', 'Tiền tip'],
    requirements: [
      'Beginner – No prior experience required',
      'Age: 15+ (Minors with parental consent)',
      'Serious interest in independent flight'
    ],
    requirements_vi: [
      'Mới bắt đầu – Không yêu cầu kinh nghiệm',
      'Tuổi: 15+ (Trẻ vị thành niên cần sự đồng ý)',
      'Nghiêm túc theo đuổi bay độc lập'
    ],
    safety: [
      'May Paragliding School certified instruction',
      'Instructor radio guidance on every flight',
      'Regular equipment safety audits',
      'Progressive learning from ground to air'
    ],
    safety_vi: [
      'Đào tạo bởi Trường dù lượn Mây',
      'HLV hướng dẫn qua bộ đàm mỗi chuyến bay',
      'Kiểm định thiết bị an toàn định kỳ',
      'Học tập lũy tiến từ mặt đất lên bầu trời'
    ],
    operator: 'May Paragliding School',
    takeOffZone: 'Cao Son Mountain (Hoa Binh)',
    takeOffZone_vi: 'Núi Cao Sơn (Hòa Bình)',
    landingZone: 'Cao Son Training Field',
    landingZone_vi: 'Cánh đồng đào tạo Cao Sơn',
    weatherDependency: 'High',
    weatherDependency_vi: 'Cao',
    itinerary: [
      { time: 'Friday (Day 1)', activity: 'Equipment Introduction, Basic Theory & Ground Handling', activity_vi: 'Giới thiệu thiết bị, Lý thuyết & Thực hành mặt đất' },
      { time: 'Saturday (Day 2)', activity: 'Slope Training & Forward Launch Practice', activity_vi: 'Luyện tập trên dốc & Kỹ thuật cất cánh' },
      { time: 'Sunday (Day 3)', activity: 'Mountain Flights, IPPI P1 Examination & Graduation', activity_vi: 'Bay núi, Kỳ thi IPPI P1 & Tốt nghiệp' }
    ],
    suitableFor: [
      'Expats & long-term travelers in Vietnam',
      'Aspiring paragliding pilots',
      'Adventure certification seekers'
    ],
    suitableFor_vi: [
      'Người nước ngoài & khách du lịch dài hạn tại VN',
      'Người muốn trở thành phi công dù lượn',
      'Người muốn lấy chứng chỉ phiêu lưu'
    ],
    whatToBring: [
      'Beginner – No prior experience required',
      'Age: 15+ (Minors with parental consent)',
      'Serious interest in independent flight'
    ],
    whatToBring_vi: [
      'Mới bắt đầu – Không yêu cầu kinh nghiệm',
      'Tuổi: 15+ (Trẻ vị thành niên cần sự đồng ý)',
      'Nghiêm túc theo đuổi bay độc lập'
    ],
    order: 50
  }
];

export const REVIEWS: Review[] = [
  { 
    id: 'r1', 
    user: 'Alex M., Germany', 
    title: 'An unforgettable experience in Sa Pa',
    title_vi: 'Một trải nghiệm khó quên tại Sa Pa',
    rating: 5, 
    comment: "The booking process was smooth, and the team was very responsive on WhatsApp. Flying over the mountains was absolutely stunning. I felt safe the whole time and would recommend this to anyone visiting Vietnam.", 
    comment_vi: "Quy trình đặt chỗ rất mượt mà và đội ngũ phản hồi rất nhanh trên WhatsApp. Bay trên những dãy núi thật sự choáng ngợp. Tôi cảm thấy an toàn trong suốt chuyến đi và chắc chắn sẽ giới thiệu cho bất kỳ ai đến thăm Việt Nam.", 
    date: "2025" 
  },
  { 
    id: 'r2', 
    user: 'Sophie L., France', 
    title: 'Professional, friendly, and well-organized',
    title_vi: 'Chuyên nghiệp, thân thiện và tổ chức tốt',
    rating: 5, 
    comment: "It was my first time paragliding, so I was a bit nervous. The pilots explained everything clearly and made me feel comfortable. The views were incredible. Worth every penny.", 
    comment_vi: "Đây là lần đầu tiên tôi bay dù lượn nên hơi lo lắng. Các phi công đã giải thích mọi thứ rất rõ ràng và giúp tôi cảm thấy thoải mái. Tầm nhìn thật tuyệt vời. Rất xứng đáng.", 
    date: "2025" 
  },
  { 
    id: 'r3', 
    user: 'Daniel & Emma, Australia', 
    title: 'A highlight of our trip to Vietnam',
    title_vi: 'Một điểm nhấn trong chuyến đi Việt Nam của chúng tôi',
    rating: 5, 
    comment: "We found this platform while planning our trip and decided to give it a try. Communication was fast, and the experience was exactly as described. Truly a once-in-a-lifetime adventure.", 
    comment_vi: "Chúng tôi tìm thấy nền tảng này khi đang lên kế hoạch cho chuyến đi và quyết định dùng thử. Giao tiếp rất nhanh chóng và trải nghiệm đúng như mô tả. Thực sự là một cuộc phiêu lưu để đời.", 
    date: "2025" 
  },
  { 
    id: 'r4', 
    user: 'Minh Tu, Vietnam', 
    title: 'Easy booking, unforgettable experience',
    title_vi: 'Đặt chỗ dễ dàng, trải nghiệm khó quên',
    rating: 5, 
    comment: "I liked that they connect you with certified operators and are very clear about safety. The WhatsApp booking made everything simple. One of the best things I did in Sa Pa.", 
    comment_vi: "Tôi thích việc họ kết nối bạn với các đơn vị vận hành có chứng chỉ và rất rõ ràng về an toàn. Việc đặt chỗ qua WhatsApp giúp mọi thứ trở nên đơn giản. Một trong những điều tuyệt nhất tôi đã làm ở Sa Pa.", 
    date: "2025" 
  }
];
