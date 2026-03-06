import { useEffect, useRef, useState } from "react";
import { 
  Smartphone, 
  Wallet, 
  Building2, 
  CreditCard,
  Check,
  FileText,
  Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const paymentMethods = [
  {
    name: "JazzCash",
    icon: Smartphone,
    description: "Pakistan's leading mobile wallet",
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50"
  },
  {
    name: "EasyPaisa",
    icon: Wallet,
    description: "Telenor's digital payment solution",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50"
  },
  {
    name: "Bank Transfer",
    icon: Building2,
    description: "HBL, UBL, Meezan, Askari & more",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    name: "Credit/Debit Card",
    icon: CreditCard,
    description: "Visa, Mastercard via Stripe/PayPal",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50"
  }
];

const features = [
  "Invoices provided for all payments",
  "Corporate billing available",
  "Flexible payment schedules",
  "Secure transaction processing"
];

export default function PaymentOptions() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="payment-options" 
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        {/* Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge className="bg-brand-blue/10 text-brand-blue border-brand-blue/20 mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Payment Options
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Flexible Payment Options for{" "}
            <span className="text-gradient">Pakistani Businesses</span>
          </h2>
          <p className="text-lg text-slate-600">
            We accept all major Pakistani payment methods. Choose what works best for you.
          </p>
        </div>

        {/* Payment Methods Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {paymentMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <Card 
                key={method.name}
                className={`group card-hover border-slate-200 overflow-hidden transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    {method.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {method.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features & Notes */}
        <div 
          className={`grid md:grid-cols-2 gap-8 max-w-4xl mx-auto transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Features */}
          <Card className="border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-brand-green" />
                </div>
                <h3 className="font-semibold text-slate-900">Payment Benefits</h3>
              </div>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-brand-green flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Corporate Note */}
          <Card className="border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-purple/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand-purple" />
                </div>
                <h3 className="font-semibold text-slate-900">Corporate Billing</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Registered businesses can request formal invoices and corporate billing 
                arrangements. We support NET-15 and NET-30 payment terms for qualified clients.
              </p>
              <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600">
                <strong>Note:</strong> Cash on first meeting available in Lahore, 
                Islamabad & Karachi only.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
