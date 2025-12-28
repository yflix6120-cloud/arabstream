import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/dataStore";
import { Copy, LogOut, Eye, EyeOff, ChevronDown, HelpCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface InstallationGuide {
  id: string;
  device: string;
  icon: string;
  steps: string[];
  appLink?: string;
  appName?: string;
  serverNumber?: string;
}

const installationGuides: InstallationGuide[] = [
  {
    id: "iphone",
    device: "iPhone / iPad",
    icon: "🍎",
    appName: "000 Player",
    appLink: "https://apps.apple.com/us/app/000-player/id1665441224",
    serverNumber: "999",
    steps: [
      "قم بتحميل التطبيق من App Store",
      "افتح التطبيق وأدخل رقم السيرفر 999",
      "أدخل بيانات حسابك الخاصة",
      "استمتع بمشاهدة القنوات والأفلام"
    ]
  },
  {
    id: "android",
    device: "Android / Tablet",
    icon: "🤖",
    appName: "Hydra Prime",
    appLink: "https://play.google.com/store/apps/details?id=com.Hydraprimeonline",
    steps: [
      "قم بتحميل تطبيق Hydra Prime من Google Play",
      "قم بتثبيت التطبيق على جهازك",
      "قم بتسجيل الدخول ببيانات حسابك",
      "استمتع بالمحتوى"
    ]
  },
  {
    id: "windows",
    device: "Windows / Laptop",
    icon: "💻",
    appName: "Hydra Setup",
    appLink: "https://webecoistern.live/Hydra-Setup.exe",
    steps: [
      "قم بتحميل ملف التثبيت من الرابط أعلاه",
      "قم بتشغيل ملف التثبيت وتتبع خطوات التثبيت",
      "افتح التطبيق بعد التثبيت",
      "أدخل بيانات حسابك وابدأ المشاهدة"
    ]
  },
  {
    id: "smarttv_android",
    device: "Smart TV / TV Box / Fire Stick",
    icon: "📺",
    steps: [
      "قم بالدخول إلى متجر التطبيقات على جهازك",
      "ابحث عن تطبيق 'Downloader'",
      "ثبت التطبيق وافتحه",
      "أدخل الرقم التالي: 9001285",
      "اضغط Go لتحميل التطبيق",
      "أو يمكنك البحث عن 'Hydra Prime' في متجر بلاي"
    ]
  },
  {
    id: "smarttv_nonandroid",
    device: "Smart TV (Samsung, LG, إلخ)",
    icon: "📺",
    steps: [
      "قم بتحميل تطبيق BOB Player أو Ibo Player",
      "افتح التطبيق وسجل الدخول ببيانات حسابك",
      "قم بتصوير بيانات الـ Mac Address و Device Key من التطبيق",
      "أرسل الصورة عبر WhatsApp",
      "انتظر حتى يتم تفعيل حسابك من فريقنا"
    ]
  },
  {
    id: "mac",
    device: "Mac",
    icon: "🖥️",
    appName: "Hydra TV",
    appLink: "https://hydra-tv.com/mac.dmg",
    steps: [
      "قم بتحميل التطبيق من الرابط أعلاه",
      "افتح ملف DMG وقم بتثبيت التطبيق",
      "افتح التطبيق من Applications",
      "أدخل بيانات حسابك واستمتع بالمحتوى"
    ]
  }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [currentUser, setCurrentUser] = useState(user);
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [expandedDevice, setExpandedDevice] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const freshUser = getCurrentUser();
    if (freshUser) {
      setCurrentUser(freshUser);
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!currentUser) {
    return null;
  }

  const hasIPTVCredentials = currentUser.iptvUsername && currentUser.iptvPassword;

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">مرحبا بك في لوحة التحكم</h1>
            <p className="text-slate-400">إدارة حسابك والحصول على بيانات الاشتراك الخاص بك</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => navigate("/setup-guide")}
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              كيفية التشغيل
            </Button>
            <Button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Account Information Card */}
          <div className="md:col-span-1">
            <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6 h-full">
              <h2 className="text-2xl font-bold text-white mb-6">معلومات الحساب</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    رقم الهاتف
                  </label>
                  <div className="bg-slate-900 rounded-lg px-4 py-3 text-white font-mono text-sm break-all">
                    {currentUser.phone}
                  </div>
                </div>

                {currentUser.subscription && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        الباقة النشطة
                      </label>
                      <div className="bg-slate-900 rounded-lg px-4 py-3">
                        <div className="text-white font-semibold">
                          {currentUser.subscription.planName}
                        </div>
                        <div className="text-slate-400 text-xs mt-1">
                          €{currentUser.subscription.price} • {currentUser.subscription.months} شهور
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        ت��ريخ التفعيل
                      </label>
                      <div className="bg-slate-900 rounded-lg px-4 py-3 text-white text-sm">
                        {new Date(currentUser.subscription.purchasedAt).toLocaleDateString("ar-EG")}
                      </div>
                    </div>
                  </>
                )}

                <div className="pt-4 border-t border-slate-700/50">
                  <Button
                    onClick={() => navigate("/plans")}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 rounded-lg transition-colors"
                  >
                    ترقية الباقة
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* IPTV Credentials Card */}
          <div className="md:col-span-2">
            <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">بيانات حسابك على IPTV</h2>

              {!hasIPTVCredentials ? (
                <Alert className="border-yellow-500/50 bg-yellow-500/10 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-yellow-400" />
                  <AlertDescription className="text-yellow-400 text-sm">
                    جاري إعداد بيانات حسابك على IPTV. يرجى العودة قريباً!
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-6">
                  {/* Username Field */}
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      اسم المستخدم
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-900 border border-slate-700/50 rounded-lg px-4 py-3 text-white font-mono text-sm break-all">
                        {currentUser.iptvUsername}
                      </div>
                      <Button
                        onClick={() =>
                          copyToClipboard(currentUser.iptvUsername!, "username")
                        }
                        size="sm"
                        className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-lg transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                    {copied === "username" && (
                      <p className="text-xs text-green-400 mt-2">✓ تم النسخ!</p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      كلمة المرور
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-900 border border-slate-700/50 rounded-lg px-4 py-3 text-white font-mono text-sm break-all">
                        {showPassword
                          ? currentUser.iptvPassword
                          : "•".repeat(Math.min(currentUser.iptvPassword!.length, 20))}
                      </div>
                      <Button
                        onClick={() => setShowPassword(!showPassword)}
                        size="sm"
                        className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-lg transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() =>
                          copyToClipboard(currentUser.iptvPassword!, "password")
                        }
                        size="sm"
                        className="bg-slate-800 hover:bg-slate-700 text-amber-400 p-2 rounded-lg transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                    {copied === "password" && (
                      <p className="text-xs text-green-400 mt-2">✓ تم النسخ!</p>
                    )}
                  </div>

                  {/* Security Tips */}
                  <div className="bg-slate-900/50 border border-amber-500/20 rounded-lg p-4 mt-6">
                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <span className="text-amber-400">🔒</span> نصائح الأمان
                    </h3>
                    <ul className="space-y-2">
                      <li className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-amber-400 mt-1">✓</span>
                        <span>احفظ بيانات حسابك في مكان آمن</span>
                      </li>
                      <li className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-amber-400 mt-1">✓</span>
                        <span>لا تشارك كلمة المرور مع أحد</span>
                      </li>
                      <li className="text-sm text-slate-300 flex items-start gap-2">
                        <span className="text-amber-400 mt-1">✓</span>
                        <span>تواصل مع الدعم إذا احتجت للمساعدة</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Installation Guide Section */}
        {hasIPTVCredentials && (
          <div className="mt-12">
            <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6">🚀 طريقة تشغيل التطبيقات</h2>
              <p className="text-slate-400 mb-8">اختر نوع جهازك لمعرفة كيفية تحميل وتثبيت التطبيق</p>

              <div className="grid gap-4">
                {installationGuides.map((guide) => (
                  <div
                    key={guide.id}
                    className="border border-slate-700/50 rounded-lg overflow-hidden bg-slate-900/30 hover:border-amber-500/30 transition-colors"
                  >
                    <button
                      onClick={() =>
                        setExpandedDevice(
                          expandedDevice === guide.id ? null : guide.id
                        )
                      }
                      className="w-full flex items-center justify-between p-4 hover:bg-slate-900/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{guide.icon}</span>
                        <span className="text-lg font-semibold text-white">
                          {guide.device}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-amber-400 transition-transform ${
                          expandedDevice === guide.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expandedDevice === guide.id && (
                      <div className="px-4 pb-4 pt-0 border-t border-slate-700/50">
                        {guide.appLink && (
                          <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                            <a
                              href={guide.appLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-amber-400 hover:text-amber-300 text-sm font-semibold break-all flex items-center gap-2"
                            >
                              <span>📥</span>
                              {guide.appName}
                            </a>
                          </div>
                        )}

                        {guide.serverNumber && (
                          <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                            <p className="text-blue-300 text-sm mb-1">رقم السيرفر:</p>
                            <p className="text-white font-mono font-bold text-lg">
                              {guide.serverNumber}
                            </p>
                          </div>
                        )}

                        <div className="space-y-2">
                          <p className="text-slate-400 text-sm font-semibold mb-3">
                            خطوات التثبيت:
                          </p>
                          {guide.steps.map((step, idx) => (
                            <div
                              key={idx}
                              className="flex gap-3 text-slate-300 text-sm p-2 bg-slate-800/30 rounded"
                            >
                              <span className="text-amber-400 font-bold flex-shrink-0">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>

                        {guide.id === "smarttv_nonandroid" && (
                          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-green-400 text-sm">
                              💬 <strong>ملاحظة:</strong> بعد تصوير البيانات، يرجى التواصل معنا عبر WhatsApp لتفعيل حسابك
                            </p>
                          </div>
                        )}

                        {(guide.id === "iphone" || guide.id === "android" || guide.id === "windows") && (
                          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-green-400 text-sm">
                              💎 <strong>ملاحظة:</strong> بعد تثبيت التطبيق، يرجى التواصل معنا لتجهيز التجربة المجانية
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <p className="text-yellow-400 text-sm">
                  💬 <strong>هل تواجه مشكلة؟</strong> تواصل معنا عبر WhatsApp للحصول على دعم فني مباشر
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
            <div className="text-3xl mb-3">🎬</div>
            <h3 className="text-xl font-bold text-white mb-2">9000+ قناة</h3>
            <p className="text-slate-400 text-sm">محتوى متنوع من أفضل القنوات العربية والعالمية</p>
          </div>

          <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
            <div className="text-3xl mb-3">🎥</div>
            <h3 className="text-xl font-bold text-white mb-2">21000+ فيلم</h3>
            <p className="text-slate-400 text-sm">مكتبة ضخمة من أحدث الأفلام بجودة عالية</p>
          </div>

          <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6">
            <div className="text-3xl mb-3">📺</div>
            <h3 className="text-xl font-bold text-white mb-2">8000+ مسلسل</h3>
            <p className="text-slate-400 text-sm">مسلسلات متنوعة من جميع أنحاء العالم</p>
          </div>
        </div>
      </div>
    </div>
  );
}
