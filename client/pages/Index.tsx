import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Carousel, CarouselCard } from "@/components/Carousel";
import {
  Play,
  Tv,
  Lock,
  Zap,
  BarChart3,
  Users,
  Menu,
  X,
  Globe,
} from "lucide-react";
import { useState } from "react";

export default function Index() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: "الرياضة", en: "Sports", href: "#" },
    { label: "أفلام", en: "Movies", href: "#" },
    { label: "مسلسلات", en: "TV Shows", href: "#" },
    { label: "البث المباشر", en: "Live TV", href: "#" },
    { label: "كيفية التشغيل", en: "Setup", href: "/setup-guide" },
  ];

  const featuredContent = [
    { title: "مسلسل مميز 1", category: "HD" },
    { title: "مباراة مهمة", category: "LIVE" },
    { title: "فيلم حصري", category: "4K" },
    { title: "محتوى ج��يد", category: "NEW" },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">AS</span>
              </div>
              <span className="text-white font-bold text-xl hidden sm:inline">
                Arab Stream
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-300 hover:text-amber-400 transition-colors text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              <button className="text-slate-300 hover:text-white p-2 md:p-0 hidden md:block">
                <Globe className="w-5 h-5" />
              </button>

              {user ? (
                <>
                  <Button
                    onClick={() => navigate("/dashboard")}
                    variant="ghost"
                    className="text-slate-300 hover:text-white hidden sm:inline-flex"
                  >
                    لوحة التحكم
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={() => navigate("/login")}
                    variant="ghost"
                    className="text-slate-300 hover:text-white hidden sm:inline-flex"
                  >
                    دخول
                  </Button>
                  <Button
                    onClick={() => navigate("/register")}
                    className="bg-amber-500 hover:bg-amber-600 text-black font-bold"
                  >
                    اشتراك
                  </Button>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white p-2"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-slate-300 hover:text-amber-400 transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] bg-gradient-to-b from-slate-900 via-black to-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              <div style={{ display: "flex", flexDirection: "row" }}>
                مرحباً بك في{" "}
              </div>
              <div className="text-amber-400">عرب ستريم</div>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-6 max-w-xl">
              استمتع بآلاف القنوات والأفلام والمسلسلات بجودة HD و 4K. بث مباشر
              للرياضة والأحداث الحية، كل ذلك في تطبيق واحد.
            </p>

            <div className="flex gap-4 flex-wrap">
              {user ? (
                <Button
                  onClick={() => navigate("/plans")}
                  className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  ابدأ المشاهدة
                </Button>
              ) : (
                <>
                  <Button
                    onClick={() => navigate("/free-trial")}
                    className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    جرّب مجاناً
                  </Button>
                  <Button
                    onClick={() => navigate("/login")}
                    variant="ghost"
                    className="border border-amber-400 text-amber-400 hover:bg-amber-400/10 px-8 py-3 rounded-lg"
                  >
                    لديك حساب؟ دخول
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content Carousel - TOD.tv Style */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            المحتوى المميز
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://cdn.builder.io/api/v1/image/assets%2Fc18caa3a457543bcbf090d7af4044031%2F2eb8aa6189a949529624f71f192269c6?format=webp&width=800",
                  title: "كأس العالم FIFA",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/cc477fee-4d30-3f3a-89fa-9b628202fbb4/044db062-cf07-54cb-b147-16a2c4d033cd/638931870986770000/0:0:1912:1080/642x361.125/964528c2-00fc-455f-8bec-83b5a7edef6c_back-to-ucl-carrousel-ar1.webp",
                  title: "مباراة مهمة 1",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/754de6ae-d6cf-37fd-9b46-057c50082108/044db062-cf07-54cb-b147-16a2c4d033cd/638931873704140000/0:0:1912:1080/642x361.125/743e74cd-15af-4296-a41e-7676d6d945f0_back-to-ucl-carrousel-ar2.webp",
                  title: "مباراة مهمة 2",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/496e669b-f745-367d-ba04-5576fb693390/044db062-cf07-54cb-b147-16a2c4d033cd/638931876420330000/0:0:1912:1080/642x361.125/3cdd5ac4-707d-4b98-bf15-3ca8d39209c6_back-to-ucl-carrousel-ar3.webp",
                  title: "مباراة م��مة 3",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/f8fd722e-0957-33bf-9165-6490767acd5f/044db062-cf07-54cb-b147-16a2c4d033cd/638931879410670000/0:0:1912:1080/642x361.125/7532ed7c-7f27-4954-846c-389198fe4860_back-to-ucl-carrousel-ar4.webp",
                  title: "مباراة مهمة 4",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-48 md:w-80 cursor-pointer group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 drop-shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Back to UCL Section */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            العودة إلى دوري الأبطال
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://img.tod.tv/resources/images/link/c5e668af-cb47-32f7-a8b7-b96a0964e8a1/044db062-cf07-54cb-b147-16a2c4d033cd/638931921418870000/0:0:1912:1080/642x361.125/f323a547-82c9-41b7-ad18-5430117415bc_back-to-ucl-carrousel-ar1.webp",
                  title: "Back to UCL 4-1",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/ea757790-df03-374c-8dcc-cc00752ac297/044db062-cf07-54cb-b147-16a2c4d033cd/638931923569980000/0:0:1912:1080/642x361.125/927fddf8-f13d-42fe-bf6b-f09e01f74c9e_back-to-ucl-carrousel-ar2.webp",
                  title: "Back to UCL 4-2",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/deb88249-0643-32a9-bb93-0d8712d37034/044db062-cf07-54cb-b147-16a2c4d033cd/638931925340800000/0:0:1912:1080/642x361.125/6d53300b-db34-4ac7-abc5-b5f71922ee3c_back-to-ucl-carrousel-ar3.webp",
                  title: "Back to UCL 4-3",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/a871d85c-76e6-3e14-983c-7d6828b546e7/044db062-cf07-54cb-b147-16a2c4d033cd/638931927013280000/0:0:1912:1080/642x361.125/e6a84a9c-6440-4b55-bcfb-0f505793b099_back-to-ucl-carrousel-ar4.webp",
                  title: "Back to UCL 4-4",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-48 md:w-80 cursor-pointer group overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Egyptian Series Section */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            مسلسلات مصرية
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://img.tod.tv/resources/images/link/3fa84212-dbbe-3f05-9b15-6d3dd9c9d2c8/b36a8540-cd79-5711-8144-a0808552572a/638766613215300000/0:0:3000:4500/420x630/3831229.webp",
                  title: "باب�� المجال",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/f63fd049-a5db-3b16-8c96-f1d54fe94baf/b36a8540-cd79-5711-8144-a0808552572a/638772757935160000/0:0:560:840/420x630/c06cfe5e-af30-4579-8a06-87296cf3599f_2.webp",
                  title: "في لحظة",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/35582db2-0403-3ae9-b7e1-61e1665f701d/b36a8540-cd79-5711-8144-a0808552572a/638751504241940000/0:0:1440:2160/420x630/3992918.webp",
                  title: "لانش بوكس",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/af635b71-c767-3b46-a1bf-72921a993ede/b36a8540-cd79-5711-8144-a0808552572a/638755915487300000/0:0:1440:2160/420x630/4671440.webp",
                  title: "سرا��",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/ac9cf14f-ce3a-3e9a-9329-c14ffde755c1/b36a8540-cd79-5711-8144-a0808552572a/638784085673580000/0:0:560:840/420x630/9b209617-454f-3f18-9396-328d83115d32_g-26f5a45b71poster.webp",
                  title: "محارب",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/0fdd6c62-355c-3666-882a-508c6bf91497/b36a8540-cd79-5711-8144-a0808552572a/638772916015160000/0:0:1440:2160/420x630/4d7e58de-f0ff-4292-b09b-4035250e0baa_be-athar-rajee-poster.webp",
                  title: "بأثر رجع��",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/2753e986-ad9d-3621-b018-0af1b13354b9/b36a8540-cd79-5711-8144-a0808552572a/638766610186000000/0:0:1440:2160/420x630/4261988.webp",
                  title: "القاتل الذي أحبني",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/f0986144-8e00-36da-b60b-285617c3ea80/b36a8540-cd79-5711-8144-a0808552572a/638935237850000000/0:0:2000:3000/420x630/eea87060-6ad2-324e-9f7e-42c64061731f_g-xx-a-nabilalgamil-250708288poster.webp",
                  title: "نبيل الجميل أخصائي ت��ميل",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-xs font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}

              {/* View All Card */}
              <div className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <div className="text-center">
                    <p className="text-white font-bold text-sm">عرض الكل</p>
                    <p className="text-slate-400 text-xs mt-1">( 7 )</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arabic Movies Section */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            أفلام عربية
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://img.tod.tv/resources/images/link/0420171d-9d83-3e29-a433-278e210ee314/b36a8540-cd79-5711-8144-a0808552572a/638935239650000000/0:0:2000:3000/420x630/0a279840-5ff8-3ff0-ae08-a79628bb1156_g-xx-a-almatarid-250708288poster.webp",
                  title: "المطاريد",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/cbe36768-cee7-3262-8a72-1c34d5b2683b/b36a8540-cd79-5711-8144-a0808552572a/638889351370000000/0:0:2000:3000/420x630/68431aec-dc05-3792-b19f-08800d89e4d2_g-xx-a-30maress-250708288poster.webp",
                  title: "30 مارس",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/f8472047-4430-3acd-a789-b55bb947d60d/b36a8540-cd79-5711-8144-a0808552572a/638889389530000000/0:0:2000:3000/420x630/22a8b47d-cc8a-32bd-9a72-f1655ebc33dd_g-xx-a-1111-250708288poster.webp",
                  title: "11:11",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/b3169c82-e7a1-3e62-91cc-4c9c619a9ac8/b36a8540-cd79-5711-8144-a0808552572a/638906695410000000/0:0:2000:3000/420x630/c43491c7-9235-3691-82db-af63fa0c82b6_g-xx-a-weshfewesh-25071520aposter.webp",
                  title: "وش في وش",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/51da97f4-3393-3aea-8c1d-e439f73e2759/b36a8540-cd79-5711-8144-a0808552572a/638889393310000000/0:0:2000:3000/420x630/48142a79-049a-3bdc-a91a-e83acec45571_g-xx-a-elenselnems-250708288poster.webp",
                  title: "الأنس والنمس",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/2f8519ee-a13b-3321-8650-72b27c52f0ea/b36a8540-cd79-5711-8144-a0808552572a/638898921780000000/0:0:2000:3000/420x630/8844f8e4-6f8a-3b6b-9fe1-7668071afec9_g-xx-a-elbobo-250708288poster.webp",
                  title: "البعبع",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/b7d08fc5-2961-32f0-9e03-c3d976a96916/b36a8540-cd79-5711-8144-a0808552572a/638888505020000000/0:0:2000:3000/420x630/c7755d15-146a-33f3-b8b1-3f245896d384_g-xx-a-shalaby-250708288poster.webp",
                  title: "شلبي",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/f0986144-8e00-36da-b60b-285617c3ea80/b36a8540-cd79-5711-8144-a0808552572a/638935237850000000/0:0:2000:3000/420x630/eea87060-6ad2-324e-9f7e-42c64061731f_g-xx-a-nabilalgamil-250708288poster.webp",
                  title: "نبيل الجميل أخصائي تجميل",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/d1546fef-00a9-3650-b935-fbe1b4e43afe/b36a8540-cd79-5711-8144-a0808552572a/638935241470000000/0:0:2000:3000/420x630/0ede3ff0-a4e2-325c-8638-d57dc895c483_g-xx-a-arousty-250708288poster.webp",
                  title: "عروستي",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/3ac9a722-fb58-33bd-a776-2225951aad43/b36a8540-cd79-5711-8144-a0808552572a/638766044300000000/0:0:1440:2160/420x630/4724029.webp",
                  title: "هروب إضطراري",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-xs font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}

              {/* View All Card */}
              <div className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <div className="text-center">
                    <p className="text-white font-bold text-sm">عرض الكل</p>
                    <p className="text-slate-400 text-xs mt-1">( 136 )</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movies Carousel Section */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            اختيارات عرب ستريم
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://img.tod.tv/resources/images/link/abb5b74b-ac5f-3ab0-9b2a-4056448d07f5/b36a8540-cd79-5711-8144-a0808552572a/638855064350000000/0:0:1120:1680/420x630/1ca3bdcf-0e9f-3b00-9222-72525345dc37_g-xx-e-thekingsman-25041023dposter.webp",
                  title: "The King's Man",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/e62a0a07-81b2-3674-aa0f-e2de5f744069/b36a8540-cd79-5711-8144-a0808552572a/638931911020000000/0:0:2000:3000/420x630/5787cc92-b3a6-363f-a1cb-a9fa02945a2e_g-xx-e-infinite-2109193d9poster.webp",
                  title: "Infinite",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/35f8c8cd-b662-37be-beed-9393ca98b418/b36a8540-cd79-5711-8144-a0808552572a/638937758660000000/0:0:2000:3000/420x630/45cbd7ed-6ba9-379b-a6ad-309e210399ad_g-xx-e-worldwarz-170119263poster.webp",
                  title: "World War Z",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/30a7dc00-5a97-3252-ad93-23a9a332ec1e/b36a8540-cd79-5711-8144-a0808552572a/638766581970000000/0:0:1440:2160/420x630/4149048.webp",
                  title: "The Beekeeper",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/742709dc-9a4e-3feb-bd1a-cc94a155c649/b36a8540-cd79-5711-8144-a0808552572a/638766583080000000/0:0:1440:2160/420x630/4693046.webp",
                  title: "Top Gun",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/a40de690-0935-3f9b-8f42-c1eedada9c0f/b36a8540-cd79-5711-8144-a0808552572a/638774523350000000/0:0:1440:2160/420x630/283eab61-099a-4178-9fd7-c32c38210287_spidermannowayhometrl.webp",
                  title: "Spider-Man: No Way Home",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/89dd83af-f16c-3a2d-9268-854ee9c1e1d5/b36a8540-cd79-5711-8144-a0808552572a/638919737720000000/0:0:1440:2160/420x630/30f6ec10-265e-3ef7-a6e9-f55ffd789c27_g-xx-e-darktower-17102636eposter.webp",
                  title: "The Dark Tower",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/fb6aeb51-be78-3756-b2ba-707be6394f74/b36a8540-cd79-5711-8144-a0808552572a/638768537540000000/0:0:560:840/420x630/b2c57d16-bd82-48f1-ad81-b606b11c9b4f_2.webp",
                  title: "Roman J. Israel, Esq.",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/ace69fb7-512c-3e80-abe2-13b5ef171cd4/b36a8540-cd79-5711-8144-a0808552572a/638928504690000000/0:0:2001:3000/420x630/81e08e1f-c5ea-4d17-87d1-2e99860f1f27_terminator-genisys-2.webp",
                  title: "Terminator Genisys",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/bfb7a446-2435-37eb-bf55-ac83df619d05/b36a8540-cd79-5711-8144-a0808552572a/638766582030000000/0:0:1440:2160/420x630/4149215.webp",
                  title: "John Wick: Chapter 4",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-xs font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}

              {/* View All Card */}
              <div className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <div className="text-center">
                    <p className="text-white font-bold text-sm">عرض الكل</p>
                    <p className="text-slate-400 text-xs mt-1">( 50+ )</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TV Series Carousel Section */}
      <section className="bg-black border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            مسلسلات حصرية
          </h2>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max md:min-w-full">
              {[
                {
                  img: "https://img.tod.tv/resources/images/link/a001c5a5-ff76-3f6e-9040-282ef482adb1/b36a8540-cd79-5711-8144-a0808552572a/638893713180000000/0:0:2001:3000/420x630/a5b98d62-3781-4887-87ea-498199279eee_twisted-metal-s2-2.webp",
                  title: "Twisted Metal",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/731b619f-86f8-36e0-9b9e-2dff63706299/b36a8540-cd79-5711-8144-a0808552572a/638786591830000000/0:0:1440:2160/420x630/ca38c05a-e627-3a67-8405-8a0036e7d0fc_g-72d5af1882poster.webp",
                  title: "MobLand",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/da4c1d56-15df-3acc-9bee-d0454f095570/b36a8540-cd79-5711-8144-a0808552572a/638937834360000000/0:0:1440:2160/420x630/b1ff5c7b-aa05-3f7c-8ab7-d54f30366a98_g-78fa53e763poster.webp",
                  title: "Outlander: Blood of My Blood",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/b18a36db-124b-36e1-861b-6180939ab069/b36a8540-cd79-5711-8144-a0808552572a/638928388700000000/0:0:2000:3000/420x630/6d8df835-d4f8-3fd6-9908-54e1d7c9456c_g-e3a227c48dposter.webp",
                  title: "Playing Gracie Darling",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/e21b4bbe-8488-3ea4-8b86-7bb56e1e1ab7/b36a8540-cd79-5711-8144-a0808552572a/638766614860000000/0:0:1440:2160/420x630/4611169.webp",
                  title: "Frasier",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/5f591502-5ce0-3ab7-b91d-4fce41a6e6ec/b36a8540-cd79-5711-8144-a0808552572a/638755898850000000/0:0:1440:2160/420x630/4491043.webp",
                  title: "Seal Team",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/9d5eb9fc-febb-3b7b-b1c4-af5395d27391/b36a8540-cd79-5711-8144-a0808552572a/638816888370000000/0:0:1120:1680/420x630/2e10d555-9ab8-336f-a355-1de4f0cb94a7_g-4393630357poster.webp",
                  title: "This City Is Ours",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/c62f6741-8149-3f4a-b9f8-1768e82f1dc2/b36a8540-cd79-5711-8144-a0808552572a/638875536210000000/0:0:2000:3000/420x630/27bc97a2-794f-3738-84b6-7f53f891a0d5_g-1fe64efe69poster.webp",
                  title: "Dexter: Resurrection",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/2c078b31-f08c-3a3b-9586-eaad9c2f63d8/b36a8540-cd79-5711-8144-a0808552572a/638766610530000000/0:0:1440:2160/420x630/4491045.webp",
                  title: "Evil",
                },
                {
                  img: "https://img.tod.tv/resources/images/link/05e79f7e-c557-3ef1-aa0c-2d61e57427c9/b36a8540-cd79-5711-8144-a0808552572a/638875660330000000/0:0:1120:1680/420x630/a4e60157-7f25-3393-a2d9-8797dd934f17_g-8f817ea3cfposter.webp",
                  title: "The Narrow Road to the Deep North",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(user ? "/dashboard" : "/login")}
                  className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="mt-2 text-xs font-semibold text-white truncate">
                    {item.title}
                  </h3>
                </div>
              ))}

              {/* View All Card */}
              <div className="flex-shrink-0 w-40 md:w-48 cursor-pointer group overflow-hidden rounded-xl">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <div className="text-center">
                    <p className="text-white font-bold text-sm">عرض الكل</p>
                    <p className="text-slate-400 text-xs mt-1">( 54 )</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="bg-black border-b border-slate-800 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            لماذا تختار <span className="text-amber-400">عرب ستريم</span>؟
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Tv,
                title: "مكتبة ضخمة",
                desc: "آلاف القن��ات والأفلام والمسلسلات",
              },
              {
                icon: Zap,
                title: "بث بدون توقف",
                desc: "تكنولوجيا متقدمة لضمان البث السلس",
              },
              {
                icon: Users,
                title: "متعدد الأجهزة",
                desc: "شاهد على التلفاز والهاتف والحاسوب",
              },
              {
                icon: Lock,
                title: "آمن وخاص",
                desc: "تشفير عالي حماية بيانات المستخدم",
              },
              {
                icon: BarChart3,
                title: "دعم 24/7",
                desc: "فريق دعم متواجد لمساعدتك دائماً",
              },
              {
                icon: Play,
                title: "جودة عالية",
                desc: "مشاهدة بجودة HD و 4K",
              },
            ].map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <Card
                  key={idx}
                  className="bg-slate-900 border-slate-800 p-6 hover:border-amber-400/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm">{feature.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-slate-950 py-20 px-4 xl:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl xl:text-4xl font-bold text-white mb-4">اختر باقتك</h2>
            <p className="text-slate-300 text-base xl:text-lg">جميع الباقات تتضمن كل المميزات</p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Plan 1: 3 Months */}
            <div className="relative bg-slate-900 border border-amber-500/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-xl font-bold text-white mb-2">باقة 3 شهور</h3>
              <p className="text-slate-400 text-sm mb-4">3 شهور</p>

              <div className="mb-6 pb-6 border-b border-amber-500/10">
                <div className="text-4xl font-bold text-amber-400">$ 15</div>
                <p className="text-slate-500 text-xs mt-2">دولار أمريكي</p>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm text-white">
                  <span>🔸 9000 قناة</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 21,000 فيلم</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 8,000 مسلسل</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 دعم فني 24/7</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 سيرفرات بدون تقطيع</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 إمكانية الطلب</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(user ? "/plans" : "/register")}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors"
              >
                اختر الباقة
              </button>
            </div>

            {/* Plan 2: 6 Months (Popular) */}
            <div className="relative bg-slate-900 border-2 border-amber-400 rounded-xl p-6 shadow-lg shadow-amber-400/20 xl:transform xl:scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-400 text-black px-3 py-1 xl:px-4 xl:py-2 rounded-full flex items-center gap-2 text-xs xl:text-sm font-bold">
                <span>⭐</span>
                الأكثر شهرة
              </div>

              <h3 className="text-xl font-bold text-white mb-2 mt-4">باقة 6 شهور + شهر مجاني</h3>
              <p className="text-slate-400 text-sm mb-4">7 شهور إجمالي</p>

              <div className="mb-6 pb-6 border-b border-amber-400/20">
                <div className="text-4xl font-bold text-amber-400">$ 20</div>
                <p className="text-slate-500 text-xs mt-2">دولار أمريكي</p>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm text-white">
                  <span>🔸 9000 ��ناة</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 21,000 فيلم</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 8,000 مسلسل</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 دعم فني 24/7</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 سيرفرات بدون تقطيع</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>��� إمكانية الطلب</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(user ? "/plans" : "/register")}
                className="w-full bg-amber-400 hover:bg-amber-500 text-black font-bold py-3 rounded-lg transition-colors"
              >
                اختر الباقة
              </button>
            </div>

            {/* Plan 3: 12 Months */}
            <div className="relative bg-slate-900 border border-amber-500/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-xl font-bold text-white mb-2">باقة سنة + 3 شهور مجانية</h3>
              <p className="text-slate-400 text-sm mb-4">15 شهر إجمالي</p>

              <div className="mb-6 pb-6 border-b border-amber-500/10">
                <div className="text-4xl font-bold text-amber-400">$ 30</div>
                <p className="text-slate-500 text-xs mt-2">دولار أمريكي</p>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm text-white">
                  <span>🔸 9000 قناة</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 21,000 فيلم</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 8,000 مسلسل</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 دعم فني 24/7</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 سيرفرات بدون تقطيع</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 إمكانية الطلب</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(user ? "/plans" : "/register")}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors"
              >
                اختر الباقة
              </button>
            </div>

            {/* Plan 4: 24 Months */}
            <div className="relative bg-slate-900 border border-amber-500/10 rounded-xl p-6 hover:border-amber-500/30 transition-colors">
              <h3 className="text-xl font-bold text-white mb-2">باقة سنتين + 3 شهور مجانية</h3>
              <p className="text-slate-400 text-sm mb-4">27 شهر إجمالي</p>

              <div className="mb-6 pb-6 border-b border-amber-500/10">
                <div className="text-4xl font-bold text-amber-400">$ 50</div>
                <p className="text-slate-500 text-xs mt-2">دولار أمريكي</p>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-sm text-white">
                  <span>🔸 9000 قناة</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 21,000 فيلم</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 8,000 مسلسل</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 دعم فني 24/7</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 سيرفرات بدون تقطيع</span>
                </li>
                <li className="flex items-center text-sm text-white">
                  <span>🔸 إمكانية الطلب</span>
                </li>
              </ul>

              <button
                onClick={() => navigate(user ? "/plans" : "/register")}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors"
              >
                اختر الباقة
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                  <span className="text-black font-bold text-xs">AS</span>
                </div>
                <span className="font-bold text-white">عرب ستريم</span>
              </div>
              <p className="text-slate-400 text-sm">
                منصة البث الموثوقة للمحتوى العربي والعالمي
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">الخدمات</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    الخطط
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    الميزات
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    الأجهزة المدعومة
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">الشركة</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    المدونة
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    تواصل معنا
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">قانوني</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    سياسة الخصوصية
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    شروط الاستخدام
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    الأسئلة الشائعة
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2024 عرب ستريم. جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
