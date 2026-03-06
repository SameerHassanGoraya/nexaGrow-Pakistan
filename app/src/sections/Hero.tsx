import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  MapPin, 
  Award, 
  TrendingUp, 
  ArrowRight, 
  ChevronDown,
  MessageCircle
} from "lucide-react";
import { scrollToSection, openWhatsAppInquiry } from "@/lib/utils";
import companyData from "@/content/company.json";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleGetAudit = () => {
    scrollToSection("booking");
  };

  const handleViewPackages = () => {
    scrollToSection("pricing");
  };

  const handleWhatsAppClick = () => {
    openWhatsAppInquiry();
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-brand-purple/5"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-3xl" />
      </div>

      {/* Pakistan Map Outline (Decorative) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 hidden lg:block">
        <svg viewBox="0 0 200 200" className="w-[600px] h-[600px]">
          <path 
            d="M100 20 L120 40 L140 35 L160 50 L150 80 L170 100 L160 130 L140 150 L120 140 L100 160 L80 140 L60 150 L40 130 L50 100 L30 80 L40 50 L60 35 L80 40 Z" 
            fill="currentColor" 
            className="text-brand-purple"
          />
        </svg>
      </div>

      <div className="container-custom relative z-10 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div 
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {companyData.trustBadges.map((badge, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="bg-brand-purple/10 text-brand-purple border-brand-purple/20 px-3 py-1"
                >
                  <Award className="w-3 h-3 mr-1" />
                  {badge}
                </Badge>
              ))}
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
                Grow Your{" "}
                <span className="text-gradient">Pakistani Business</span>{" "}
                with AI-Powered Digital Marketing
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-xl leading-relaxed">
                We help restaurants, clinics, salons, boutiques & educators across Pakistan 
                get more customers using smart automation, AI content, and data-driven ads — 
                without hiring a full team.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="btn-primary gap-2 text-base"
                onClick={handleGetAudit}
              >
                <Sparkles className="w-5 h-5" />
                Get Free Growth Audit
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="btn-secondary gap-2 text-base"
                onClick={handleViewPackages}
              >
                View Packages
              </Button>
            </div>

            {/* Quick WhatsApp CTA */}
            <button 
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 text-brand-green hover:text-brand-green-dark transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Or chat on WhatsApp: {companyData.contact.phone}</span>
            </button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-brand-purple">50+</div>
                <div className="text-sm text-slate-600">Cities Served</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-brand-green">200+</div>
                <div className="text-sm text-slate-600">Businesses Grown</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl font-bold text-brand-blue">5x</div>
                <div className="text-sm text-slate-600">Average ROAS</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div 
            className={`hidden lg:block relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Main Visual Card */}
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-brand-purple" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Growth Dashboard</div>
                    <div className="text-sm text-slate-500">Real-time analytics</div>
                  </div>
                </div>

                {/* Mock Chart */}
                <div className="space-y-4">
                  <div className="flex items-end justify-between h-32 gap-2">
                    {[40, 65, 45, 80, 55, 90, 75, 100].map((height, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-brand-purple to-brand-purple-light rounded-t-lg transition-all duration-500"
                        style={{ 
                          height: `${height}%`,
                          animationDelay: `${i * 100}ms`
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-sm text-slate-500">Leads Generated</div>
                    <div className="text-2xl font-bold text-brand-green">+247%</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-sm text-slate-500">Ad Spend Saved</div>
                    <div className="text-2xl font-bold text-brand-blue">PKR 45K</div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-slate-100 animate-bounce">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="text-sm font-medium">Now Serving</div>
                </div>
                <div className="text-lg font-bold text-brand-purple mt-1">All Pakistan</div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium">AI-Powered</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">Smart automation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button 
            onClick={() => scrollToSection("service-areas")}
            className="text-slate-400 hover:text-brand-purple transition-colors"
          >
            <ChevronDown className="w-8 h-8" />
          </button>
        </div>
      </div>
    </section>
  );
}
