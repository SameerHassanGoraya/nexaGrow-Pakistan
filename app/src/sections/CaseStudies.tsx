import { useEffect, useRef, useState } from "react";
import { 
  UtensilsCrossed, 
  Stethoscope, 
  ShoppingBag, 
  GraduationCap, 
  Package,
  TrendingUp,
  MapPin,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import caseStudiesData from "@/content/caseStudies.json";
import { scrollToSection } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  UtensilsCrossed,
  Stethoscope,
  ShoppingBag,
  GraduationCap,
  Package,
};

export default function CaseStudies() {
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
      id="case-studies" 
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
          <Badge className="bg-brand-blue/10 text-brand-blue border-brand-blue/20 mb-4">
            <TrendingUp className="w-3 h-3 mr-1" />
            Success Stories
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Real Results for{" "}
            <span className="text-gradient">Pakistani Businesses</span>
          </h2>
          <p className="text-lg text-slate-600">
            See how we&apos;ve helped businesses across Pakistan achieve remarkable growth 
            with our AI-powered digital marketing solutions.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudiesData.caseStudies.map((study, index) => {
            const Icon = iconMap[study.icon] || TrendingUp;
            return (
              <Card 
                key={study.id}
                className={`group card-hover border-slate-200 overflow-hidden transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Header with Gradient */}
                <div className={`h-2 bg-gradient-to-r ${study.color}`} />
                
                <CardContent className="p-6">
                  {/* Business Info */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${study.color} flex items-center justify-center text-white`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{study.business}</h3>
                        <div className="flex items-center gap-1 text-sm text-slate-500">
                          <MapPin className="w-3 h-3" />
                          {study.location}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {study.industry}
                    </Badge>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Challenge</p>
                      <p className="text-sm text-slate-600">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Solution</p>
                      <p className="text-sm text-slate-600">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-xs font-semibold text-brand-purple uppercase tracking-wide mb-2">
                      Results
                    </p>
                    <ul className="space-y-1">
                      {study.results.map((result, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                          <Sparkles className="w-4 h-4 text-brand-green flex-shrink-0" />
                          <span className="font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div 
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-gradient-to-r from-brand-purple/10 via-brand-blue/10 to-brand-green/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Want results like these?
            </h3>
            <p className="text-slate-600 mb-6">
              Get your free Pakistan-wide audit and discover how we can grow your business.
            </p>
            <Button 
              size="lg" 
              className="btn-primary"
              onClick={() => scrollToSection("booking")}
            >
              Get Free Audit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
