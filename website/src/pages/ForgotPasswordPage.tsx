import { useState } from "react";
import { Link } from "react-router";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import { resetPassword } from "../utils/auth";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const result = resetPassword(email);
    
    if (result) {
      setSuccess(true);
    } else {
      setError("البريد الإلكتروني غير مسجل");
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-green-100">
            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">تم إرسال رابط إعادة التعيين</h2>
              <p className="text-gray-600 mb-6">
                تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من بريدك واتباع التعليمات.
              </p>
              <Link
                to="/login"
                className="inline-block bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transition-all"
              >
                العودة لتسجيل الدخول
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-green-100">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-6 font-medium"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة</span>
          </Link>

          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl border-4 border-green-100 transform hover:scale-105 transition-transform">
              <span className="text-5xl">🌿</span>
            </div>
            <h1 className="text-4xl font-bold text-green-600 mb-2 drop-shadow-sm">Elrimalemp exp</h1>
            <p className="text-lg text-gray-700 font-medium">تنظيف حدائق / أسطح عند الطلب</p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">نسيت كلمة المرور؟</h2>
          <p className="text-gray-600 mb-6">
            أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
          </p>

          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-10 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="your@email.com"
                  required
                  dir="ltr"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-[1.02]"
            >
              إرسال رابط إعادة التعيين
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
