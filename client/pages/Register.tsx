import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { Phone, Lock, Eye, EyeOff, ChevronDown, Search, X } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { ALL_COUNTRIES, searchCountries, type Country } from "@/lib/countries";

export default function Register() {
  const [selectedCountry, setSelectedCountry] = useState<Country>(ALL_COUNTRIES[1]); // Egypt as default
  const [countrySearch, setCountrySearch] = useState(ALL_COUNTRIES[1].name);
  const [isCountrySelectorOpen, setIsCountrySelectorOpen] = useState(false);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>(ALL_COUNTRIES);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  // Auto-detect user's country on page load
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

  const navigate = useNavigate();
  const { register } = useAuth();

  const phone = selectedCountry.code + phoneNumber;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!phoneNumber || !password || !confirmPassword) {
      setError("جميع الحقول مطلوبة");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمات المرور غير متطابقة");
      return;
    }

    if (password.length < 6) {
      setError("يجب أن تكون كلمة المرور 6 أحرف على الأقل");
      return;
    }

    if (phoneNumber.length < 7) {
      setError("رقم الهاتف غير صحيح");
      return;
    }

    setIsLoading(true);
    try {
      await register(phone, password);
      navigate("/plans");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "فشل التسجيل. حاول مرة أخرى."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center">
              <span className="text-black font-bold text-xl">عرب</span>
            </div>
            <span className="text-white font-bold text-3xl">Arab Stream</span>
          </div>
          <p className="text-slate-400">منصة البث الرائدة للمحتوى العربي</p>
        </div>

        {/* Form Container */}
        <div className="bg-slate-950 border border-slate-700/50 rounded-lg p-8">
          {/* Tab Buttons */}
          <div className="flex gap-1 bg-slate-900 p-1 rounded-lg mb-6">
            <Link
              to="/login"
              className="flex-1 py-2 px-4 rounded-md text-slate-400 hover:text-white font-medium text-center transition-colors"
            >
              تسجيل الدخول
            </Link>
            <button
              type="button"
              className="flex-1 py-2 px-4 rounded-md bg-amber-500 hover:bg-amber-600 text-black font-medium transition-colors"
            >
              إنشاء حساب
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert className="border-red-500/50 bg-red-500/10">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <AlertDescription className="text-red-400">{error}</AlertDescription>
              </Alert>
            )}

            {/* Phone Number Field */}
            <div>
              <label className="block text-white font-medium mb-2">رقم الهاتف</label>

              {/* Country Selector with Search */}
              <div className="relative mb-3">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-900 border border-slate-700/50 rounded-lg">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="ابحث عن دولتك..."
                    value={countrySearch}
                    onChange={(e) => handleCountrySearch(e.target.value)}
                    onFocus={() => setIsCountrySelectorOpen(true)}
                    disabled={isLoading}
                    className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-right disabled:opacity-50"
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
                      disabled={isLoading}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Selected Country Display */}
                {selectedCountry && (
                  <div className="mt-2 text-xs text-amber-400">
                    المفتاح المختار: {selectedCountry.flag} {selectedCountry.code} ({selectedCountry.name})
                  </div>
                )}

                {/* Dropdown Menu */}
                {isCountrySelectorOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((country) => (
                        <button
                          key={country.countryCode}
                          type="button"
                          onClick={() => handleSelectCountry(country)}
                          disabled={isLoading}
                          className={`w-full text-right px-4 py-3 text-white hover:bg-amber-500/20 transition-colors flex items-center justify-between text-sm border-b border-slate-800 last:border-b-0 disabled:opacity-50 ${
                            selectedCountry.countryCode === country.countryCode
                              ? "bg-amber-500/20 border-l-4 border-l-amber-400"
                              : ""
                          }`}
                        >
                          <span>{country.name}</span>
                          <span className="font-semibold">{country.flag} {country.code}</span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-center text-slate-400 text-sm">
                        لا توجد دول تطابق البحث
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Phone Number Input */}
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
                <input
                  type="tel"
                  placeholder="123456789"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  disabled={isLoading}
                  className="w-full bg-slate-900 border border-slate-700/50 rounded-lg pl-4 pr-12 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors disabled:opacity-50"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">رقمك الكامل: {phone}</p>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white font-medium mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="إنشاء كلمة مرور"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-slate-900 border border-slate-700/50 rounded-lg pl-12 pr-12 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-400 transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-white font-medium mb-2">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="تأكيد كلمة المرور"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-slate-900 border border-slate-700/50 rounded-lg pl-12 pr-12 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500/50 transition-colors disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-400 transition-colors"
                  disabled={isLoading}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-black font-bold py-3 rounded-lg transition-colors mt-8"
            >
              {isLoading ? "جاري التسجيل..." : "إنشاء حساب"}
            </button>

            {/* Login Link */}
            <p className="text-center text-slate-400 text-sm">
              لديك حساب بالفعل؟{" "}
              <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold">
                دخول
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
