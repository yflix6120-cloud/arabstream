import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { subscriptionPlans } from "@/lib/dataStore";
import { Star } from "lucide-react";

export default function Plans() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSelectPlan = (planId: string) => {
    navigate(`/checkout/${planId}`);
  };

  const plansData = [
    {
      name: "باقة 3 شهور",
      duration: "3 شهور",
      price: 15,
      totalMonths: "3 شهور إجمالي",
      popular: false,
      planId: "plan-3",
    },
    {
      name: "باقة 6 شهور + شهر مجاني",
      duration: "7 شهور إجمالي",
      price: 20,
      totalMonths: "7 شهور إجمالي",
      popular: true,
      planId: "plan-6",
    },
    {
      name: "باقة سنة + 3 شهور مجانية",
      duration: "15 شهر إجمالي",
      price: 30,
      totalMonths: "15 شهر إجمالي",
      popular: false,
      planId: "plan-12",
    },
    {
      name: "باقة سنتين + 3 شهور مجانية",
      duration: "27 شهر إجمالي",
      price: 50,
      totalMonths: "27 شهر إجمالي",
      popular: false,
      planId: "plan-24",
    },
  ];

  const features = [
    "🔸 9000 قناة",
    "🔸 21,000 فيلم",
    "🔸 8,000 مسلسل",
    "🔸 دعم فني 24/7",
    "🔸 سيرفرات بدون تقطيع",
    "🔸 إمكانية الطلب",
  ];

  return (
    <section className="bg-slate-950 py-20 px-4 xl:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl xl:text-4xl font-bold text-white mb-4">اختر باقتك</h2>
          <p className="text-slate-300 text-base xl:text-lg">جميع الباقات تتضمن كل المميزات</p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 xl:gap-6">
          {plansData.map((plan) => (
            <div
              key={plan.planId}
              className={`relative rounded-xl p-6 transition-all duration-300 ${
                plan.popular
                  ? "bg-slate-900 border-2 border-amber-400 shadow-lg shadow-amber-400/20 xl:transform xl:scale-105"
                  : "bg-slate-900 border border-amber-500/10 hover:border-amber-500/30"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-400 text-black px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold z-10">
                  <Star className="w-4 h-4 fill-black" />
                  الأكثر شهرة
                </div>
              )}

              {/* Plan Name and Duration */}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-slate-400 text-sm mb-4">{plan.duration}</p>

              {/* Price Section */}
              <div className="mb-6 pb-6 border-b border-amber-500/10">
                <div className="text-4xl font-bold text-amber-400">
                  $ {plan.price}
                </div>
                <p className="text-slate-500 text-xs mt-2">دولار أمريكي</p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-6">
                {features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-sm text-white"
                  >
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                onClick={() => handleSelectPlan(plan.planId)}
                className={`w-full font-bold py-3 rounded-lg transition-colors ${
                  plan.popular
                    ? "bg-amber-400 hover:bg-amber-500 text-black"
                    : "bg-slate-700 hover:bg-slate-600 text-white"
                }`}
              >
                اختر الباقة
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
