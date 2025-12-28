import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, ChevronRight } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

type DeviceType = 
  | "iphone" 
  | "android" 
  | "windows" 
  | "mac" 
  | "smarttv" 
  | "nonappTV" 
  | "tvbox" 
  | "receiver" 
  | null;

interface DeviceOption {
  id: DeviceType;
  name: string;
  icon: string;
  description: string;
}

const DEVICE_OPTIONS: DeviceOption[] = [
  {
    id: "iphone",
    name: "iPhone / iPad",
    icon: "🍎",
    description: "أجهزة آبل",
  },
  {
    id: "android",
    name: "هاتف أندرويد / تابلت",
    icon: "🤖",
    description: "هواتف وأجهزة لوحية",
  },
  {
    id: "windows",
    name: "Windows / كمبيوتر / لاب توب",
    icon: "🖥️",
    description: "أجهزة ويندوز",
  },
  {
    id: "mac",
    name: "Mac",
    icon: "🍎",
    description: "أجهزة ماك",
  },
  {
    id: "smarttv",
    name: "Smart TV / Android TV",
    icon: "📺",
    description: "شاشات ذكية أندر��يد",
  },
  {
    id: "nonappTV",
    name: "Samsung / LG TV",
    icon: "📺",
    description: "شاشات بدون تطبيقات",
  },
  {
    id: "tvbox",
    name: "TV Box / Fire Stick",
    icon: "📦",
    description: "أجهزة التلفاز",
  },
  {
    id: "receiver",
    name: "رسيفر",
    icon: "📡",
    description: "أجهزة الاستقبال",
  },
];

const SETUP_INSTRUCTIONS = {
  iphone: {
    title: "تثبيت على iPhone / iPad",
    steps: [
      {
        number: 1,
        title: "تحميل التطبيق",
        description: "قم بتحميل الت��بيق 000 Player من متجر App Store",
        link: "https://apps.apple.com/us/app/000-player/id1665441224",
        linkText: "افتح App Store",
      },
      {
        number: 2,
        title: "إدخال رقم السيرفر",
        description: "بعد تثبيت التطبيق، قم بإدخال رقم السيرفر في اخر خانة :",
        code: "999",
      },
      {
        number: 3,
        title: "الاتصال بنا",
        description: "💎 أبلغنا عبر WhatsApp حتى نقوم بتجهيز التجربة المجانية لك",
        note: true,
      },
    ],
  },
  android: {
    title: "تثبيت على هاتف / تابلت أندرويد",
    steps: [
      {
        number: 1,
        title: "تحميل التطبيق",
        description: "قم بتحميل تطبيق Hydra Prime من متجر Google Play",
        link: "https://play.google.com/store/apps/details?id=com.Hydraprimeonline",
        linkText: "افتح Google Play",
      },
      {
        number: 2,
        title: "تثبيت التطبيق",
        description: "قم بتثبيت التطبيق على جهازك",
      },
      {
        number: 3,
        title: "الاتصال بنا",
        description: "💎 أبلغنا عبر WhatsApp حتى نقوم بتجهيز التجربة المجانية لك",
        note: true,
      },
    ],
  },
  windows: {
    title: "تثبيت على Windows / كمبيوتر / لاب توب",
    steps: [
      {
        number: 1,
        title: "تحميل البرنامج",
        description: "قم بتحميل برنامج Hydra من الرابط التالي:",
        link: "https://webecoistern.live/Hydra-Setup.exe",
        linkText: "تحميل البرنامج",
      },
      {
        number: 2,
        title: "تثبيت البرنامج",
        description: "قم بتشغيل ملف التثب��ت واتبع التعليمات على الشاشة",
      },
      {
        number: 3,
        title: "الاتصال بنا",
        description: "💎 أبلغنا عبر WhatsApp حتى نقوم بتجهيز التجربة المجانية لك",
        note: true,
      },
    ],
  },
  mac: {
    title: "تثبيت على Mac",
    steps: [
      {
        number: 1,
        title: "تحميل البرنامج",
        description: "قم بتحميل برنامج Hydra للماك من الرابط التالي:",
        link: "https://hydra-tv.com/mac.dmg",
        linkText: "تحميل برنامج Mac",
      },
      {
        number: 2,
        title: "تثبيت البرنامج",
        description: "قم بفتح ملف DMG واتبع التعليمات على الشاشة",
      },
      {
        number: 3,
        title: "الاتصال بنا",
        description: "💎 أبلغنا عبر WhatsApp حتى نقوم بتجهيز التجربة المجانية لك",
        note: true,
      },
    ],
  },
  smarttv: {
    title: "تثبيت على Smart TV / Android TV / TV Box / Fire Stick",
    steps: [
      {
        number: 1,
        title: "خطوة 1: تحميل تطبيق Downloader",
        description: "قم بالدخ��ل إلى متجر التطبيقات وابحث عن [downloader]",
      },
      {
        number: 2,
        title: "خطوة 2: تثبيت التطبيق",
        description: "قم بتثبيت تطبيق Downloader",
      },
      {
        number: 3,
        title: "خطوة 3: إدخال الرقم",
        description: "قم بالدخول على التطبيق وإدخال الرقم التالي:",
        code: "9001285",
      },
      {
        number: 4,
        title: "خطوة 4: اضغط Go",
        description: "اضغط على زر Go لتحميل التطبيق",
      },
      {
        number: 5,
        title: "البديل: Hydra Prime من Google Play",
        description: "أو يمكنك تحميل تطبيق Hydra Prime مباشرة من متجر Google Play",
        link: "https://play.google.com/store/apps/details?id=com.Hydraprimeonline",
        linkText: "افتح Google Play",
      },
    ],
  },
  nonappTV: {
    title: "تثبيت على Samsung / LG (بدون تطبيقات)",
    steps: [
      {
        number: 1,
        title: "تحميل تطبيق BOB Player أو Ibo Player",
        description: "قم بتحميل أحد التطبيقات التالية على جهازك:",
      },
      {
        number: 2,
        title: "الحصول على بيانات الجهاز",
        description: "بعد فتح التطبيق، ستظهر لك البيانات التالية:",
        details: ["Mac Address", "Device Key"],
      },
      {
        number: 3,
        title: "إرسال الصورة",
        description: "قم بتصوير البيانات (Mac Address و Device Key) وأرسلها لنا عبر WhatsApp",
      },
      {
        number: 4,
        title: "الانتظار للتفعيل",
        description: "سيتم تفعيل التجربة من قبل فريقنا وسنرسل لك رسالة التفعيل",
        note: true,
      },
    ],
  },
  tvbox: {
    title: "تثبيت على TV Box / Fire Stick",
    steps: [
      {
        number: 1,
        title: "خطوة 1: تحميل تطبيق Downloader",
        description: "قم بالدخول إلى متجر التطبيقات وابحث عن [downloader]",
      },
      {
        number: 2,
        title: "خطوة 2: تثبيت التطبيق",
        description: "قم بتثبيت تطبيق Downloader",
      },
      {
        number: 3,
        title: "خطوة 3: إدخال الرقم",
        description: "قم بالدخول على التطبيق وإدخال الرقم التالي:",
        code: "9001285",
      },
      {
        number: 4,
        title: "خطوة 4: اضغط Go",
        description: "اضغط على زر Go لتحميل التطبيق",
      },
      {
        number: 5,
        title: "البديل: Hydra Prime",
        description: "أو يمكنك تحميل تطبيق Hydra Prime من متجر Google Play",
        link: "https://play.google.com/store/apps/details?id=com.Hydraprimeonline",
        linkText: "افتح Google Play",
      },
    ],
  },
  receiver: {
    title: "الرسيفرات",
    steps: [
      {
        number: 1,
        title: "التواصل مع فريقنا",
        description: "سيتم متابعتك من قبل أحد أعضاء فريق العملاء لدينا",
      },
      {
        number: 2,
        title: "الدعم المباشر",
        description: "سيتم الرد عليك في أقرب وقت عبر WhatsApp",
        note: true,
      },
    ],
  },
};

