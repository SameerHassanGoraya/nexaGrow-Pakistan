import { useEffect } from "react";
import Navigation from "@/sections/Navigation";
import Hero from "@/sections/Hero";
import ServiceAreas from "@/sections/ServiceAreas";
import Services from "@/sections/Services";
import Pricing from "@/sections/Pricing";
import CaseStudies from "@/sections/CaseStudies";
import WhyChooseUs from "@/sections/WhyChooseUs";
import AboutCEO from "@/sections/AboutCEO";
import BookingForm from "@/sections/BookingForm";
import PaymentOptions from "@/sections/PaymentOptions";
import FAQ from "@/sections/FAQ";
import Testimonials from "@/sections/Testimonials";
import Footer from "@/sections/Footer";
import companyData from "@/content/company.json";
import "./App.css";

/**
 * NexaGrow Pakistan - Enterprise Web Application
 * AI-Powered Digital Marketing Agency for Pakistani SMEs
 * 
 * Built with: React + TypeScript + Vite + Tailwind CSS + shadcn/ui
 * Author: Sameer Hassan (Founder & CEO)
 * Contact: sameerhassangoraya@gmail.com | +92 343 1293252
 */

function App() {
  // Set page metadata on mount
  useEffect(() => {
    // Update document title
    document.title = `${companyData.name} | AI-Powered Marketing for Pakistani SMEs`;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", 
        "Grow your business anywhere in Pakistan with AI content, WhatsApp automation & data-driven ads. " +
        "Free audit. Founded by UMT AI expert Sameer Hassan."
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Service Areas - Nationwide Coverage */}
        <ServiceAreas />
        
        {/* Services Grid */}
        <Services />
        
        {/* Pricing Packages */}
        <Pricing />
        
        {/* Case Studies / Results */}
        <CaseStudies />
        
        {/* Why Choose Us */}
        <WhyChooseUs />
        
        {/* About the CEO */}
        <AboutCEO />
        
        {/* Free Audit Booking Form */}
        <BookingForm />
        
        {/* Payment Options */}
        <PaymentOptions />
        
        {/* FAQ Section */}
        <FAQ />
        
        {/* Testimonials */}
        <Testimonials />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
