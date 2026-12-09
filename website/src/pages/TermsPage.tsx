import { useNavigate } from "react-router";
import { ArrowRight, FileText, CheckCircle } from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();
  
  const terms = [
    {
      title: "1. القبول بالشروط",
      content: "باستخدامك لخدمات Elrimalemp exp، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الخدمة."
    },
    {
      title: "2. الخدمات المقدمة",
      content: "Elrimalemp exp هي منصة تربط العملاء مع متخصصين في تنظيف وصيانة الحدائق والأسطح. نحن نوفر خدمات متنوعة تشمل: صيانة وتنظيف الحدائق، تنظيف الأسطح والخزانات، تنسيق وتصميم الحدائق، مكافحة الآفات والحشرات، وخدمات التنظيف السريع."
    },
    {
      title: "3. الحجز والدفع",
      content: "يجب على العميل تقديم معلومات صحيحة ودقيقة عند الحجز. يتم تأكيد الحجز بعد استلام الطلب ومراجعته. الأسعار المعروضة شاملة لضريبة القيمة المضافة. يتم الدفع نقداً عند إتمام الخدمة أو عن طريق وسائل الدفع الإلكترونية المتاحة."
    },
    {
      title: "4. سياسة الإلغاء والاسترداد",
      content: "يمكن إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم. في حالة الإلغاء بعد هذا الموعد أو عدم الحضور، سيتم خصم 25% من قيمة الحجز كرسوم إلغاء."
    },
    {
      title: "5. مسؤوليات العميل",
      content: "يجب على العميل توفير وصول آمن إلى موقع الخدمة. العميل مسؤول عن سلامة ممتلكاته الخاصة. يجب إبلاغنا بأي متطلبات خاصة أو قيود قبل بدء الخدمة."
    },
    {
      title: "6. مسؤوليات مقدم الخدمة",
      content: "نلتزم بتقديم خدمات ذات جودة عالية من خلال فريق مدرب ومعتمد. نوفر جميع المعدات والمواد اللازمة للخدمة. نلتزم بمعايير السلامة والجودة في جميع أعمالنا."
    },
    {
      title: "7. الضمان والمسؤولية",
      content: "نضمن جودة الخدمات المقدمة. في حالة وجود أي مشكلة، يرجى التواصل معنا خلال 24 ساعة من إتمام الخدمة. نحن غير مسؤولين عن الأضرار الناتجة عن أخطاء في المعلومات المقدمة من العميل أو الظروف الخارجة عن سيطرتنا."
    },
    {
      title: "8. حقوق الملكية الفكرية",
      content: "جميع المحتويات والعلامات التجارية والشعارات الموجودة في التطبيق هي ملك لشركة Elrimalemp exp ولا يجوز استخدامها دون إذن كتابي مسبق."
    },
    {
      title: "9. التعديلات على الشروط",
      content: "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعار المستخدمين بأي تغييرات جوهرية. استمرار استخدام الخدمة بعد التعديلات يعني قبولك للشروط المعدلة."
    },
    {
      title: "10. القانون الواجب التطبيق",
      content: "تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن هذه الشروط سيتم حله وفقاً للقوانين السارية في المملكة."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 mb-4 hover:bg-white/10 rounded-lg px-2 py-1 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">الشروط والأحكام</h1>
            </div>
          </div>
          <p className="text-emerald-100">اطلع على شروط استخدام الخدمة</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Important Notice */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدمات Elrimalemp exp. استخدامك للتطبيق يعني موافقتك على هذه الشروط.
          </p>
        </div>

        {/* Terms List */}
        <div className="space-y-4">
          {terms.map((term, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-5 border-2 border-gray-100 hover:border-green-200 transition-colors">
              <h3 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold text-sm">{index + 1}</span>
                </div>
                {term.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed pr-10">
                {term.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-6 text-center">
          <p className="text-sm text-gray-700 mb-2">
            آخر تحديث: يناير 2026
          </p>
          <p className="text-xs text-gray-500">
            © 2026 Elrimalemp exp. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}
