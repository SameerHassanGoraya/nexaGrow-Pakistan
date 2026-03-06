import { useEffect, useRef, useState } from "react";
import { 
  GraduationCap, 
  Cpu, 
  Flag, 
  BarChart3, 
  Handshake, 
  Globe,
  Check,
  Star
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const differentiators = [
  {
    icon: GraduationCap,
    title: "AI & Cloud Expertise",
    description: "CEO Sameer Hassan (UMT) builds custom automation — not just generic templates. Every solution is engineered for your specific business needs.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Cpu,
    title: "Proprietary AI Tools",
    description: "We use fine-tuned models for Urdu/English content, local analytics, and Pakistan consumer behavior. Our AI understands your audience.",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Flag,
    title: "Pakistan-First Strategy",
    description: "We understand regional festivals (Eid, Basant, Independence Day), payment preferences (JazzCash/EasyPaisa), and cultural nuances.",
    color: "from-green-500 to-green-600"
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description: "Live dashboards + plain-English/Urdu insights — no vanity metrics. You'll always know exactly what you're getting for your investment.",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Handshake,
    title: "SME-Focused Pricing",
    description: "Enterprise results at startup-friendly retainers, with special rates for Tier-2/3 cities. Quality digital marketing shouldn't break the bank.",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: Globe,
    title: "Remote-First Delivery",
    description: "Expert service anywhere in Pakistan — no travel fees, no delays. We deliver via WhatsApp, Zoom, and cloud tools.",
    color: "from-cyan-500 to-cyan-600"
  }
];

export default function WhyChooseUs() {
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
      id="why-us" 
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
          <Badge className="bg-brand-purple/10 text-brand-purple border-brand-purple/20 mb-4">
            <Star className="w-3 h-3 mr-1" />
            Why Choose Us
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The NexaGrow{" "}
            <span className="text-gradient">Difference</span>
          </h2>
          <p className="text-lg text-slate-600">
            We&apos;re not just another digital marketing agency. We&apos;re your growth partners 
            with deep expertise in AI, automation, and the Pakistani market.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                className={`group card-hover border-slate-200 overflow-hidden transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div 
          className={`mt-16 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-purple/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-brand-purple" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">30-Day Guarantee</div>
                  <div className="text-sm text-slate-600">Results or refund</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">No Long-Term Contracts</div>
                  <div className="text-sm text-slate-600">Month-to-month flexibility</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">24-Hour Response</div>
                  <div className="text-sm text-slate-600">Quick support always</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Local Payment Methods</div>
                  <div className="text-sm text-slate-600">JazzCash, EasyPaisa & more</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
