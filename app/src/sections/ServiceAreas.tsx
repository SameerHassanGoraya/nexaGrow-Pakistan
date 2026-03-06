import { useEffect, useRef, useState } from "react";
import { MapPin, Globe, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import citiesData from "@/content/cities.json";

export default function ServiceAreas() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getCityTier = (city: string): string => {
    if (citiesData.tier1.includes(city)) return "Tier-1";
    if (citiesData.tier2.includes(city)) return "Tier-2";
    return "Tier-3";
  };

  return (
    <section 
      id="service-areas" 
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
            <Globe className="w-3 h-3 mr-1" />
            Nationwide Coverage
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Proudly Serving Businesses{" "}
            <span className="text-gradient">Across Pakistan</span>
          </h2>
          <p className="text-lg text-slate-600">
            From Karachi to Peshawar, Lahore to Quetta — we deliver expert digital marketing 
            services remotely to businesses in every corner of Pakistan.
          </p>
        </div>

        {/* Pakistan Map Visualization */}
        <div 
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left - Province Cards */}
          <div className="space-y-6">
            {citiesData.provinces.map((province, index) => (
              <div 
                key={province.name}
                className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-purple/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-brand-purple" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{province.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {province.cities.map((city) => (
                    <Badge 
                      key={city} 
                      variant="secondary"
                      className={`${
                        getCityTier(city) === "Tier-1" 
                          ? "bg-brand-purple/10 text-brand-purple" 
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right - Info Card */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Wifi className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Remote-First Service</h3>
                  <p className="text-white/80">Expert Support Anywhere in Pakistan</p>
                </div>
              </div>
              
              <p className="text-white/90 mb-6 leading-relaxed">
                All our services are delivered remotely via WhatsApp, Zoom, and cloud tools. 
                No travel fees, no delays — just professional digital marketing support 
                wherever you are in Pakistan.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-3xl font-bold">14+</div>
                  <div className="text-sm text-white/80">Major Cities</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-sm text-white/80">Total Locations</div>
                </div>
              </div>
            </div>

            {/* Tier Info */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
              <h4 className="font-semibold text-slate-900 mb-4">City Tiers We Serve</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Badge className="bg-brand-purple text-white">Tier-1</Badge>
                  <span className="text-slate-600">Metro cities with premium services</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-brand-green text-white">Tier-2</Badge>
                  <span className="text-slate-600">Growth cities with special rates</span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-slate-500 text-white">Tier-3</Badge>
                  <span className="text-slate-600">All other cities — we cover them too!</span>
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="flex items-start gap-3 text-sm text-slate-600 bg-yellow-50 p-4 rounded-lg border border-yellow-100">
              <MapPin className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p>
                <strong>Don&apos;t see your city?</strong> We serve all of Pakistan! 
                Contact us for a custom quote tailored to your location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
