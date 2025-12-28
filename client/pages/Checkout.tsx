import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/lib/authContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { subscriptionPlans, updateUserSubscription, getRandomAvailableCredential, assignCredentialToUser } from "@/lib/dataStore";
import { AlertCircle, CheckCircle, ChevronRight } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

declare global {
  interface Window {
    paypal?: {
      Buttons: (config: any) => { render: (selector: string) => Promise<void> };
    };
  }
}

export default function Checkout() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [plan, setPlan] = useState<(typeof subscriptionPlans)[0] | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "error"
  >("idle");
  const [paymentMessage, setPaymentMessage] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    const foundPlan = subscriptionPlans.find((p) => p.id === planId);
    if (!foundPlan) {
      navigate("/plans");
      return;
    }

    setPlan(foundPlan);
  }, [planId, user, navigate]);

  useEffect(() => {
    if (plan) {
      loadPayPalScript();
    }
  }, [plan]);

  const loadPayPalScript = () => {
    const existingScript = document.querySelector('script[src*="paypal.com"]');

    if (existingScript) {
      if (window.paypal) {
        initializePayPalButtons();
      }
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://www.paypal.com/sdk/js?client-id=AbiUprNzoossJzo_5QGTk_5w2HhET7JLtZgHsW2x3jaMTx7nm1k_WR3Dp_jgPF4jhg4Vag2HKFBQ4shH&currency=EUR&components=buttons,funding-eligibility";
    script.async = true;
    script.onload = () => {
      setTimeout(() => {
        initializePayPalButtons();
      }, 100);
    };
    script.onerror = () => {
      console.error("Failed to load PayPal script");
      setPaymentMessage("فشل تحميل PayPal. يرجى تحديث الصفحة.");
    };
    document.body.appendChild(script);
  };

  const initializePayPalButtons = () => {
    if (!window.paypal || !plan || !user) {
      console.log("PayPal not ready:", {
        paypal: !!window.paypal,
        plan: !!plan,
        user: !!user,
      });
      return;
    }

    const container = document.getElementById("paypal-button-container");
    if (!container) {
      console.log("Container not found");
      return;
    }

    container.innerHTML = "";

    try {
      window.paypal
        .Buttons({
          style: {
            layout: "vertical",
            color: "gold",
            shape: "rect",
            label: "pay",
          },
          createOrder: async (data: any, actions: any) => {
            return actions.order.create({
              intent: "CAPTURE",
              purchase_units: [
                {
                  amount: {
                    currency_code: "EUR",
                    value: plan.price.toString(),
                  },
                  description: plan.name,
                },
              ],
            });
          },
          onApprove: async (data: any, actions: any) => {
            setPaymentStatus("processing");

            try {
              const details = await actions.order.capture();

              if (details.status === "COMPLETED") {
                try {
                  // Step 1: Update subscription
                  const updatedUser = await updateUserSubscription(user.id, plan.id);

                  // Step 2: Assign credentials
                  const availableCredential = await getRandomAvailableCredential();
                  if (availableCredential) {
                    await assignCredentialToUser(user.id, availableCredential.id);
                  }

                  setPaymentStatus("success");
                  setPaymentMessage(
                    "تم الدفع بنجاح! بيانات حسابك جاهزة. سيتم نقلك إلى لوحة التحكم..."
                  );

                  setTimeout(() => {
                    navigate("/dashboard");
                  }, 2000);
                } catch (dbError) {
                  console.error("Database error after payment:", dbError);
                  setPaymentStatus("error");
                  setPaymentMessage(
                    "تم الدفع لكن حدث خطأ في حفظ البيانات. يرجى التواصل مع الدعم."
                  );
                }
              }
            } catch (error) {
              console.error("Payment error:", error);
              setPaymentStatus("error");
              setPaymentMessage(
                "فشل معالجة الدفع. يرجى المحاولة مرة أخرى."
              );
            }
          },
          onError: (err: any) => {
            console.error("PayPal error:", err);
            setPaymentStatus("error");
            setPaymentMessage("فشل الدفع. يرجى المحاولة مرة أخرى.");
          },
        })
        .render("#paypal-button-container");
    } catch (error) {
      console.error("Failed to render PayPal buttons:", error);
      setPaymentMessage(
        "فشل تحميل زر الدفع. يرجى تحديث الصفحة."
      );
    }
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">إتمام الدفع</h1>
          <p className="text-slate-400">
            دفع آمن بو��سطة PayPal
          </p>
        </div>

        {paymentStatus === "success" && (
          <Alert className="mb-8 border-green-500/50 bg-green-500/10 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <AlertDescription className="text-green-400">
              {paymentMessage}
            </AlertDescription>
          </Alert>
        )}

        {paymentStatus === "error" && (
          <Alert className="mb-8 border-red-500/50 bg-red-500/10 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <AlertDescription className="text-red-400">
              {paymentMessage}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">ملخص الطلب</h2>

              {/* Plan Details */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">الباقة:</span>
                  <span className="font-semibold text-white">{plan.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">المدة:</span>
                  <span className="font-semibold text-white">{plan.totalMonths} شهر</span>
                </div>
                {plan.freeMonths > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-amber-400">أشهر مجانية:</span>
                    <span className="font-semibold text-amber-400">{plan.freeMonths} شهور</span>
                  </div>
                )}
                <div className="border-t border-slate-700 pt-4 flex justify-between items-center">
                  <span className="text-lg font-bold text-white">السعر الإجمالي:</span>
                  <span className="text-lg font-bold text-amber-400">
                    €{plan.price}
                  </span>
                </div>
              </div>

              {/* Security Info */}
              <div className="bg-slate-900/50 border border-amber-500/20 rounded-lg p-4 mb-8">
                <p className="text-sm text-slate-300 flex items-start gap-2 mb-2">
                  <span className="text-amber-400 mt-0.5">✓</span>
                  <span>دفع آمن مع PayPal</span>
                </p>
                <p className="text-sm text-slate-300 flex items-start gap-2 mb-2">
                  <span className="text-amber-400 mt-0.5">✓</span>
                  <span>تسليم بيانات الحساب فوراً</span>
                </p>
                <p className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">✓</span>
                  <span>ضمان استعادة أموالك خلال 7 أيام</span>
                </p>
              </div>

              {/* PayPal Button */}
              <div
                id="paypal-button-container"
                className={paymentStatus === "processing" ? "opacity-50 pointer-events-none" : ""}
              />

              {paymentStatus === "processing" && (
                <div className="flex items-center justify-center py-4">
                  <div className="text-slate-400">جاري معالجة الدفع...</div>
                </div>
              )}
            </div>
          </div>

          {/* What's Included */}
          <div>
            <div className="bg-slate-950 border border-slate-700/50 rounded-xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6">ما الذي ستحصل عليه</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span className="text-slate-300 text-sm">الو��ول الكامل لجميع القنوات</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span className="text-slate-300 text-sm">جودة بث عالية الدقة</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span className="text-slate-300 text-sm">دعم متعدد الأجهزة</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span className="text-slate-300 text-sm">دعم فني 24/7</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">✓</span>
                  <span className="text-slate-300 text-sm">بدون رسوم مخفية</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-8">
          <Button
            onClick={() => navigate("/plans")}
            className="text-slate-400 hover:text-amber-400 bg-transparent hover:bg-slate-900/50 border border-slate-700/50 px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            العودة للباقات
          </Button>
        </div>
      </div>
    </div>
  );
}