export default function SetupGuide() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>(null);

  const instructions = selectedDevice ? SETUP_INSTRUCTIONS[selectedDevice] : null;

  return (
    <div className="min-h-screen bg-black p-4 sm:p-8" dir="rtl">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            🎬 كيفية تشغيل الاشتراك
          </h1>
          <p className="text-yellow-400 text-lg">
            اختر نوع جهازك واتبع التعليمات
          </p>
        </div>

        {!selectedDevice ? (
          <>
            {/* Device Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {DEVICE_OPTIONS.map((device) => (
                <button
                  key={device.id}
                  onClick={() => setSelectedDevice(device.id)}
                  className="group"
                >
                  <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-yellow-600/20 p-6 hover:border-yellow-400/50 transition-all cursor-pointer h-full hover:shadow-xl">
                    <div className="text-4xl mb-4">{device.icon}</div>
                    <h3 className="text-white font-bold text-lg mb-1">
                      {device.name}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">
                      {device.description}
                    </p>
                    <div className="text-yellow-400 group-hover:translate-x-1 transition-transform">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </Card>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Back Button */}
            <Button
              onClick={() => setSelectedDevice(null)}
              className="mb-8 bg-slate-800 hover:bg-slate-700 text-white border border-yellow-600/20"
            >
              ← العودة
            </Button>

            {/* Instructions */}
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-yellow-600/20 p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                {instructions?.title}
              </h2>

              <div className="space-y-8">
                {instructions?.steps.map((step) => (
                  <div
                    key={step.number}
                    className="border-r-4 border-yellow-400 pr-6 pl-4"
                  >
                    {/* Step Header */}
                    <div className="flex items-start gap-4 mb-3">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                        <span className="text-black font-bold text-lg">
                          {step.number}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Step Description */}
                    <div className="ml-16">
                      <p className="text-slate-300 mb-3">
                        {step.description}
                      </p>

                      {/* Code Block */}
                      {step.code && (
                        <div className="bg-black/50 border border-yellow-600/30 rounded-lg p-4 mb-3 font-mono">
                          <p className="text-yellow-400 text-center text-xl font-bold">
                            {step.code}
                          </p>
                        </div>
                      )}

                      {/* Link Button */}
                      {step.link && (
                        <a href={step.link} target="_blank" rel="noopener noreferrer">
                          <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold mb-3">
                            {step.linkText || "افتح الرابط"}
                          </Button>
                        </a>
                      )}

                      {/* Details List */}
                      {step.details && (
                        <ul className="space-y-2 mb-3">
                          {step.details.map((detail) => (
                            <li key={detail} className="text-slate-300 flex items-center gap-2">
                              <span className="text-yellow-400">•</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Note Alert */}
                      {step.note && (
                        <Alert className="bg-yellow-500/10 border-yellow-500/30">
                          <AlertCircle className="h-4 w-4 text-yellow-400" />
                          <AlertDescription className="text-yellow-300">
                            {step.description}
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Message */}
              <div className="mt-10 pt-8 border-t border-yellow-600/20">
                <Alert className="bg-blue-500/10 border-blue-500/30">
                  <AlertCircle className="h-4 w-4 text-blue-400" />
                  <AlertDescription className="text-blue-300">
                    إذا واجهت أي مشاكل أثناء التثبيت، لا تتردد في التواصل معنا عبر WhatsApp 💬
                  </AlertDescription>
                </Alert>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
