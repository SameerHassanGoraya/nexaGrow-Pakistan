import { useEffect, useRef, useState } from "react";
import { Star, Quote, MapPin, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import testimonialsData from "@/content/testimonials.json";

export default function Testimonials() {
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

  const getInitials = (name: string): string => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <section 
      id="testimonials" 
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
            <Star className="w-3 h-3 mr-1" />
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            What Our Clients{" "}
            <span className="text-gradient">Say About Us</span>
          </h2>
          <p className="text-lg text-slate-600">
            Don&apos;t just take our word for it. Here&apos;s what business owners across Pakistan 
            have to say about working with NexaGrow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className={`group card-hover border-slate-200 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-brand-purple/30" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-700 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Result Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-medium">
                    <TrendingUp className="w-3 h-3" />
                    {testimonial.result}
                  </div>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-to-br from-brand-purple to-brand-purple-dark text-white font-semibold">
                      {getInitials(testimonial.owner)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.owner}</div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span>{testimonial.business}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div 
          className={`mt-16 transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-gradient-to-r from-brand-purple to-brand-purple-dark rounded-2xl p-8 text-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-1">200+</div>
                <div className="text-white/80">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">50+</div>
                <div className="text-white/80">Cities Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">4.9/5</div>
                <div className="text-white/80">Average Rating</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1">95%</div>
                <div className="text-white/80">Client Retention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
