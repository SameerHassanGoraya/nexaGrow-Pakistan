import { useEffect, useRef, useState } from "react";
import { Check, X, Star, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import pricingData from "@/content/pricing.json";
import { scrollToSection, openWhatsAppInquiry } from "@/lib/utils";

export default function Pricing() {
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

  const handleGetStarted = (_packageName: string) => {
    openWhatsAppInquiry(undefined, undefined, undefined);
  };

  return (
    <section 
      id="pricing" 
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
          <Badge className="bg-brand-green/10 text-brand-green border-brand-green/20 mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Transparent Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Packages Designed for{" "}
            <span className="text-gradient">Pakistani Businesses</span>
          </h2>
          <p className="text-lg text-slate-600">
            No hidden fees, no long-term contracts. Choose the plan that fits your 
            business size and growth goals.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingData.packages.map((pkg, index) => (
            <Card 
              key={pkg.id}
              className={`relative card-hover transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } ${pkg.popular 
                ? "ring-2 ring-brand-purple ring-offset-4 scale-105 md:scale-110 z-10" 
                : "border-slate-200"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-brand-purple text-white px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-4 text-center">
                <h3 className="text-xl font-semibold text-slate-900">{pkg.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{pkg.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-brand-purple">{pkg.price}</span>
                  <span className="text-slate-500">{pkg.period}</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Included Features */}
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Not Included */}
                {pkg.notIncluded.length > 0 && (
                  <div className="border-t border-slate-100 pt-4 mb-6">
                    <p className="text-xs text-slate-400 mb-2">Not included:</p>
                    <ul className="space-y-2">
                      {pkg.notIncluded.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                          <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button 
                  className={`w-full ${pkg.popular ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => handleGetStarted(pkg.name)}
                >
                  {pkg.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Notes */}
        <div 
          className={`mt-12 max-w-3xl mx-auto transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {pricingData.notes.map((note, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-600">
                  <Check className="w-4 h-4 text-brand-green" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tier-2/3 Cities Note */}
          <div className="mt-6 text-center">
            <p className="text-slate-600 mb-4">
              <strong>Special rates available for Tier-2/3 cities</strong> — 
              contact us for custom quotes tailored to your location.
            </p>
            <Button 
              variant="outline" 
              onClick={() => scrollToSection("booking")}
            >
              Request Custom Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
