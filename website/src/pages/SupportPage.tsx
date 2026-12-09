import { useNavigate } from "react-router";
import { ArrowRight, Phone, Mail, MessageCircle, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function SupportPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  const faqs = [
    {
      q: "كيف أحجز خدمة تنظيف حديقة أو سطح؟",
      a: "يمكنك حجز الخدمة من خلال الضغط على زر \"حجز\" في الشريط السفلي، ثم اختيار نوع الخدمة المناسبة وملء التفاصيل المطلوبة مثل التاريخ والمدة والعنوان."
    },
    {
      q: "ما هي أنواع الخدمات المتوفرة؟",
      a: "نوفر 5 أنواع من الخدمات: صيانة وتنظيف الحدائق، تنظيف الأسطح والخزانات، تنسيق وتصميم الحدائق، مكافحة الآفات والحشرات، وخدمة التنظيف السريع على مدار 24 ساعة."
    },
    {
      q: "كيف يتم حساب التكلفة؟",
      a: "التكلفة تحسب تلقائياً بناءً على نوع الخدمة المختارة، عدد ساعات العمل، وأي إضافات خاصة. السعر الأساسي + (عدد الساعات × السعر بالساعة) = التكلفة الإجمالية."
    },
    {
      q: "هل يمكنني إلغاء أو تعديل الحجز؟",
      a: "نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم. بعد ذلك، قد تطبق رسوم إلغاء بنسبة 25% من قيمة الحجز."
    },
    {
      q: "كم من الوقت يستغرق تأكيد الحجز؟",
      a: "عادةً ما يتم تأكيد حجزك خلال ساعة واحدة. في حالة خدمة الطوارئ السريعة، نضمن الاستجابة خلال أقل من ساعة."
    },
    {
      q: "هل فريق العمل مؤمّن؟",
      a: "نعم، جميع فرق التنظيف والصيانة لدينا مؤمّنون ومعتمدون ولديهم خبرة واسعة. كما أنهم مدربون على أعلى معايير الجودة والسلامة."
    },
    {
      q: "ما هي وسائل الدفع المتاحة؟",
      a: "نقبل الدفع نقداً عند إتمام الخدمة، أو عن طريق التحويل البنكي، أو بطاقات الائتمان (فيزا/ماستركارد)، أو Apple Pay و STC Pay."
    },
    {
      q: "هل تقدمون خدمات دورية أو اشتراكات شهرية؟",
      a: "نعم! نوفر باقات اشتراك شهرية وفصلية بأسعار تنافسية مع خصومات مميزة. تواصل معنا للحصول على عرض سعر خاص."
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا",
      description: "800-GREEN (47336)",
      color: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      description: "support@elrimalempexp.shop",
      color: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      icon: MessageCircle,
      title: "الدردشة المباشرة",
      description: "متاح من 8 صباحاً - 10 مساءً",
      color: "bg-teal-50",
      iconColor: "text-teal-600"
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
          <h1 className="text-3xl font-bold mb-2">المساعدة والدعم</h1>
          <p className="text-emerald-100">نحن هنا لمساعدتك</p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
        <div className="space-y-3">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className={`${method.color} rounded-2xl p-4 flex items-center gap-4 border-2 border-green-100`}
              >
                <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <Icon className={`w-6 h-6 ${method.iconColor}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{method.title}</h3>
                  <p className="text-sm text-gray-700">{method.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">الأسئلة الشائعة</h2>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-100 last:border-b-0">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <HelpCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-right font-medium text-gray-900">{faq.q}</span>
                </div>
                {openFaq === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openFaq === index && (
                <div className="px-4 pb-4 pt-0">
                  <p className="text-gray-700 text-sm leading-relaxed bg-green-50 p-4 rounded-xl">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* App Info */}
        <div className="mt-8 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-3 shadow-lg">
            <span className="text-3xl">🌿</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Elrimalemp exp</h3>
          <p className="text-gray-600 mb-2">تنظيف حدائق / أسطح عند الطلب</p>
          <p className="text-xs text-gray-500">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
