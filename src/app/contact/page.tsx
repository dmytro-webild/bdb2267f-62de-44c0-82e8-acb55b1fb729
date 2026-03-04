"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { MessageSquare, Phone } from "lucide-react";

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Shop", id: "/products" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="none"
      cardStyle="gradient-mesh"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="ZARBAFT ROYALE"
          navItems={navItems}
          button={{ text: "Shop Now", href: "/products" }}
        />
      </div>

      <div id="contact-form" data-section="contact-form" className="py-16 md:py-24">
        <ContactSplitForm
          title="Get in Touch with Our Team"
          description="Have questions about our collection, need sizing guidance, or want to discuss a special request? Our dedicated team is ready to assist you. Reach out through our contact form or connect via phone for immediate assistance."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Full Name" },
            { name: "email", type: "email", placeholder: "Your Email Address" },
            { name: "phone", type: "tel", placeholder: "Your Phone Number" },
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us how we can help you. Any questions about styling, sizing, or our products?",
            rows: 5,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=15"
          imageAlt="ZARBAFT ROYALE contact"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="contact-info" data-section="contact-info" className="py-16 md:py-24">
        <TestimonialAboutCard
          tag="Connect With Us"
          tagIcon={Phone}
          title="Multiple Ways to Reach Out"
          description="Customer Support Hours: Monday - Friday, 10am - 6pm"
          subdescription="Email: support@zarbaft-royale.com | Phone: +92-300-1234567"
          icon={MessageSquare}
          imageSrc="http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=16"
          imageAlt="Contact ZARBAFT ROYALE"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="ZARBAFT ROYALE"
          leftLink={{ text: "Privacy Policy", href: "/" }}
          rightLink={{ text: "Terms & Conditions", href: "/" }}
        />
      </div>
    </ThemeProvider>
  );
}