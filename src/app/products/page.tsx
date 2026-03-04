"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { ShoppingBag } from "lucide-react";

export default function ShopPage() {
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

      <div id="hero-shop" data-section="hero-shop" className="w-full">
        <HeroBillboardCarousel
          title="Our Exclusive Collection"
          description="Explore our curated selection of premium luxury pieces, each designed to elevate your wardrobe with timeless elegance and exceptional craftsmanship."
          tag="Shop Collection"
          tagIcon={ShoppingBag}
          background={{ variant: "plain" }}
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=8",
              imageAlt: "Luxury collection item 1",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/thimble-silk-high-angle_23-2148897940.jpg?_wi=2",
              imageAlt: "Luxury collection item 2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/pretty-blonde-woman-with-wavy-hair-dressed-skirt-light-blouse-white-jacket-sits-chair_197531-33594.jpg?_wi=2",
              imageAlt: "Luxury collection item 3",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=9",
              imageAlt: "Luxury collection item 4",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/luxurious-dark-blue-silk-fabric-drapes-with-elegant-folds_84443-73639.jpg?_wi=2",
              imageAlt: "Luxury collection item 5",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=10",
              imageAlt: "Luxury collection item 6",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-gorgeous-girl-lace-dress-bending-backward_7502-9033.jpg?_wi=2",
              imageAlt: "Luxury collection item 7",
            },
          ]}
          buttons={[
            { text: "Browse Collection", href: "/products" },
            { text: "View Sale Items", href: "/products" },
          ]}
          tagAnimation="slide-up"
          buttonAnimation="slide-up"
        />
      </div>

      <div id="featured-products" data-section="featured-products" className="py-16 md:py-24">
        <FeatureCardTwentyFour
          title="Featured Products"
          description="Discover our most sought-after pieces, carefully selected for their exceptional quality and timeless appeal."
          tag="Best Sellers"
          features={[
            {
              id: "1",
              title: "Handwoven Silk Ensemble",
              author: "Premium Collection",
              description:
                "An exquisite handwoven silk ensemble featuring intricate patterns and luxurious draping. Perfect for special occasions and everyday elegance.",
              tags: ["Silk", "Handwoven", "Luxury"],
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=11",
              imageAlt: "Handwoven silk ensemble",
            },
            {
              id: "2",
              title: "Signature Cashmere Coat",
              author: "Winter Collection",
              description:
                "Crafted from pure cashmere sourced from the finest mills, this coat combines warmth with sophistication. A timeless investment piece.",
              tags: ["Cashmere", "Outerwear", "Investment"],
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-gorgeous-girl-lace-dress-bending-backward_7502-9033.jpg?_wi=3",
              imageAlt: "Signature cashmere coat",
            },
            {
              id: "3",
              title: "Heritage Embroidered Dress",
              author: "Special Edition",
              description:
                "This heritage embroidered dress showcases traditional craftsmanship combined with contemporary design. A statement piece for the discerning eye.",
              tags: ["Embroidered", "Heritage", "Unique"],
              imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-choosing-cloth-shop_1303-19847.jpg?_wi=12",
              imageAlt: "Heritage embroidered dress",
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