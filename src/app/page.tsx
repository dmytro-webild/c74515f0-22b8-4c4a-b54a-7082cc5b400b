"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Briefcase, Code, Eye, FileText, Layers, Monitor, MousePointer, Paintbrush, Palette, Smile, Sparkles, Star, Timer, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmall"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/apps-menu-front-side_187299-39180.jpg"
      logoAlt="Widget Builder App Logo"
      brandName="Widget Builder"
      bottomLeftText="Empowering Creativity"
      bottomRightText="support@widgetbuilder.app"
      button={{
        text: "Sign Up Free",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboard
      background={{
        variant: "animated-grid",
      }}
      title="Create Widgets No Code Required"
      description="Design interactive, embeddable widgets in minutes. Deploy instantly to any website without touching a line of code."
      buttons={[
        {
          text: "Start Building Free",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-computer-screen-software-developer-typing-programming-language-it-startup-agency-display-concept-system-engineer-writing-source-code-scrolling-text-database-functions-script_482257-33355.jpg?_wi=1"
      imageAlt="Dashboard showing widget builder interface"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-african-american-girl-sitting-cafe_1262-3083.jpg",
          alt: "Happy customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104578.jpg",
          alt: "Satisfied user",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-posing-with-cup-coffee_23-2149330971.jpg",
          alt: "Product advocate",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-person-working-call-center_23-2149288231.jpg",
          alt: "Creative builder",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-handsome-man-sitting-cafe-table_1262-975.jpg",
          alt: "Engaged community member",
        },
      ]}
      avatarText="Join 50k+ Happy Builders"
      marqueeItems={[
        {
          type: "text",
          text: "Easy Drag & Drop",
        },
        {
          type: "text",
          text: "100+ Templates",
        },
        {
          type: "text",
          text: "Instant Deployment",
        },
        {
          type: "text",
          text: "Fully Responsive",
        },
        {
          type: "text",
          text: "Seamless Integrations",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Your Vision, Our Platform"
      description="Empowering businesses and creators to build stunning, functional widgets effortlessly. We bridge the gap between idea and deployment, making advanced web features accessible to everyone."
      subdescription="Our no-code platform accelerates your digital presence, saving valuable time and resources without compromising on design or functionality. Launch beautiful, interactive widgets faster than ever before."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/man-works-with-sound-laptop-early-morning_169016-26471.jpg?_wi=1"
      imageAlt="Illustration of diverse team building widgets collaboratively"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Drag & Drop Interface",
          description: "Build visually with our intuitive drag-and-drop editor. No coding required, just pure creative freedom.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/index-finger-pressing-shiny-button_1232-200.jpg",
            imageAlt: "Hand dragging a widget element",
          },
          items: [
            {
              icon: MousePointer,
              text: "Easy Controls",
            },
            {
              icon: Layers,
              text: "Layer Management",
            },
            {
              icon: LayoutPanelLeft,
              text: "Flexible Layouts",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/apps-menu-front-side_187299-39180.jpg",
          imageAlt: "drag and drop UI builder",
        },
        {
          title: "Customizable Templates",
          description: "Start with professionally designed templates or build from scratch. Tailor every detail to match your brand.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345423.jpg",
            imageAlt: "Gallery of diverse widget templates",
          },
          items: [
            {
              icon: Paintbrush,
              text: "Brand Colors",
            },
            {
              icon: Palette,
              text: "Style Editor",
            },
            {
              icon: FileText,
              text: "Content Blocks",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-computer-screen-software-developer-typing-programming-language-it-startup-agency-display-concept-system-engineer-writing-source-code-scrolling-text-database-functions-script_482257-33355.jpg?_wi=2",
          imageAlt: "drag and drop UI builder",
        },
        {
          title: "Seamless Integration",
          description: "Deploy your widgets to any website with a simple copy-paste. Works with all major platforms and CMS.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/poster-solution_1160-138.jpg",
            imageAlt: "Widget seamlessly integrated into a website",
          },
          items: [
            {
              icon: Code,
              text: "Embed Code",
            },
            {
              icon: Monitor,
              text: "Responsive Design",
            },
            {
              icon: Zap,
              text: "Fast Loading",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/man-works-with-sound-laptop-early-morning_169016-26471.jpg?_wi=2",
          imageAlt: "drag and drop UI builder",
        },
      ]}
      title="Intuitive Design, Powerful Results"
      description="Discover how our drag-and-drop interface and rich feature set make widget creation a breeze for everyone, from beginners to seasoned professionals."
      tag="Features"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          name: "Chat Support Widget",
          price: "Free / Premium",
          variant: "Live Assistance",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-friends-holding-smartphones_23-2150233623.jpg",
          imageAlt: "Modern chat support widget",
        },
        {
          id: "p2",
          name: "Custom Form Builder",
          price: "Free / Premium",
          variant: "Lead Generation",
          imageSrc: "http://img.b2bpic.net/free-photo/software-developers-data-center-workspace-use-laptop-calibrate-energy-usage_482257-117870.jpg",
          imageAlt: "Customizable contact form widget",
        },
        {
          id: "p3",
          name: "Dynamic CTA Buttons",
          price: "Free / Premium",
          variant: "Conversion Booster",
          imageSrc: "http://img.b2bpic.net/free-photo/date-night-ideas-valantine-romance-heart-love-passion-concept_53876-133732.jpg",
          imageAlt: "Animated call-to-action button widget",
        },
        {
          id: "p4",
          name: "Social Media Feed",
          price: "Premium",
          variant: "Engagement",
          imageSrc: "http://img.b2bpic.net/free-photo/use-variety-artistic-communicative-media_53876-21320.jpg",
          imageAlt: "Social media feed widget displaying posts",
        },
        {
          id: "p5",
          name: "Testimonial Slider",
          price: "Premium",
          variant: "Social Proof",
          imageSrc: "http://img.b2bpic.net/free-photo/enjoyment-activities-festivities-movies-pastime_53876-21360.jpg",
          imageAlt: "Customer review slider widget",
        },
        {
          id: "p6",
          name: "Countdown Timer",
          price: "Premium",
          variant: "Urgency Marketing",
          imageSrc: "http://img.b2bpic.net/free-photo/alarm-clock-shopping-cart-surrounded-by-tags_23-2148285072.jpg",
          imageAlt: "Countdown timer widget for events",
        },
      ]}
      title="Widgets for Every Need"
      description="Explore our diverse range of interactive widgets, tailored for engagement, conversion, and dynamic content delivery across various industries."
      tag="Solutions"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "50k+",
          title: "Widgets Built",
          description: "Thousands of interactive widgets created by users globally.",
          icon: Code,
        },
        {
          id: "m2",
          value: "10M+",
          title: "Monthly Impressions",
          description: "Widgets generating millions of views across various websites.",
          icon: Eye,
        },
        {
          id: "m3",
          value: "98%",
          title: "Customer Satisfaction",
          description: "Our users love the ease of use and powerful capabilities.",
          icon: Smile,
        },
        {
          id: "m4",
          value: "70%",
          title: "Time Saved",
          description: "Significantly reducing development time for web integrations.",
          icon: Timer,
        },
      ]}
      title="Driving Success with Numbers"
      description="See how our platform is making a tangible difference for businesses worldwide, streamlining workflows and boosting digital engagement."
      tag="Impact"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Free",
          badgeIcon: Sparkles,
          price: "$0",
          subtitle: "Perfect for hobbyists and individual projects",
          features: [
            "Basic widget builder",
            "Limited templates",
            "Community support",
            "1,000 monthly views",
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          badgeIcon: Star,
          price: "$29/month",
          subtitle: "Ideal for small businesses and growing teams",
          features: [
            "Advanced widget builder",
            "Access to all templates",
            "Email support",
            "Unlimited monthly views",
            "Custom branding",
          ],
        },
        {
          id: "business",
          badge: "Business",
          badgeIcon: Briefcase,
          price: "$79/month",
          subtitle: "For agencies and enterprises needing full power",
          features: [
            "Everything in Pro",
            "Team collaboration features",
            "Priority support",
            "Dedicated account manager",
            "API access",
          ],
        },
      ]}
      title="Flexible Plans for Every Creator"
      description="Start free and scale as you grow. Unlock advanced features, premium templates, and dedicated support with our paid plans designed for individuals and teams."
      tag="Pricing"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="This platform transformed how we deploy interactive content on our website. It's incredibly intuitive, and the widgets look fantastic, driving much higher engagement than before!"
      rating={5}
      author="Sarah J., Marketing Director at InnovateCo"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/business-people-working-together_23-2148826976.jpg",
          alt: "Sarah J. Avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-worker-desk_1170-83.jpg",
          alt: "Michael C. Avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-labor-union-member_23-2150969909.jpg",
          alt: "Emily R. Avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-headset-having-video-call-laptop_23-2148860594.jpg",
          alt: "David K. Avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
          alt: "Jessica L. Avatar",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get Started"
      title="Ready to Build Your Perfect Widget?"
      description="Join thousands of businesses and creators enhancing their websites with our powerful no-code widget builder. It's fast, easy, and free to start building today!"
      buttons={[
        {
          text: "Start Building Free",
          href: "mailto:support@widgetbuilder.app",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Widget Builder"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Templates",
              href: "#products",
            },
            {
              label: "Integrations",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Widget Builder. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
