import { useNavigate } from "react-router";
import { ArrowRight, Shield, Lock } from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();
  
  const policies = [
    {
      title: "1. المعلومات التي نجمعها",
      content: "نجمع المعلومات التي تقدمها لنا مباشرة عند التسجيل أو استخدام خدماتنا، بما في ذلك: الاسم، البريد الإلكتروني، رقم الهاتف، العنوان، ومعلومات الدفع."
    },
    {
      title: "2. كيفية استخدام معلوماتك",
      content: "نستخدم معلوماتك لتوفير وتحسين خدماتنا، معالجة الحجوزات، التواصل معك بشأن طلباتك، إرسال تحديثات وعروض خاصة (يمكنك إلغاء الاشتراك في أي وقت)، وتحسين تجربة المستخدم."
    },
    {
      title: "3. مشاركة المعلومات",
      content: "نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك مع مقدمي خدمات التنظيف والصيانة المعتمدين لدينا لإتمام الخدمة المطلوبة فقط."
    },
    {
      title: "4. أمن البيانات",
      content: "نستخدم تقنيات أمان متقدمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو الاستخدام غير السليم. جميع البيانات الحساسة يتم تشفيرها باستخدام بروتوكولات SSL."
    },
    {
      title: "5. ملفات تعريف الارتباط (Cookies)",
      content: "نستخدم ملفات تعريف الارتباط لتحسين تجربتك في استخدام التطبيق. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك."
    },
    {
      title: "6. حقوقك",
      content: "لديك الحق في الوصول إلى معلوماتك الشخصية، تصحيحها، حذفها، أو تقييد استخدامها. يمكنك أيضاً سحب موافقتك على معالجة بياناتك في أي وقت."
    },
    {
      title: "7. الاحتفاظ بالبيانات",
      content: "نحتفظ بمعلوماتك الشخصية طالما كان ذلك ضرورياً لتوفير خدماتنا أو حسب ما يقتضيه القانون. يمكنك طلب حذف حسابك وبياناتك في أي وقت."
    },
    {
      title: "8. خصوصية الأطفال",
      content: "خدماتنا غير موجهة للأطفال دون سن 18 عاماً. نحن لا نجمع معلومات شخصية من الأطفال عن عمد. إذا علمنا بجمع معلومات من طفل، سنتخذ خطوات لحذف هذه المعلومات."
    },
    {
      title: "9. التغييرات على السياسة",
      content: "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق."
    },
    {
      title: "10. اتصل بنا",
      content: "إذا كان لديك أي أسئلة أو مخاوف بشأن سياسة الخصوصية هذه، يرجى التواصل معنا عبر: privacy@elrimalempexp.shop أو الاتصال على 800-GREEN (47336)."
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
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
            </div>
          </div>
          <p className="text-emerald-100">كيف نحمي بياناتك ونستخدمها</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {/* Important Notice */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <Lock className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            نحن في Elrimalemp exp ملتزمون بحماية خصوصيتك وأمن بياناتك الشخصية. هذه السياسة توضح كيف نجمع ونستخدم ونحمي معلوماتك.
          </p>
        </div>

        {/* Policies List */}
        <div className="space-y-4">
          {policies.map((policy, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-5 border-2 border-gray-100 hover:border-green-200 transition-colors">
              <h3 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold text-sm">{index + 1}</span>
                </div>
                {policy.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed pr-10">
                {policy.content}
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
