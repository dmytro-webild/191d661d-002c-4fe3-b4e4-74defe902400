"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { TrendingUp, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Coveted Chatting"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Chat Smarter, Scale Faster."
      description="Coveted Chatting is the AI-powered replacement for human VAs. Train your model's unique personality, automate client conversations, and optimize your PPV sales with randomized, human-like response times."
      buttons={[
        {
          text: "Start Automating",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "h1",
          imageSrc: "http://img.b2bpic.net/free-photo/phone-with-ai-chat_1268-21801.jpg",
          imageAlt: "AI Bot Dashboard",
        },
        {
          id: "h2",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-broker-analyzing-stock-trade-market-computer-using-exchange-hedge-fund-statistics-create-investment-profit-entrepreneur-working-with-forex-real-time-sales-trend-handheld-shot_482257-40951.jpg",
          imageAlt: "Metrics Panel",
        },
        {
          id: "h3",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-network-interconnected-nodes-lines-black-background_23-2151977502.jpg",
          imageAlt: "Neural Network Background",
        },
        {
          id: "h4",
          imageSrc: "http://img.b2bpic.net/free-photo/speech-bubble-conversation-talk-message-graphic_53876-127864.jpg",
          imageAlt: "Chat UI",
        },
        {
          id: "h5",
          imageSrc: "http://img.b2bpic.net/free-vector/futuristic-infographics-template-theme_23-2148447379.jpg",
          imageAlt: "Code Stream",
        },
        {
          id: "h6",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-military-operation-headquarters-follow-threats-radar-surveillance_482257-91207.jpg",
          imageAlt: "Security Dashboard",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Your AI Twin, Always Online."
      description={[
        "Forget managing difficult VAs. Coveted Chatting learns your model's exact brand voice and personality to handle every DM and subscriber interaction automatically.",
        "Built to replicate the nuance of human chat, our AI understands context, remembers long-term client history, and executes perfectly-timed PPV offers that convert consistently.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          label: "Personality",
          title: "Model-Specific Training",
          items: [
            "Deep knowledge base training",
            "Custom brand tone replication",
            "Consistent personality retention",
          ],
        },
        {
          id: "f2",
          label: "Revenue",
          title: "Smart PPV Automation",
          items: [
            "Intelligent conversion triggers",
            "Adaptive pushiness settings",
            "Behavior-based content offers",
          ],
        },
        {
          id: "f3",
          label: "Retention",
          title: "Infinite Context Memory",
          items: [
            "Individualized conversation history",
            "Deep client relationship building",
            "Automated re-engagement logic",
          ],
        },
      ]}
      title="Everything You Need to Scale"
      description="Precision tools designed for high-performing models who need more time and better revenue."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "starter",
          badge: "Essential",
          price: "$199/mo",
          subtitle: "Perfect for testing automation",
          features: [
            "1 AI Model Personality",
            "Standard response speed",
            "Email support",
          ],
        },
        {
          id: "pro",
          badge: "High Volume",
          price: "$499/mo",
          subtitle: "Designed for top 1% models",
          features: [
            "Unlimited Model Personalities",
            "Adaptive PPV triggers",
            "Priority 24/7 support",
          ],
        },
      ]}
      title="Flexible Scaling Tiers"
      description="Choose the level of automation that matches your traffic volume."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          title: "Revenue Increase",
          value: "42%",
          icon: TrendingUp,
        },
        {
          id: "m2",
          title: "Response Speed",
          value: "2s",
          icon: Zap,
        },
        {
          id: "m3",
          title: "Subscriber Retention",
          value: "3x",
          icon: Users,
        },
      ]}
      title="Proven Performance Results"
      description="We don't just chat, we drive measurable revenue growth for your business."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Chloe V.",
          role: "Top 0.1% Model",
          testimonial: "My PPV sales have doubled and I no longer deal with VA drama. The AI's ability to remember client pet peeves is insane.",
          imageSrc: "asset://test-1",
        },
        {
          id: "t2",
          name: "Bella Star",
          role: "Content Creator",
          testimonial: "Coveted Chatting feels 100% human. It's the only AI tool that actually gets my brand voice right.",
          imageSrc: "asset://test-2",
        },
        {
          id: "t3",
          name: "Luna Love",
          role: "Model/Owner",
          testimonial: "I can sleep soundly knowing my subs are getting the VIP treatment 24/7. Highly recommended.",
          imageSrc: "asset://test-3",
        },
        {
          id: "t4",
          name: "Jaxxy X",
          role: "Top 1% Model",
          testimonial: "The automated re-engagement is literally printing money for my account while I film content.",
          imageSrc: "asset://test-4",
        },
        {
          id: "t5",
          name: "Maya Rae",
          role: "Independent Model",
          testimonial: "Finally, an AI that handles the small talk so I can focus on the big wins. My subscribers love it.",
          imageSrc: "asset://test-5",
        },
      ]}
      title="Top Models Trust Coveted"
      description="See why industry leaders have swapped their chat teams for our AI."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is the AI safe?",
          content: "Absolutely. Our security protocols ensure your data and your model's personality remain strictly private.",
        },
        {
          id: "q2",
          title: "How does it handle PPV?",
          content: "You can customize the 'pushiness' and triggers in the dashboard, ensuring every offer is timed for maximum conversion.",
        },
        {
          id: "q3",
          title: "Can it learn my specific voice?",
          content: "Yes, our training process allows you to upload existing chat logs so the AI perfectly mimics your personality.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/it-engineer-drinking-coffee-using-computer-home-ai-computing_482257-125519.jpg"
      mediaAnimation="blur-reveal"
      title="Frequently Asked Questions"
      description="Get clear answers on how our AI automation scales your business safely."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Waitlist Open"
      title="Ready to Automate?"
      description="Join the next generation of model chat automation. Apply for a demo today."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Coveted Chatting"
      copyrightText="© 2025 Coveted Chatting AI. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
