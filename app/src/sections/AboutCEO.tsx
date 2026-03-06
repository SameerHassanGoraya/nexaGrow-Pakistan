import { useEffect, useRef, useState } from "react";
import { 
  Instagram, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  GraduationCap,
  Sparkles,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import companyData from "@/content/company.json";

export default function AboutCEO() {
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

  const { founder, contact } = companyData;

  return (
    <section 
      id="about-ceo" 
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-slate-50 via-white to-brand-purple/5"
    >
      <div className="container-custom">
        <div 
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left - Photo & Quick Info */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <Avatar className="w-32 h-32 mb-6 border-4 border-brand-purple/20">
                  <AvatarFallback className="bg-gradient-to-br from-brand-purple to-brand-purple-dark text-white text-3xl font-bold">
                    SH
                  </AvatarFallback>
                </Avatar>

                {/* Name & Title */}
                <h3 className="text-2xl font-bold text-slate-900">{founder.name}</h3>
                <p className="text-brand-purple font-medium">{founder.title}</p>

                {/* Location */}
                <div className="flex items-center gap-1 text-slate-500 mt-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{founder.location}</span>
                </div>

                {/* Background */}
                <div className="flex items-center gap-2 mt-4 text-sm text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">
                  <GraduationCap className="w-4 h-4 text-brand-purple" />
                  <span>BS Software Engineering, UMT Lahore</span>
                </div>

                {/* Social Links */}
                <div className="flex gap-3 mt-6">
                  <a 
                    href={founder.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a 
                    href={founder.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href={founder.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href={`mailto:${contact.email}`}
                    className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-brand-purple text-white rounded-xl px-4 py-2 shadow-lg">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">AI & Cloud Expert</span>
              </div>
            </div>
          </div>

          {/* Right - Bio & Details */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-brand-purple/10 text-brand-purple border-brand-purple/20 mb-4">
                <Quote className="w-3 h-3 mr-1" />
                Meet the Founder
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Built by a Pakistani{" "}
                <span className="text-gradient">Tech Expert</span>
              </h2>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-600 leading-relaxed">
                {founder.bio}
              </p>
            </div>

            {/* Philosophy */}
            <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-3">My Philosophy</h4>
              <div className="flex flex-wrap gap-2">
                {founder.philosophy.split(", ").map((item, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="bg-brand-green/10 text-brand-green"
                  >
                    {item.trim()}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Callout */}
            <div className="bg-gradient-to-r from-brand-purple/10 to-brand-green/10 rounded-xl p-6 border border-brand-purple/20">
              <p className="text-slate-700 font-medium">
                &ldquo;Open to collaborations on AI, cloud, and startup projects across Pakistan — 
                let&apos;s connect!&rdquo;
              </p>
              <div className="flex gap-3 mt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(founder.social.linkedin, "_blank")}
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  Connect on LinkedIn
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(founder.social.github, "_blank")}
                >
                  <Github className="w-4 h-4 mr-2" />
                  View GitHub
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
