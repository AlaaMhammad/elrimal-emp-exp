import { Link } from "react-router";
import { Calendar, User, ArrowLeft, BookOpen, Clock } from "lucide-react";

export function BlogPage() {
  const articles = [
    {
      id: 1,
      title: "كيف طورت Hoska Dev تطبيق Elrimalemp exp: رحلة تحويل فكرة إلى منتج ناجح",
      excerpt: "تعرف على القصة الكاملة لتطوير تطبيق Elrimalemp exp وكيف استخدمت Hoska Dev أحدث تقنيات الويب لبناء منصة خدمات متكاملة",
      date: "2025-01-25",
      author: "فريق Hoska Dev",
      readTime: "10 دقائق",
      category: "تطوير التطبيقات",
      image: "📱"
    },
    {
      id: 2,
      title: "React و TypeScript: الثنائي القوي وراء تطبيقات Hoska Dev الحديثة",
      excerpt: "استكشف كيف تستخدم Hoska Dev React و TypeScript لبناء تطبيقات ويب عالية الأداء وسهلة الصيانة",
      date: "2025-01-20",
      author: "فريق Hoska Dev",
      readTime: "12 دقيقة",
      category: "تقنيات التطوير",
      image: "⚛️"
    },
    {
      id: 3,
      title: "من الفكرة إلى النشر: منهجية Hoska Dev في تطوير المنتجات الرقمية",
      excerpt: "دليل شامل لفهم كيف تدير Hoska Dev مشاريع التطوير من البداية حتى الإطلاق والصيانة المستمرة",
      date: "2025-01-15",
      author: "فريق Hoska Dev",
      readTime: "15 دقيقة",
      category: "إدارة المشاريع",
      image: "🚀"
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌿</span>
              </div>
              <div>
                <h1 className="font-bold text-green-600 text-xl">Elrimalemp exp</h1>
                <p className="text-xs text-gray-600">المدونة التقنية</p>
              </div>
            </Link>
            <Link 
              to="/" 
              className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-4xl mx-auto text-center">
          <BookOpen className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">مدونة التقنية</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            مقالات تقنية متخصصة في تطوير الويب والموبايل من فريق Hoska Dev
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {articles.map(article => (
            <article key={article.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 border-2 border-gray-100">
              <div className="flex items-start gap-6">
                <div className="text-6xl flex-shrink-0">{article.image}</div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(article.date).toLocaleDateString('ar-SA')}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                  </div>
                  <Link to={`/blog/${article.id}`}>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 hover:text-green-600 transition-colors">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      {article.author}
                    </div>
                    <Link 
                      to={`/blog/${article.id}`}
                      className="text-green-600 font-bold hover:text-green-700 flex items-center gap-2"
                    >
                      اقرأ المزيد <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-emerald-600 to-green-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            هل تحتاج لتطوير تطبيق مماثل؟
          </h2>
          <p className="text-xl text-green-100 mb-8">
            تواصل مع Hoska Dev لتحويل فكرتك إلى واقع
          </p>
          <a 
            href="https://hoskadev.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-50 transition-all shadow-xl"
          >
            زيارة موقع Hoska Dev
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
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
      </footer>
    </div>
  );
}
