import { useEffect, useRef, useState } from "react";
import { 
  Smartphone, 
  MessageCircle, 
  Bot, 
  Target, 
  BarChart3, 
  Video,
  Check,
  ArrowRight,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import servicesData from "@/content/services.json";
import { scrollToSection } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  MessageCircle,
  Bot,
  Target,
  BarChart3,
  Video,
};

export default function Services() {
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
      id="services" 
      ref={sectionRef}
      className="section-padding bg-slate-50"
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
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Everything You Need to{" "}
            <span className="text-gradient">Grow Online</span>
          </h2>
          <p className="text-lg text-slate-600">
            From AI-powered content to WhatsApp automation — we provide end-to-end 
            digital marketing solutions tailored for Pakistani businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.services.map((service, index) => {
            const Icon = iconMap[service.icon] || Star;
            return (
              <Card 
                key={service.id}
                className={`group card-hover border-slate-200 overflow-hidden transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${service.popular ? "ring-2 ring-brand-purple ring-offset-2" : ""}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {service.popular && (
                  <div className="bg-brand-purple text-white text-xs font-semibold px-4 py-1 text-center">
                    Most Popular
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 bg-brand-purple/10 rounded-xl flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-colors">
                      <Icon className="w-7 h-7 text-brand-purple group-hover:text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-brand-purple">{service.price}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mt-4">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-brand-purple group-hover:text-white transition-colors"
                    onClick={() => scrollToSection("booking")}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div 
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-slate-600 mb-4">
            Not sure which service is right for you? Get a free consultation.
          </p>
          <Button 
            size="lg" 
            className="btn-primary"
            onClick={() => scrollToSection("booking")}
          >
            Book Free Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
