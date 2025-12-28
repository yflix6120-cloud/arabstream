import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, Loader, Copy, Eye, EyeOff, Search, X } from "lucide-react";
import {
  getTrialCredentialByPhone,
  getAvailableTrialCredential,
  assignPhoneToTrialCredential,
} from "@/lib/dataStore";
import { ALL_COUNTRIES, searchCountries, type Country } from "@/lib/countries";

const WASENDER_API_KEY = "2213fa3baf62f35fa647cc644bf4232603793afa618b2e2287291e3c2010ae0c";

export default function FreeTrial() {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState<Country>(ALL_COUNTRIES[0]);
  const [countrySearch, setCountrySearch] = useState("");
  const [isCountrySelectorOpen, setIsCountrySelectorOpen] = useState(false);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>(ALL_COUNTRIES);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [successCredentials, setSuccessCredentials] = useState<{ username: string; password: string } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Detect user's country on page load
  useEffect(() => {
    const detectCountry = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/", {
          mode: "cors",
        });

        if (response.ok) {
          const data = await response.json();
          const detectedCountryCode = data.country_code;

          // Find matching country in our list
          const matchedCountry = ALL_COUNTRIES.find(
            (c) => c.countryCode === detectedCountryCode
          );

          if (matchedCountry) {
            setSelectedCountry(matchedCountry);
            setCountrySearch(matchedCountry.name);
          }
        }
      } catch (error) {
        console.log("Location detection skipped - will use default country");
      }
    };

    detectCountry();
  }, []);

  // Handle country search
  const handleCountrySearch = (query: string) => {
    setCountrySearch(query);
    if (query.trim()) {
      setFilteredCountries(searchCountries(query));
    } else {
      setFilteredCountries(ALL_COUNTRIES);
    }
  };

  // Handle country selection
  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    setCountrySearch(country.name);
    setIsCountrySelectorOpen(false);
  };

  const fullPhone = `${selectedCountry.code}${phoneNumber}`;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleReset = () => {
    setSuccessCredentials(null);
    setMessage("");
    setPhoneNumber("");
    setShowPassword(false);
  };

  const handleGetTrial = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phoneNumber.trim()) {
      setMessage("يرجى إدخال رقم الهاتف");
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Check if phone number already has a trial
      const existingTrial = await getTrialCredentialByPhone(fullPhone);

      if (existingTrial && existingTrial.used) {
        setMessage("لقد حصلت على تجرب�� مسبقاً ✅");
        setMessageType("success");
        setLoading(false);
        setPhoneNumber("");
        return;
      }

      // Get available credential
      const availableCredential = await getAvailableTrialCredential();

      if (!availableCredential) {
        setMessage("عذراً، لا توجد حسابات تجربة متاحة حالياً. يرجى المحاولة لاحقاً.");
        setMessageType("error");
        setLoading(false);
        return;
      }

      // Send message via Wasender API
      const messageText = `لمعرفة كيفية تشغيل الاشتراك :\nhttps://arabstream.store/setup-guide\n\nتفضل بيانات الحساب الخاص بك 🍿\n\nاليوزر 👈 ${availableCredential.username}\nالباسورد 👈 ${availableCredential.password}\n\nشكراً لاختيارك خدمتنا! 🎬`;

      const response = await fetch("https://wasenderapi.com/api/send-message", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${WASENDER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: fullPhone,
          text: messageText,
        }),
      });

      if (!response.ok) {
        throw new Error("فشل إرسال الرسالة عبر واتساب");
      }

      // Assign phone to credential
      await assignPhoneToTrialCredential(availableCredential.id, fullPhone);

      // Store credentials for display
      setSuccessCredentials({
        username: availableCredential.username,
        password: availableCredential.password,
      });

      setMessage("تم إرسال بيانات التجربة على واتساب ✅");
      setMessageType("success");
      setPhoneNumber("");
    } catch (error) {
      console.error("Error getting trial:", error);
      setMessage(
        error instanceof Error ? error.message : "حدث خطأ. يرجى المحاولة مرة أخرى."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl p-8 border border-yellow-600/20">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <span className="text-4xl">🎬</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              <p>احصل على تجربة مجانية</p>
              <p>لمدة يوم كامل</p>
            </h1>
            <p className="text-slate-400 text-lg">
              شاهد أفضل المحتوى بدون قيود
            </p>
          </div>

          {/* Alert Message */}
          {message && (
            <Alert
              className={`mb-6 border-l-4 ${
                messageType === "success"
                  ? "bg-green-500/10 border-l-green-500 border-green-500/30"
                  : "bg-red-500/10 border-l-red-500 border-red-500/30"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle className="h-4 w-4 text-green-400" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-400" />
              )}
              <AlertDescription
                className={messageType === "success" ? "text-green-400" : "text-red-400"}
              >
                {message}
              </AlertDescription>
            </Alert>
          )}

          {/* Success Credentials Section */}
          {successCredentials && (
            <div className="space-y-6 mb-6">
              {/* Credentials Display */}
              <div className="bg-slate-800/50 rounded-lg p-6 border border-yellow-600/20 space-y-4">
                <h2 className="text-xl font-bold text-white text-center mb-4">
                  🎉 بيانات الاشت��اك الخاص بك
                </h2>

                {/* Username Field */}
                <div>
                  <label className="block text-yellow-400 text-sm font-semibold mb-2">
                    اسم المستخدم
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={successCredentials.username}
                      readOnly
                      className="flex-1 bg-slate-700 border border-yellow-600/30 text-white px-4 py-2 rounded-lg font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => copyToClipboard(successCredentials.username, "username")}
                      className="bg-yellow-600 hover:bg-yellow-700 text-black p-2 rounded-lg transition-colors"
                      title="نسخ"
                    >
                      {copiedField === "username" ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-yellow-400 text-sm font-semibold mb-2">
                    كلمة المرور
                  </label>
                  <div className="flex gap-2">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={successCredentials.password}
                      readOnly
                      className="flex-1 bg-slate-700 border border-yellow-600/30 text-white px-4 py-2 rounded-lg font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="bg-slate-700 hover:bg-slate-600 text-yellow-400 p-2 rounded-lg transition-colors"
                      title={showPassword ? "إخفاء" : "إظهار"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(successCredentials.password, "password")}
                      className="bg-yellow-600 hover:bg-yellow-700 text-black p-2 rounded-lg transition-colors"
                      title="نسخ"
                    >
                      {copiedField === "password" ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Info Alert */}
                <Alert className="bg-blue-500/10 border-blue-500/30">
                  <AlertCircle className="h-4 w-4 text-blue-400" />
                  <AlertDescription className="text-blue-300 text-sm">
                    تم إرسال هذه البيانات إلى رقم الواتساب الخاص بك. احفظها في مكان آمن!
                  </AlertDescription>
                </Alert>
              </div>

              {/* Setup Guide Button */}
              <Button
                onClick={() => navigate("/setup-guide")}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
              >
                🎬 كيفية تشغيل الاشتراك
              </Button>

              {/* Another Trial Button */}
              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full border-yellow-600/30 text-yellow-400 hover:bg-yellow-600/10 font-bold py-3 px-4 rounded-lg transition-all"
              >
                طلب تجر��ة أخرى
              </Button>
            </div>
          )}

          {/* Form (show only if no successful credentials) */}
          {!successCredentials && (
          <form onSubmit={handleGetTrial} className="space-y-4">
            {/* Phone Input Section */}
            <div>
              <label className="block text-white text-sm font-semibold mb-3">
                رقم الهاتف
              </label>
              <div className="space-y-3">
                {/* Country Selector with Search */}
                <div className="relative">
                  <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border border-yellow-600/30 rounded-lg">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="ابحث عن دولتك..."
                      value={countrySearch}
                      onChange={(e) => handleCountrySearch(e.target.value)}
                      onFocus={() => setIsCountrySelectorOpen(true)}
                      className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-right"
                      dir="rtl"
                    />
                    {countrySearch && (
                      <button
                        type="button"
                        onClick={() => {
                          setCountrySearch("");
                          setFilteredCountries(ALL_COUNTRIES);
                        }}
                        className="text-slate-400 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Selected Country Display */}
                  {selectedCountry && (
                    <div className="mt-2 text-sm text-yellow-400">
                      المفتاح المختار: {selectedCountry.flag} {selectedCountry.code} ({selectedCountry.name})
                    </div>
                  )}

                  {/* Dropdown Menu */}
                  {isCountrySelectorOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-yellow-600/30 rounded-lg shadow-xl z-20 max-h-72 overflow-y-auto">
                      {filteredCountries.length > 0 ? (
                        filteredCountries.map((country) => (
                          <button
                            key={country.countryCode}
                            type="button"
                            onClick={() => handleSelectCountry(country)}
                            className={`w-full px-4 py-3 text-right text-white hover:bg-yellow-600/10 border-b border-yellow-600/10 transition-colors flex items-center justify-between ${
                              selectedCountry.countryCode === country.countryCode
                                ? "bg-yellow-600/20 border-l-4 border-l-yellow-400"
                                : ""
                            }`}
                          >
                            <span>{country.name}</span>
                            <span className="font-semibold">{country.flag} {country.code}</span>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-center text-slate-400">
                          لا توجد دول تطابق البحث
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Phone Input */}
                <Input
                  type="tel"
                  placeholder="أدخل رقمك هنا"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  className="w-full bg-slate-800 border-yellow-600/30 text-white placeholder-slate-500 focus:border-yellow-400 text-lg font-semibold"
                  dir="rtl"
                  maxLength={15}
                />
              </div>

              {/* Full Phone Display */}
              {phoneNumber && (
                <div className="mt-3 text-sm text-yellow-400 font-mono p-3 bg-slate-800/50 rounded-lg border border-yellow-600/20">
                  الرقم الكامل: {fullPhone}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-3 px-4 rounded-lg transition-all shadow-lg mt-6"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader className="h-4 w-4 animate-spin" />
                  جاري المعالجة...
                </div>
              ) : (
                "احصل على التجربة الآن"
              )}
            </Button>
          </form>
          )}

          {/* Features */}
          <div className="mt-8 pt-6 border-t border-yellow-600/20 space-y-3">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-lg">✓</span>
              <span className="text-sm">لا تحتاج بطاقة ائتمان</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-lg">✓</span>
              <span className="text-sm">إلغاء مجاني في أي وقت</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-lg">✓</span>
              <span className="text-sm">محتوى حصري وبدون إعلانا��</span>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              🔒 بيانات آمنة وموثوقة | شروط الاستخدام
            </p>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-6 text-center text-slate-500 text-sm">
          <p>هل لديك حساب بالفعل؟ <a href="/login" className="text-yellow-400 hover:text-yellow-300 font-semibold">دخول</a></p>
        </div>
      </div>
    </div>
  );
}
