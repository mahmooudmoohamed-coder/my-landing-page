import { Toaster } from "sonner";
import { useState } from "react";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  const [language, setLanguage] = useState<"ar" | "en">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const whatsappNumber = "971505550802";
  const displayPhone = "00971 50 555 0802";

  const content = {
    ar: {
      name: "محمود ضيف الله",
      title: "مدير أول مبيعات",
      nav: {
        about: "من أنا",
        why: "لماذا أنا",
        projects: "المشاريع",
        services: "الخدمات",
        contact: "تواصل معي",
      },
      ctaButton: "تواصل معي",
      hero: {
        title1: "استثمر في",
        title2: "مستقبل دبي",
        subtitle: "مع خبرة تزيد عن 8 سنوات في سوق العقارات الإماراتي، أساعدك في اختيار الاستثمار المثالي",
        cta1: "احجز استشارة مجانية",
        cta2: "استكشف المشاريع",
      },
      about: {
        badge: "من أنا",
        subtitle: "خبرة تزيد عن 8 سنوات في سوق العقارات الإماراتي، متخصص في العقارات الفاخرة والاستثمارية في دبي.",
        description: "ساعدت المئات من المستثمرين في اتخاذ قرارات استثمارية ذكية وتحقيق عوائد مميزة. أؤمن بأن الاستثمار العقاري الناجح يبدأ بفهم عميق لاحتياجات العميل وتقديم حلول مخصصة.",
        stats: {
          years: "سنوات خبرة",
          clients: "عميل راضٍ",
          professionalism: "احترافية",
        },
      },
      why: {
        badge: "لماذا تختارني",
        title1: "شريكك الموثوق في",
        title2: "الاستثمار العقاري",
        subtitle: "أقدم لك خدمة متكاملة تضمن استثمارًا ناجحًا ومربحًا",
        features: [
          {
            title: "خبرة موثوقة",
            description: "أكثر من 8 سنوات من الخبرة العملية في سوق دبي العقاري، مع فهم عميق لاتجاهات السوق وفرص الاستثمار.",
          },
          {
            title: "أفضل العروض",
            description: "وصول حصري لأفضل المشاريع والعروض العقارية في دبي، مع إمكانية التفاوض للحصول على أفضل الأسعار.",
          },
          {
            title: "خدمة شخصية",
            description: "متابعة شخصية لكل عميل من البداية حتى النهاية، مع تقديم استشارات مخصصة تناسب احتياجاتك وميزانيتك.",
          },
          {
            title: "إجراءات سلسة",
            description: "أتولى جميع الإجراءات القانونية والإدارية، لضمان تجربة شراء سلسة وخالية من التعقيدات.",
          },
          {
            title: "استجابة سريعة",
            description: "متاح دائمًا للرد على استفساراتك وتقديم المساعدة الفورية، لأن وقتك ثمين.",
          },
          {
            title: "تحليل استثماري",
            description: "تقارير مفصلة عن العوائد المتوقعة وتحليل شامل للسوق لمساعدتك في اتخاذ قرار مستنير.",
          },
        ],
      },
      projects: {
        badge: "مشاريع مميزة",
        title1: "استثمر في أرقى",
        title2: "مناطق دبي",
        subtitle: "مجموعة مختارة من أفضل المشاريع العقارية في أكثر المواقع المرموقة",
        inquire: "استفسر الآن",
        from: "من",
        aed: "درهم",
      },
      services: {
        badge: "خدماتي",
        title1: "خدمات متكاملة",
        title2: "لراحتك وثقتك",
        list: [
          {
            title: "البحث عن العقار المناسب",
            description: "أساعدك في العثور على العقار المثالي الذي يناسب احتياجاتك وميزانيتك من بين آلاف الخيارات المتاحة.",
          },
          {
            title: "استشارات استثمارية",
            description: "تحليل شامل للسوق وتقديم توصيات استثمارية مبنية على بيانات دقيقة لضمان أفضل عائد على استثمارك.",
          },
          {
            title: "التفاوض على الأسعار",
            description: "خبرتي في السوق تمكنني من التفاوض للحصول على أفضل الأسعار والشروط لصالحك.",
          },
          {
            title: "إتمام الإجراءات القانونية",
            description: "أتولى جميع الإجراءات القانونية والإدارية من البداية حتى استلام العقار بكل سلاسة.",
          },
          {
            title: "جولات ميدانية",
            description: "تنظيم جولات ميدانية للعقارات المختارة لمساعدتك في اتخاذ القرار الصحيح بعد المعاينة الشخصية.",
          },
          {
            title: "خدمات ما بعد البيع",
            description: "دعم مستمر حتى بعد إتمام الصفقة، بما في ذلك المساعدة في التأجير وإدارة العقار.",
          },
        ],
      },
      contact: {
        badge: "تواصل معي",
        title1: "دعنا نبدأ",
        title2: "رحلتك الاستثمارية",
        subtitle: "تواصل معي مباشرة عبر الواتساب أو الهاتف",
        info: {
          call: "اتصل بي",
          email: "راسلني",
          whatsapp: "واتساب",
          whatsappCta: "تواصل عبر واتساب",
          hours: "ساعات العمل",
          satThu: "السبت - الخميس:",
          friday: "الجمعة:",
        },
      },
      cta: {
        title1: "ابدأ رحلتك الاستثمارية",
        title2: "اليوم",
        subtitle: "تواصل معي الآن للحصول على استشارة مجانية واكتشف أفضل الفرص الاستثمارية في سوق دبي العقاري",
        whatsapp: "تواصل عبر واتساب",
        call: "اتصل الآن",
      },
      footer: {
        description: "خبرة تزيد عن 8 سنوات في سوق العقارات الإماراتي. شريكك الموثوق للاستثمار في دبي.",
        quickLinks: "روابط سريعة",
        contactUs: "تواصل معي",
        location: "دبي، الإمارات العربية المتحدة",
        rights: "جميع الحقوق محفوظة.",
      },
    },
    en: {
      name: "Mahmoud Deifallah",
      title: "Senior Sales Manager",
      nav: {
        about: "About Me",
        why: "Why Me",
        projects: "Projects",
        services: "Services",
        contact: "Contact Me",
      },
      ctaButton: "Contact Me",
      hero: {
        title1: "Invest in",
        title2: "Dubai's Future",
        subtitle: "With over 8 years of experience in the UAE real estate market, I help you choose the perfect investment",
        cta1: "Book Free Consultation",
        cta2: "Explore Projects",
      },
      about: {
        badge: "About Me",
        subtitle: "Over 8 years of experience in the UAE real estate market, specializing in luxury and investment properties in Dubai.",
        description: "I've helped hundreds of investors make smart investment decisions and achieve exceptional returns. I believe successful real estate investment starts with a deep understanding of client needs and providing customized solutions.",
        stats: {
          years: "Years Experience",
          clients: "Happy Clients",
          professionalism: "Professionalism",
        },
      },
      why: {
        badge: "Why Choose Me",
        title1: "Your Trusted Partner in",
        title2: "Real Estate Investment",
        subtitle: "I provide comprehensive service ensuring successful and profitable investment",
        features: [
          {
            title: "Trusted Expertise",
            description: "Over 8 years of practical experience in Dubai's real estate market, with deep understanding of market trends and investment opportunities.",
          },
          {
            title: "Best Deals",
            description: "Exclusive access to the best projects and real estate offers in Dubai, with negotiation capabilities to get the best prices.",
          },
          {
            title: "Personal Service",
            description: "Personal follow-up for each client from start to finish, with customized consultations that suit your needs and budget.",
          },
          {
            title: "Smooth Procedures",
            description: "I handle all legal and administrative procedures, ensuring a smooth and hassle-free buying experience.",
          },
          {
            title: "Quick Response",
            description: "Always available to answer your inquiries and provide immediate assistance, because your time is precious.",
          },
          {
            title: "Investment Analysis",
            description: "Detailed reports on expected returns and comprehensive market analysis to help you make informed decisions.",
          },
        ],
      },
      projects: {
        badge: "Featured Projects",
        title1: "Invest in Dubai's",
        title2: "Premium Locations",
        subtitle: "A curated selection of the best real estate projects in the most prestigious locations",
        inquire: "Inquire Now",
        from: "From",
        aed: "AED",
      },
      services: {
        badge: "My Services",
        title1: "Comprehensive Services",
        title2: "For Your Comfort and Trust",
        list: [
          {
            title: "Finding the Right Property",
            description: "I help you find the perfect property that suits your needs and budget from thousands of available options.",
          },
          {
            title: "Investment Consultations",
            description: "Comprehensive market analysis and investment recommendations based on accurate data to ensure the best return on your investment.",
          },
          {
            title: "Price Negotiation",
            description: "My market expertise enables me to negotiate for the best prices and terms in your favor.",
          },
          {
            title: "Legal Procedures Completion",
            description: "I handle all legal and administrative procedures from start to property handover smoothly.",
          },
          {
            title: "Property Tours",
            description: "Organizing property tours for selected properties to help you make the right decision after personal inspection.",
          },
          {
            title: "After-Sales Services",
            description: "Continuous support even after completing the deal, including assistance with rental and property management.",
          },
        ],
      },
      contact: {
        badge: "Contact Me",
        title1: "Let's Start",
        title2: "Your Investment Journey",
        subtitle: "Contact me directly via WhatsApp or phone",
        info: {
          call: "Call Me",
          email: "Email Me",
          whatsapp: "WhatsApp",
          whatsappCta: "Contact via WhatsApp",
          hours: "Working Hours",
          satThu: "Saturday - Thursday:",
          friday: "Friday:",
        },
      },
      cta: {
        title1: "Start Your Investment Journey",
        title2: "Today",
        subtitle: "Contact me now for a free consultation and discover the best investment opportunities in Dubai's real estate market",
        whatsapp: "Contact via WhatsApp",
        call: "Call Now",
      },
      footer: {
        description: "Over 8 years of experience in the UAE real estate market. Your trusted partner for investing in Dubai.",
        quickLinks: "Quick Links",
        contactUs: "Contact Me",
        location: "Dubai, United Arab Emirates",
        rights: "All rights reserved.",
      },
    },
  };

  const t = content[language];
  const isRTL = language === "ar";

  return (
    <div className={`min-h-screen bg-gradient-to-b from-[#FDFBF7] to-[#F5F0E8] font-[Tajawal] ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
      {/* Header */}
      <header className="fixed top-0 start-0 end-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{t.name}</h1>
              <p className="text-xs text-[#B8941E]">{t.title}</p>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-6 items-center">
              <a href="#about" className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium">{t.nav.about}</a>
              <a href="#why" className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium">{t.nav.why}</a>
              <a href="#projects" className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium">{t.nav.projects}</a>
              <a href="#services" className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium">{t.nav.services}</a>
              <a href="#contact" className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium">{t.nav.contact}</a>
              
              {/* Language Toggle Desktop */}
              <button
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 rounded-lg border border-[#D4AF37]/30 transition-colors"
              >
                <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span className="text-gray-900 font-medium text-sm">{language === "ar" ? "EN" : "ع"}</span>
              </button>
            </nav>

            {/* Mobile Menu & Language Toggle */}
            <div className="flex items-center gap-3 lg:hidden">
              {/* Language Toggle Mobile */}
              <button
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                className="flex items-center gap-2 px-3 py-2 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 rounded-lg border border-[#D4AF37]/30 transition-colors"
              >
                <svg className="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span className="text-gray-900 font-medium text-xs">{language === "ar" ? "EN" : "ع"}</span>
              </button>

              {/* Hamburger Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-900 hover:text-[#D4AF37] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop CTA Button */}
            <a 
              href="https://wa.me/971505550802" 
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:block bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white px-6 py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all shadow-lg shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:scale-105"
            >
              {t.ctaButton}
            </a>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-[#D4AF37]/20 mt-4">
              <nav className="flex flex-col gap-4">
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium py-2"
                >
                  {t.nav.about}
                </a>
                <a 
                  href="#why" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium py-2"
                >
                  {t.nav.why}
                </a>
                <a 
                  href="#projects" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium py-2"
                >
                  {t.nav.projects}
                </a>
                <a 
                  href="#services" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium py-2"
                >
                  {t.nav.services}
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-[#D4AF37] transition-colors font-medium py-2"
                >
                  {t.nav.contact}
                </a>
                <a 
                  href="https://wa.me/971505550802" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white px-6 py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all shadow-lg text-center mt-2"
                >
                  {t.ctaButton}
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://videos.pexels.com/video-files/5058332/5058332-hd_1080_1920_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="animate-fade-in-up">
            <h2 className={`text-6xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 mb-6 leading-tight ${isRTL ? "text-start" : "text-start"}`}>
              {t.hero.title1}
              <span className="block bg-gradient-to-r from-[#D4AF37] to-[#B8941E] bg-clip-text text-transparent">
                {t.hero.title2}
              </span>
            </h2>
            <p className={`text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="https://wa.me/971505550802" 
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-[#E5C158] hover:to-[#D4AF37] transition-all shadow-2xl shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-105 flex items-center gap-3"
              >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                {t.hero.cta1}
              </a>
              <a 
                href="#projects" 
                className="bg-white/90 backdrop-blur-sm text-gray-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-white transition-all border-2 border-gray-200 hover:border-[#D4AF37]/50 shadow-lg"
              >
                {t.hero.cta2}
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 start-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(212 175 55) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6">
                <span className="text-[#D4AF37] font-semibold text-sm">{t.about.badge}</span>
              </div>
              <h3 className={`text-5xl font-bold text-gray-900 mb-6 leading-tight ${isRTL ? "text-start" : "text-start"}`}>
                {t.name}
                <span className="block text-2xl text-[#D4AF37] mt-2">{t.title}</span>
              </h3>
              <p className={`text-xl text-gray-700 mb-6 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                {t.about.subtitle}
              </p>
              <p className={`text-lg text-gray-600 mb-8 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                {t.about.description}
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gradient-to-br from-[#D4AF37]/10 to-[#B8941E]/10 rounded-xl border border-[#D4AF37]/20">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">+8</div>
                  <div className="text-sm text-gray-600">{t.about.stats.years}</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-[#D4AF37]/10 to-[#B8941E]/10 rounded-xl border border-[#D4AF37]/20">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">500+</div>
                  <div className="text-sm text-gray-600">{t.about.stats.clients}</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-[#D4AF37]/10 to-[#B8941E]/10 rounded-xl border border-[#D4AF37]/20">
                  <div className="text-4xl font-bold text-[#D4AF37] mb-2">100%</div>
                  <div className="text-sm text-gray-600">{t.about.stats.professionalism}</div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37] to-[#B8941E] rounded-2xl blur-2xl opacity-20"></div>
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/5ee33260-ca99-45a6-a937-35479cbef78f"
                  alt={`${t.name} - ${language === "ar" ? "وسيط عقاري محترف" : "Professional Real Estate Agent"}`}
                  className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover border-4 border-[#D4AF37]/30"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section id="why" className="py-24 bg-gradient-to-b from-[#F5F0E8] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-[#D4AF37] font-semibold text-sm">{t.why.badge}</span>
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              {t.why.title1}
              <span className="block text-[#D4AF37]">{t.why.title2}</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.why.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.why.features.map((feature, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8941E] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[#D4AF37]/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />}
                    {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />}
                    {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />}
                    {index === 4 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />}
                    {index === 5 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />}
                  </svg>
                </div>
                <h4 className={`text-2xl font-bold text-gray-900 mb-4 ${isRTL ? "text-start" : "text-start"}`}>{feature.title}</h4>
                <p className={`text-gray-600 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-[#D4AF37] font-semibold text-sm">{t.projects.badge}</span>
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              {t.projects.title1}
              <span className="block text-[#D4AF37]">{t.projects.title2}</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/d16c1b19-f51a-4776-a3bf-8d0d246eb70c"
                  alt={language === "ar" ? "مجمع داماك آيلاند" : "DAMAC Islands"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 ${isRTL ? "start-4" : "start-4"} bg-[#D4AF37] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg`}>
                  {language === "ar" ? "جديد" : "New"}
                </div>
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "فلل - مجمع داماك آيلاند" : "Villas - DAMAC Islands"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" 
                    ? "فلل فاخرة في مجمع داماك آيلاند الحصري مع تصاميم عصرية ومرافق عالمية المستوى."
                    : "Luxury villas in the exclusive DAMAC Islands with modern designs and world-class facilities."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "داماك آيلاند" : "DAMAC Islands"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 2.7M {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن فلل داماك آيلاند" : "I would like to know more about DAMAC Islands villas"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/6a335d9b-e73d-4afe-99f4-4b3dde1d6f4e"
                  alt={language === "ar" ? "شقق دبي مارينا" : "Dubai Marina Apartments"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 ${isRTL ? "start-4" : "start-4"} bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg`}>
                  {language === "ar" ? "فرصة مميزة" : "Special Offer"}
                </div>
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "شقق - دبي مارينا" : "Apartments - Dubai Marina"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar"
                    ? "شقق فاخرة في دبي مارينا مع إطلالات بحرية خلابة ومرافق عالمية المستوى."
                    : "Luxury apartments in Dubai Marina with stunning sea views and world-class facilities."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "دبي مارينا" : "Dubai Marina"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 1.8M {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن شقق دبي مارينا" : "I would like to know more about Dubai Marina apartments"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/325c8604-99b4-44c1-a5b9-c78df065a674"
                  alt={language === "ar" ? "أبراج سكنية فاخرة" : "Luxury Residential Towers"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "أبراج - الخليج التجاري" : "Towers - Business Bay"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar"
                    ? "شقق استثمارية في موقع استراتيجي مع عوائد إيجارية مضمونة وإطلالات مذهلة."
                    : "Investment apartments in a strategic location with guaranteed rental returns and stunning views."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "الخليج التجاري" : "Business Bay"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 900K {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن أبراج الخليج التجاري" : "I would like to know more about Business Bay towers"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/36bc2f27-54c9-43b8-9205-c155cd058337"
                  alt={language === "ar" ? "نخلة جبل علي" : "Palm Jebel Ali"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 ${isRTL ? "start-4" : "start-4"} bg-blue-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg`}>
                  {language === "ar" ? "حصري" : "Exclusive"}
                </div>
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "فلل - نخلة جبل علي" : "Villas - Palm Jebel Ali"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar"
                    ? "فلل فاخرة على نخلة جبل علي مع شاطئ خاص وإطلالات بحرية استثنائية."
                    : "Luxury villas on Palm Jebel Ali with private beach and exceptional sea views."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "نخلة جبل علي" : "Palm Jebel Ali"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 19M {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن فلل نخلة جبل علي" : "I would like to know more about Palm Jebel Ali villas"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>

            {/* Project 5 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/99602189-88ac-436a-a19b-17d41886e29b"
                  alt={language === "ar" ? "مشاريع تحت الإنشاء" : "Under Construction Projects"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 ${isRTL ? "start-4" : "start-4"} bg-purple-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg`}>
                  {language === "ar" ? "قيد الإنشاء" : "Under Construction"}
                </div>
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "مشاريع - دبي الجنوب" : "Projects - Dubai South"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar"
                    ? "فرص استثمارية مميزة في مشاريع قيد الإنشاء بأسعار تنافسية وخطط سداد مرنة."
                    : "Exceptional investment opportunities in under-construction projects with competitive prices and flexible payment plans."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "دبي الجنوب" : "Dubai South"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 600K {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن مشاريع دبي الجنوب" : "I would like to know more about Dubai South projects"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>

            {/* Project 6 */}
            <div className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37]/50 transition-all hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://polished-pony-114.convex.cloud/api/storage/3a8a6679-309a-4c0a-a3f0-388b9068ed7a"
                  alt={language === "ar" ? "عقارات تجارية" : "Commercial Properties"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar" ? "عقارات تجارية" : "Commercial Properties"}
                </h4>
                <p className={`text-gray-600 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                  {language === "ar"
                    ? "مكاتب ومحلات تجارية في مواقع حيوية مع عوائد استثمارية عالية ومضمونة."
                    : "Offices and retail spaces in prime locations with high and guaranteed investment returns."}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="text-sm">{language === "ar" ? "مواقع متعددة" : "Multiple Locations"}</span>
                  </div>
                  <div className="text-[#D4AF37] font-bold text-lg">{t.projects.from} 1.5M {t.projects.aed}</div>
                </div>
                <a 
                  href={`https://wa.me/971505550802?text=${language === "ar" ? "أرغب في معرفة المزيد عن العقارات التجارية" : "I would like to know more about commercial properties"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white py-3 rounded-lg font-bold hover:from-[#E5C158] hover:to-[#D4AF37] transition-all"
                >
                  {t.projects.inquire}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-b from-[#F5F0E8] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-[#D4AF37] font-semibold text-sm">{t.services.badge}</span>
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              {t.services.title1}
              <span className="block text-[#D4AF37]">{t.services.title2}</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {t.services.list.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8941E] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#D4AF37]/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />}
                      {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />}
                      {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                      {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />}
                      {index === 4 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />}
                      {index === 5 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />}
                    </svg>
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold text-gray-900 mb-2 ${isRTL ? "text-start" : "text-start"}`}>{service.title}</h4>
                    <p className={`text-gray-600 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - بدون فورم */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(212 175 55) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-[#D4AF37] font-semibold text-sm">{t.contact.badge}</span>
            </div>
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              {t.contact.title1}
              <span className="block text-[#D4AF37]">{t.contact.title2}</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8941E] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#D4AF37]/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold text-gray-900 mb-2 ${isRTL ? "text-start" : "text-start"}`}>{t.contact.info.call}</h4>
                    <a href="tel:+971505550802" className="text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg">
                      {displayPhone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8941E] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#D4AF37]/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold text-gray-900 mb-2 ${isRTL ? "text-start" : "text-start"}`}>{t.contact.info.email}</h4>
                    <a href="mailto:mahmoud.defallah@icloud.com" className="text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg break-all">
                      mahmoud.defallah@icloud.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8941E] rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#D4AF37]/30">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold text-gray-900 mb-2 ${isRTL ? "text-start" : "text-start"}`}>{t.contact.info.whatsapp}</h4>
                    <a 
                      href="https://wa.me/971505550802" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4AF37] hover:text-[#E5C158] transition-colors text-lg"
                    >
                      {t.contact.info.whatsappCta}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#B8941E]/10 p-8 rounded-2xl border border-[#D4AF37]/30">
                <h4 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? "text-start" : "text-start"}`}>{t.contact.info.hours}</h4>
                <div className="space-y-2 text-gray-700">
                  <p className="flex justify-between">
                    <span>{t.contact.info.satThu}</span>
                    <span className="text-[#D4AF37] font-semibold">{language === "ar" ? "9:00 ص - 9:00 م" : "9:00 AM - 9:00 PM"}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>{t.contact.info.friday}</span>
                    <span className="text-[#D4AF37] font-semibold">{language === "ar" ? "2:00 م - 9:00 م" : "2:00 PM - 9:00 PM"}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-[#F5F0E8] via-white to-[#F5F0E8] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(212 175 55) 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h3 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {t.cta.title1}
            <span className="block text-[#D4AF37]">{t.cta.title2}</span>
          </h3>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://wa.me/971505550802" 
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-r from-[#D4AF37] to-[#B8941E] text-white px-12 py-5 rounded-xl font-bold text-lg hover:from-[#E5C158] hover:to-[#D4AF37] transition-all shadow-2xl shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 hover:scale-105 flex items-center gap-3"
            >
              <svg className="w-7 h-7 group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {t.cta.whatsapp}
            </a>
            <a 
              href="tel:+971505550802" 
              className="bg-white text-gray-900 px-12 py-5 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all border-2 border-gray-200 hover:border-[#D4AF37]/50 shadow-lg flex items-center gap-3"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {t.cta.call}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div>
                  <h4 className={`text-xl font-bold text-white ${isRTL ? "text-start" : "text-start"}`}>{t.name}</h4>
                  <p className={`text-sm text-[#D4AF37] ${isRTL ? "text-start" : "text-start"}`}>{t.title}</p>
                </div>
              </div>
              <p className={`text-gray-400 mb-4 leading-relaxed ${isRTL ? "text-start" : "text-start"}`}>
                {t.footer.description}
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/971505550802" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 rounded-lg flex items-center justify-center transition-colors border border-[#D4AF37]/30">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <a href="tel:+971505550802" className="w-10 h-10 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 rounded-lg flex items-center justify-center transition-colors border border-[#D4AF37]/30">
                  <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h5 className={`text-white font-bold mb-4 text-lg ${isRTL ? "text-start" : "text-start"}`}>{t.footer.quickLinks}</h5>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{t.nav.about}</a></li>
                <li><a href="#why" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{t.nav.why}</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{t.nav.projects}</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{t.nav.services}</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{t.nav.contact}</a></li>
              </ul>
            </div>

            <div>
              <h5 className={`text-white font-bold mb-4 text-lg ${isRTL ? "text-start" : "text-start"}`}>{t.footer.contactUs}</h5>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm">{displayPhone}</span>
                </li>
                <li className="flex items-center gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm break-all">mahmoud.defallah@icloud.com</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400">
                  <svg className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">{t.footer.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} {t.name}. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>

      <Toaster position="top-center" />
      
      {/* Floating Action Buttons */}
      <FloatingButtons language={language} />
    </div>
  );
}
