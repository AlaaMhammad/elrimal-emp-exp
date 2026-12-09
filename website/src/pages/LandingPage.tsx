import { useState } from "react";
import { Link } from "react-router";
import { 
  Sprout, 
  Star, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin,
  Download,
  Smartphone,
  Clock,
  Shield,
  Users,
  TrendingUp,
  Leaf,
  Droplets,
  Scissors,
  Bug,
  Zap,
  ArrowLeft,
  Send,
  BookOpen
} from "lucide-react";

export function LandingPage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactForm({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const services = [
    {
      icon: Leaf,
      title: "صيانة وتنظيف الحدائق",
      description: "خدمات شاملة للعناية بحديقتك وجعلها تبدو في أفضل حال",
      color: "from-emerald-500 to-green-600"
    },
    {
      icon: Droplets,
      title: "تنظيف الأسطح والخزانات",
      description: "تنظيف احترافي للأسطح والخزانات بأحدث المعدات",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: Scissors,
      title: "تنسيق وتصميم الحدائق",
      description: "تصميم وتنسيق حدائق عصرية تناسب ذوقك",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Bug,
      title: "مكافحة الآفات والحشرات",
      description: "حلول فعالة وآمنة للقضاء على الآفات والحشرات",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: Zap,
      title: "التنظيف السريع",
      description: "خدمة تنظيف سريعة لحالات الطوارئ",
      color: "from-yellow-500 to-amber-600"
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "خدمة 24/7",
      description: "متاحون في أي وقت"
    },
    {
      icon: Shield,
      title: "مضمونة 100%",
      description: "ضمان جودة الخدمة"
    },
    {
      icon: Users,
      title: "فريق محترف",
      description: "خبراء معتمدون"
    },
    {
      icon: TrendingUp,
      title: "أسعار تنافسية",
      description: "أفضل الأسعار"
    }
  ];

  const testimonials = [
    {
      name: "أحمد السالم",
      role: "صاحب فيلا",
      rating: 5,
      comment: "خدمة ممتازة! فريق محترف ونتائج رائعة. حديقتي أصبحت تبدو كالجنة بفضل Elrimalemp exp.",
      avatar: "👨"
    },
    {
      name: "فاطمة المحمدي",
      role: "مديرة مكتب",
      rating: 5,
      comment: "سرعة في الاستجابة واحترافية في العمل. خدمة تنظيف الأسطح كانت ممتازة والأسعار معقولة جداً.",
      avatar: "👩"
    },
    {
      name: "محمد العتيبي",
      role: "مالك عقار",
      rating: 5,
      comment: "أفضل تطبيق للخدمات المنزلية! سهل الاستخدام والحجز فوري. الفريق دائماً في الموعد المحدد.",
      avatar: "👨‍💼"
    },
    {
      name: "نورة الدوسري",
      role: "ربة منزل",
      rating: 5,
      comment: "تطبيق رائع وموثوق! استخدمته عدة مرات لتنظيف الحديقة ومكافحة الحشرات. النتائج دائماً مذهلة.",
      avatar: "👩‍💼"
    }
  ];

  const stats = [
    { number: "50000+", label: "عميل سعيد" },
    { number: "100000+", label: "خدمة مكتملة" },
    { number: "4.9/5", label: "تقييم العملاء" },
    { number: "24/7", label: "دعم متواصل" }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌿</span>
              </div>
              <div>
                <h1 className="font-bold text-green-600 text-xl">Elrimalemp exp</h1>
                <p className="text-xs text-gray-600">خدمات التنظيف عند الطلب</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-green-600 transition-colors">الخدمات</a>
              <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-green-600 transition-colors flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                المدونة
              </Link>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">تواصل معنا</a>
              <Link 
                to="/login" 
                className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all"
              >
                تسجيل الدخول
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                🌟 التطبيق الأول للخدمات المنزلية في المملكة
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                حدائق نظيفة<br />
                <span className="text-green-600">بلمسة واحدة</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احجز خدمات تنظيف الحدائق والأسطح بكل سهولة عبر تطبيق Elrimalemp exp. 
                فريق محترف متاح 24/7 لخدمتك بأفضل الأسعار.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#download" 
                  className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  تحميل التطبيق مجاناً
                </a>
                <Link 
                  to="/register" 
                  className="bg-white border-2 border-green-600 text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-50 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  ابدأ الآن
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-2xl border-2 border-white">👨</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-2xl border-2 border-white">👩</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-2xl border-2 border-white">👨‍💼</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-2xl border-2 border-white">👩‍💼</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-sm text-gray-600">
                    <span className="font-bold text-gray-900">50,000+</span> عميل سعيد
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 border-4 border-green-100">
                <div className="aspect-square bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl flex items-center justify-center">
                  <Sprout className="w-48 h-48 text-green-600" />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {services.slice(0,4).map((service, idx) => (
                    <div key={idx} className="bg-green-50 rounded-xl p-4 text-center">
                      <service.icon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <p className="text-xs font-medium text-gray-700">{service.title}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-emerald-600 to-green-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">خدماتنا المميزة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من خدمات التنظيف والصيانة للحدائق والأسطح
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-green-200">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <Link to="/book" className="text-green-600 font-bold hover:text-green-700 flex items-center gap-2">
                  احجز الآن <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">لماذا تختار Elrimalemp exp؟</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نحن نقدم أفضل تجربة للعملاء من خلال الجودة والاحترافية
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف ما يقوله عملاؤنا عن تجربتهم معنا
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({length: testimonial.rating}).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-green-700">
        <div className="max-w-7xl mx-auto text-center">
          <Smartphone className="w-20 h-20 text-white mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">حمّل التطبيق الآن</h2>
          <p className="text-xl text-green-100 mb-10 max-w-2xl mx-auto">
            احصل على تطبيق Elrimalemp exp على هاتفك واستمتع بخدمات التنظيف بكل سهولة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-900 transition-all flex items-center gap-3 shadow-xl">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-300">متوفر على</div>
                <div className="text-lg">App Store</div>
              </div>
            </button>
            <button className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-900 transition-all flex items-center gap-3 shadow-xl">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <div className="text-xs text-gray-300">احصل عليه من</div>
                <div className="text-lg">Google Play</div>
              </div>
            </button>
          </div>
          <div className="mt-8 text-green-100">
            <p>أو جرب النسخة التجريبية على الويب</p>
            <Link 
              to="/register" 
              className="inline-block mt-4 bg-white text-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-all"
            >
              ابدأ مجاناً الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">تواصل معنا</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                هل لديك سؤال أو استفسار؟ فريقنا جاهز للرد عليك في أي وقت
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">الهاتف</h3>
                    <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600" dir="ltr">info@elrimalempexp.shop</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-100">
                <p className="text-sm text-gray-700 mb-3">
                  <span className="font-bold">💡 هل تعلم؟</span> تم تطوير هذا التطبيق بواسطة 
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 font-bold hover:text-blue-700 mx-1"
                  >
                    Hoska Dev
                  </a>
                  - شركة رائدة في تطوير تطبيقات الويب والموبايل باستخدام أحدث التقنيات.
                </p>
                <p className="text-xs text-gray-600">
                  اقرأ المزيد عن تقنيات التطوير في 
                  <Link to="/blog" className="text-blue-600 hover:text-blue-700 font-medium mx-1">
                    مدونتنا
                  </Link>
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 border-2 border-green-100">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h3>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">الاسم الكامل</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="أدخل اسمك الكامل"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="your@email.com"
                      required
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">رقم الهاتف</label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="+966 50 123 4567"
                      required
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">الرسالة</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors resize-none"
                      rows={5}
                      placeholder="اكتب رسالتك هنا..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center">
                  <span className="text-2xl">🌿</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Elrimalemp exp</h3>
                  <p className="text-xs text-gray-400">elrimalempexp.shop</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                منصة رائدة لخدمات تنظيف الحدائق والأسطح عند الطلب في المملكة العربية السعودية
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#services" className="hover:text-green-400 transition-colors">الخدمات</a></li>
                <li><a href="#features" className="hover:text-green-400 transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-green-400 transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="hover:text-green-400 transition-colors">المدونة</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#contact" className="hover:text-green-400 transition-colors">تواصل معنا</a></li>
                <li><Link to="/privacy" className="hover:text-green-400 transition-colors">سياسة الخصوصية</Link></li>
                <li><Link to="/terms" className="hover:text-green-400 transition-colors">الشروط والأحكام</Link></li>
                <li><Link to="/faq" className="hover:text-green-400 transition-colors">الأسئلة الشائعة</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all mb-4"
              >
                <span className="font-bold">Hoska Dev</span>
              </a>
              <p className="text-gray-400 text-sm mb-3">
                شركة متخصصة في تطوير حلول الويب والموبايل المبتكرة
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                  aria-label="Twitter"
                >
                  𝕏
                </a>
                <a 
                  href="https://github.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                  aria-label="GitHub"
                >
                  📦
                </a>
                <a 
                  href="https://linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                  aria-label="LinkedIn"
                >
                  💼
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 Elrimalemp exp. جميع الحقوق محفوظة. | 
              <span className="mx-2">تطوير بواسطة</span>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
