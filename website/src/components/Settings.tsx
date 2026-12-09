import { useState } from 'react';
import { Bell, Globe, Shield, Database, Info, Star, LogOut, AlertTriangle, User, Leaf, Award, Mail, Phone, MapPin, Calendar, CreditCard, HelpCircle, FileText, Lock } from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  onLogout?: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notifications, setNotifications] = useState({
    orders: true,
    offers: true,
    email: false
  });
  const [privacy, setPrivacy] = useState({
    location: true,
    history: true
  });

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('bookings');
    localStorage.removeItem('user');
    alert('تم حذف حسابك وجميع بياناتك بنجاح. سيتم تسجيل خروجك الآن.');
    if (onLogout) {
      onLogout();
    }
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 pt-6 pb-32 px-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={onBack}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
            >
              <span className="text-2xl">→</span>
            </button>
            <h2 className="text-white text-2xl font-bold">حسابي</h2>
          </div>
          
          {/* Profile Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
                  <Award className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">حساب تجريبي</h3>
                <p className="text-sm text-gray-600 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  demo@elrimalempexp.shop
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-3 py-1 bg-gradient-to-r from-emerald-100 to-green-100 text-green-700 rounded-full text-xs font-medium flex items-center gap-1">
                    <Leaf className="w-3 h-3" />
                    عميل مميز
                  </span>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">12</p>
                <p className="text-xs text-gray-600 mt-1">حجز كامل</p>
              </div>
              <div className="text-center border-r border-l border-gray-200">
                <p className="text-2xl font-bold text-emerald-600">8</p>
                <p className="text-xs text-gray-600 mt-1">قيد التنفيذ</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-teal-600">4.8</p>
                <p className="text-xs text-gray-600 mt-1">التقييم</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-20 pb-24 space-y-4 relative z-20">
        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-800">اتصل بنا</p>
          </button>
          <button className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <HelpCircle className="w-6 h-6 text-teal-600" />
            </div>
            <p className="text-sm font-medium text-gray-800">المساعدة</p>
          </button>
          <button className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-800">الدفع</p>
          </button>
          <button className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all active:scale-95">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center mb-3 mx-auto">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-sm font-medium text-gray-800">الشروط</p>
          </button>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">المعلومات الشخصية</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Phone className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">رقم الهاتف</p>
                <p className="text-sm font-medium text-gray-800">+966 50 123 4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <MapPin className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">المدينة</p>
                <p className="text-sm font-medium text-gray-800">الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Calendar className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">عضو منذ</p>
                <p className="text-sm font-medium text-gray-800">يناير 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">الإشعارات</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">إشعارات الحجوزات</p>
                  <p className="text-xs text-gray-500">تلقي تحديثات حالة حجوزاتك</p>
                </div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.orders}
                  onChange={(e) => setNotifications({...notifications, orders: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">إشعارات العروض</p>
                  <p className="text-xs text-gray-500">احصل على عروض حصرية</p>
                </div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.offers}
                  onChange={(e) => setNotifications({...notifications, offers: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">إشعارات البريد</p>
                  <p className="text-xs text-gray-500">تحديثات عبر البريد الإلكتروني</p>
                </div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.email}
                  onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-green-600"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-green-100 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-teal-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">اللغة والمنطقة</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-600 mb-2 block font-medium">اللغة</label>
              <select className="w-full bg-gradient-to-r from-gray-50 to-green-50 rounded-xl py-3 px-4 border-2 border-green-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition-all text-sm font-medium text-gray-700">
                <option value="ar">🇸🇦 العربية</option>
                <option value="en">🇬🇧 English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">الخصوصية والأمان</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">مشاركة الموقع</p>
                  <p className="text-xs text-gray-500">للحصول على خدمة أسرع</p>
                </div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={privacy.location}
                  onChange={(e) => setPrivacy({...privacy, location: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <Database className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">حفظ سجل الحجوزات</p>
                  <p className="text-xs text-gray-500">لمتابعة حجوزاتك السابقة</p>
                </div>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={privacy.history}
                  onChange={(e) => setPrivacy({...privacy, history: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-green-600"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
              <Database className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">إدارة البيانات</h3>
          </div>
          <div className="space-y-3">
            <button className="w-full bg-gradient-to-r from-gray-50 to-green-50 hover:from-green-50 hover:to-green-100 active:from-green-100 active:to-green-200 text-gray-700 rounded-xl py-3 px-4 transition-all border-2 border-green-200 text-sm font-medium flex items-center justify-between group">
              <span>تصدير بياناتي</span>
              <span className="text-green-600 group-hover:scale-110 transition-transform">📥</span>
            </button>
            <button className="w-full bg-gradient-to-r from-gray-50 to-green-50 hover:from-green-50 hover:to-green-100 active:from-green-100 active:to-green-200 text-gray-700 rounded-xl py-3 px-4 transition-all border-2 border-green-200 text-sm font-medium flex items-center justify-between group">
              <span>مسح ذاكرة التخزين المؤقت</span>
              <span className="text-green-600 group-hover:scale-110 transition-transform">🗑️</span>
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-5 border-2 border-green-200 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <Info className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">معلومات التطبيق</h3>
          </div>
          <div className="space-y-3 bg-white rounded-xl p-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">الإصدار</span>
              <span className="text-sm font-bold text-green-600">1.0.0</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-100">
              <span className="text-sm text-gray-600">آخر تحديث</span>
              <span className="text-sm font-bold text-green-600">2026-01-26</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-100">
              <span className="text-sm text-gray-600">المطور</span>
              <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                Elrimalemp exp <Leaf className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600 rounded-2xl p-6 shadow-xl">
          <div className="flex items-start gap-3 text-white">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold mb-1 text-lg">تحتاج مساعدة؟</h4>
              <p className="text-sm text-emerald-100 mb-4">نحن هنا لمساعدتك في أي وقت 🌿</p>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-3 bg-white text-green-600 rounded-xl text-sm font-bold hover:bg-green-50 transition-all shadow-lg active:scale-95">
                  اتصل بنا
                </button>
                <button className="flex-1 px-4 py-3 bg-green-700/50 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl text-sm font-bold hover:bg-green-700/70 transition-all active:scale-95">
                  واتساب
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-2xl py-4 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group font-medium"
        >
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform text-gray-600" />
          <span>تسجيل الخروج</span>
        </button>

        {/* Delete Account - Danger Zone */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-5 shadow-md border-2 border-red-200">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-800 mb-1">منطقة الخطر</h3>
              <p className="text-xs text-red-700 leading-relaxed">
                حذف الحساب سيؤدي إلى إزالة جميع بياناتك نهائياً. هذا الإجراء لا يمكن التراجع عنه.
              </p>
            </div>
          </div>
          <button 
            onClick={handleDeleteAccount}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 active:from-red-700 active:to-red-800 text-white rounded-xl py-3 transition-all shadow-md hover:shadow-lg font-bold"
          >
            حذف حسابي نهائياً
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal - Updated with Green Theme */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn" dir="rtl">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-slideUp">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <AlertTriangle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">تأكيد حذف الحساب</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                هل أنت متأكد تماماً من رغبتك في حذف حسابك؟
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-300 rounded-2xl p-4 mb-6">
              <p className="text-xs font-bold text-green-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                سيتم حذف البيانات التالية نهائياً:
              </p>
              <ul className="text-xs text-green-800 space-y-2 mr-4">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>جميع المعلومات الشخصية</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>سجل الحجوزات الكامل</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>الإعدادات والتفضيلات</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                  <span>جميع البيانات المحفوظة</span>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-green-300">
                <p className="text-xs font-bold text-green-900 text-center flex items-center justify-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  لا يمكن التراجع عن هذا الإجراء!
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={confirmDeleteAccount}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 active:from-emerald-700 active:to-green-800 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-bold"
              >
                نعم، احذف حسابي نهائياً
              </button>
              <button
                onClick={cancelDeleteAccount}
                className="w-full bg-gradient-to-r from-gray-100 to-green-50 hover:from-green-50 hover:to-green-100 active:from-green-100 active:to-green-200 text-gray-700 rounded-xl py-4 transition-all border-2 border-green-200 font-bold"
              >
                إلغاء والعودة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}