import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show navigation on home page
  if (location.pathname === "/") {
    return null;
  }

  return (
    <div className="sticky top-0 z-50 bg-black border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          className="text-slate-300 hover:text-white hover:bg-slate-800"
          title="العودة للصفحة السابقة"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="text-slate-300 hover:text-white hover:bg-slate-800"
          title="الصفحة الرئيسية"
        >
          <Home className="w-5 h-5 mr-2" />
          <span className="hidden sm:inline">الرئيسية</span>
        </Button>

        {/* Breadcrumb indicator */}
        <div className="ml-auto text-sm text-slate-400">
          {location.pathname === "/register" && "إنشاء حساب"}
          {location.pathname === "/login" && "تسجيل الدخول"}
          {location.pathname === "/plans" && "اختر خطتك"}
          {location.pathname.includes("/checkout") && "إتمام الدفع"}
          {location.pathname === "/dashboard" && "لوحة التحكم"}
          {location.pathname === "/admin" && "لوحة الإدارة"}
          {location.pathname === "/free-trial" && "التجربة المجانية"}
          {location.pathname === "/admin/free-trial" && "إدارة التجارب المجانية"}
          {location.pathname === "/setup-guide" && "كيفية التشغيل"}
        </div>
      </div>
    </div>
  );
}
