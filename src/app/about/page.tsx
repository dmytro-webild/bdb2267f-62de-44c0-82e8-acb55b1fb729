"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Sparkles, Heart } from "lucide-react";

export default function AboutPage() {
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

      <div id="about-hero" data-section="about-hero" className="py-16 md:py-24">
        <TestimonialAboutCard
          tag="Our Story"
          tagIcon={Sparkles}
          title="A Legacy of Elegance and Authenticity"
          description="Established with a vision of redefining luxury fashion"
          subdescription="ZARBAFT ROYALE represents three generations of craftsmanship and passion for premium fashion"
          icon={Heart}
          imageSrc="http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=13"
          imageAlt="ZARBAFT ROYALE heritage"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="values" data-section="values" className="py-16 md:py-24">
        <FeatureCardTwentyFour
          title="Our Core Values"
          description="At ZARBAFT ROYALE, we are committed to excellence in every aspect of our business, from design to customer service."
          tag="What We Stand For"
          features={[
            {
              id: "1",
              title: "Ethical Sourcing",
              author: "Responsibility",
              description:
                "We partner with suppliers who share our commitment to ethical practices, ensuring every material is sourced responsibly and sustainably.",
              tags: ["Ethics", "Sustainability", "Transparency"],
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=14",
              imageAlt: "Ethical sourcing practices",
            },
            {
              id: "2",
              title: "Customer-Centric Innovation",
              author: "Excellence",
              description:
                "Our dedicated team continuously innovates to meet and exceed customer expectations, from AI-powered support to personalized styling services.",
              tags: ["Innovation", "Support", "Service"],
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-gorgeous-girl-lace-dress-bending-backward_7502-9033.jpg?_wi=4",
              imageAlt: "Customer service excellence",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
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