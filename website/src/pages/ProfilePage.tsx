import { useNavigate } from "react-router";
import { 
  User, 
  Mail, 
  LogOut, 
  Shield, 
  Phone,
  MapPin,
  HelpCircle,
  FileText,
  ChevronLeft,
  Trash2,
  Award,
  Calendar,
  Star
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    const success = deleteAccount();
    if (success) {
      navigate("/login");
    }
  };
  
  if (!user) {
    return null;
  }
  
  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      description: "عرض وتعديل البيانات الشخصية",
      action: () => navigate("/app/account-info"),
      color: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      description: "كيف نحمي بياناتك ونستخدمها",
      action: () => navigate("/app/privacy"),
      color: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: HelpCircle,
      label: "المساعدة والدعم",
      description: "تواصل معنا للحصول على المساعدة",
      action: () => navigate("/app/support"),
      color: "bg-teal-50",
      iconColor: "text-teal-600"
    },
    {
      icon: FileText,
      label: "الشروط والأحكام",
      description: "اطلع على شروط الخدمة",
      action: () => navigate("/app/terms"),
      color: "bg-cyan-50",
      iconColor: "text-cyan-600"
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-24">
      {/* Header with Profile Card */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white pb-20">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌿</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">حسابي</h1>
                <p className="text-emerald-100 text-sm">Elrimalemp exp</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Card - Overlapping */}
      <div className="max-w-md mx-auto px-4 -mt-16 mb-6">
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          {/* User Info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-green-100 shadow-lg flex-shrink-0">
              <ImageWithFallback
                src={user.picture}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <Mail className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{user.phone}</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-6 pb-6 border-b-2 border-gray-100">
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-4 text-center border-2 border-green-100">
              <div className="flex justify-center mb-2">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-600 mb-1">12</p>
              <p className="text-xs text-gray-600">حجز كلي</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-4 text-center border-2 border-amber-100">
              <div className="flex justify-center mb-2">
                <Star className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-amber-600 mb-1">4.9</p>
              <p className="text-xs text-gray-600">التقييم</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-4 text-center border-2 border-purple-100">
              <div className="flex justify-center mb-2">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-xl font-bold text-purple-600 mb-1">VIP</p>
              <p className="text-xs text-gray-600">العضوية</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">الموقع</p>
              <p className="text-sm font-medium text-gray-900">الرياض، المملكة العربية السعودية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 px-2">الإعدادات والمعلومات</h3>
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-all group"
              >
                <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${item.iconColor}`} />
                </div>
                <div className="flex-1 text-right">
                  <h4 className="font-bold text-gray-900 mb-1">{item.label}</h4>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="max-w-md mx-auto px-4 space-y-3">
        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </button>

        <button
          onClick={handleDeleteAccount}
          className="w-full bg-white border-2 border-red-200 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-50 transition-all"
        >
          <Trash2 className="w-5 h-5" />
          <span>حذف الحساب</span>
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-sm w-full">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
              هل أنت متأكد؟
            </h3>
            <p className="text-gray-600 text-center mb-6">
              سيتم حذف حسابك وجميع بياناتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء
            </p>
            <div className="space-y-3">
              <button
                onClick={confirmDelete}
                className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors"
              >
                نعم، احذف حسابي
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* App Version */}
      <div className="max-w-md mx-auto px-4 mt-8 mb-6 text-center">
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg">
            <span className="text-2xl">🌿</span>
          </div>
          <p className="text-sm font-bold text-gray-900">Elrimalemp exp</p>
          <p className="text-xs text-gray-600 mt-1">تنظيف حدائق / أسطح عند الطلب</p>
          <p className="text-xs text-gray-500 mt-2">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}