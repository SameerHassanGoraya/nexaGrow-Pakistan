import { useEffect, useRef, useState } from "react";
import { 
  Send, 
  MessageCircle, 
  Mail, 
  Clock, 
  Sparkles,
  Check,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import citiesData from "@/content/cities.json";
import companyData from "@/content/company.json";
import { openWhatsAppAudit, validatePakistanNumber } from "@/lib/whatsapp";
import type { AuditRequestData } from "@/lib/whatsapp";

const industries = [
  "Restaurant",
  "Clinic",
  "Salon",
  "Boutique",
  "Tuition Center",
  "E-commerce",
  "Manufacturing",
  "Other"
];

const budgets = [
  "PKR 0 - 10,000",
  "PKR 10,000 - 25,000",
  "PKR 25,000 - 50,000",
  "PKR 50,000 - 100,000",
  "PKR 100,000+"
];

const challenges = [
  { id: "visibility", label: "Low Visibility" },
  { id: "leads", label: "No Leads" },
  { id: "content", label: "Poor Content" },
  { id: "ads", label: "Ad Waste" },
  { id: "time", label: "No Time" },
  { id: "payment", label: "Payment Integration" }
];

const languages = ["English", "Urdu", "Both"];
const contactTimes = ["Morning (9AM-12PM)", "Afternoon (12PM-5PM)", "Evening (5PM-10PM)"];

export default function BookingForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState<AuditRequestData>({
    businessName: "",
    ownerName: "",
    phone: "",
    city: "",
    industry: "",
    budget: "",
    challenges: [],
    language: "",
    preferredTime: ""
  });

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

  const handleChallengeToggle = (challengeId: string) => {
    setFormData(prev => ({
      ...prev,
      challenges: prev.challenges.includes(challengeId)
        ? prev.challenges.filter(c => c !== challengeId)
        : [...prev.challenges, challengeId]
    }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phone = e.target.value;
    setFormData(prev => ({ ...prev, phone }));
    
    if (phone && !validatePakistanNumber(phone)) {
      setPhoneError("Please enter a valid Pakistan phone number");
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePakistanNumber(formData.phone)) {
      setPhoneError("Please enter a valid Pakistan phone number");
      return;
    }

    if (formData.challenges.length === 0) {
      alert("Please select at least one challenge");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate brief delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Open WhatsApp with pre-filled message
    openWhatsAppAudit(formData);
    
    setIsSubmitting(false);
  };

  const isFormValid = 
    formData.businessName && 
    formData.ownerName && 
    formData.phone && 
    formData.city && 
    formData.industry && 
    formData.budget && 
    formData.language && 
    formData.preferredTime &&
    formData.challenges.length > 0 &&
    !phoneError;

  return (
    <section 
      id="booking" 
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
          <Badge className="bg-brand-green/10 text-brand-green border-brand-green/20 mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Free Audit
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Get Your Free{" "}
            <span className="text-gradient">Growth Audit</span>
          </h2>
          <p className="text-lg text-slate-600">
            Tell us about your business and we&apos;ll send you a customized growth strategy 
            within 24 hours — completely free, no obligations.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card 
              className={`transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Business & Owner Name */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name *</Label>
                      <Input
                        id="businessName"
                        placeholder="Your business name"
                        value={formData.businessName}
                        onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ownerName">Owner Name *</Label>
                      <Input
                        id="ownerName"
                        placeholder="Your name"
                        value={formData.ownerName}
                        onChange={(e) => setFormData(prev => ({ ...prev, ownerName: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  {/* Phone & City */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">WhatsApp Number *</Label>
                      <Input
                        id="phone"
                        placeholder="+92 3XX XXXXXXX"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        required
                      />
                      {phoneError && (
                        <p className="text-sm text-red-500">{phoneError}</p>
                      )}
                      <p className="text-xs text-slate-500">We&apos;ll send your audit here</p>
                    </div>
                    <div className="space-y-2">
                      <Label>City *</Label>
                      <Select 
                        value={formData.city} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, city: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your city" />
                        </SelectTrigger>
                        <SelectContent>
                          {citiesData.allCities.map((city) => (
                            <SelectItem key={city} value={city}>{city}</SelectItem>
                          ))}
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Industry & Budget */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Industry *</Label>
                      <Select 
                        value={formData.industry} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {industries.map((industry) => (
                            <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Monthly Marketing Budget *</Label>
                      <Select 
                        value={formData.budget} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgets.map((budget) => (
                            <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Challenges */}
                  <div className="space-y-3">
                    <Label>Biggest Challenges * (Select all that apply)</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {challenges.map((challenge) => (
                        <div key={challenge.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={challenge.id}
                            checked={formData.challenges.includes(challenge.id)}
                            onCheckedChange={() => handleChallengeToggle(challenge.id)}
                          />
                          <Label 
                            htmlFor={challenge.id}
                            className="text-sm font-normal cursor-pointer"
                          >
                            {challenge.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Language & Contact Time */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Preferred Language *</Label>
                      <Select 
                        value={formData.language} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, language: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map((lang) => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Best Time to Contact *</Label>
                      <Select 
                        value={formData.preferredTime} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, preferredTime: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {contactTimes.map((time) => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full btn-primary"
                    disabled={!isFormValid || isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Opening WhatsApp...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Request Free Audit via WhatsApp
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <Card 
              className={`transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">What You&apos;ll Get</h3>
                <ul className="space-y-3">
                  {[
                    "Complete business analysis",
                    "Competitor research",
                    "Custom growth strategy",
                    "Recommended action plan",
                    "Package suggestions"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-brand-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card 
              className={`bg-brand-purple text-white transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6" />
                  <h3 className="font-semibold">Response Time</h3>
                </div>
                <p className="text-white/90 text-sm">
                  We&apos;ll send your custom audit within <strong>24 hours</strong> — 
                  anywhere in Pakistan.
                </p>
              </CardContent>
            </Card>

            <Card 
              className={`transition-all duration-700 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Alternative Contact</h3>
                <div className="space-y-3">
                  <a 
                    href={companyData.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-600 hover:text-brand-green transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm">{companyData.contact.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${companyData.contact.email}`}
                    className="flex items-center gap-3 text-slate-600 hover:text-brand-purple transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span className="text-sm">{companyData.contact.email}</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
