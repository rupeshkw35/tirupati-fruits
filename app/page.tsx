import contentData from "@/content.json";
import type { SiteContent } from "@/types/content";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CatalogToInquiryFlow } from "@/components/CatalogAndInquiry";
import { GallerySection } from "@/components/GallerySection";
import { FaqSection } from "@/components/FaqAccordion";
import { FloatingVideoAd } from "@/components/FloatingVideoAd";
import { PopupBanner } from "@/components/PopupBanner";
import {
  AboutSection,
  CitiesSection,
  ContactSection,
  FloatingBottomBar,
  FooterSection,
  NetworkSection,
  PartnersSection,
  ServicesSection,
  WhyChooseSection,
} from "@/components/LandingSections";

const content = contentData as SiteContent;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f9fbf9] text-slate-900">
      <Navbar header={content.header} />
      <main className="flex-1">
        <HeroCarousel hero={content.hero} />
        <AboutSection about={content.about} />
        <NetworkSection network={content.network} />
        <PartnersSection partners={content.partners} />

        <CatalogToInquiryFlow
          catalog={content.catalog}
          inquiry={content.inquiry}
          middleSections={
            <>
              <GallerySection gallery={content.gallery} />
              <WhyChooseSection whyChoose={content.whyChoose} />
              <ServicesSection services={content.services} />
              <CitiesSection cities={content.cities} />
            </>
          }
        />

        <ContactSection contact={content.contact} />
        <FaqSection faq={content.faq} />
      </main>
      <FooterSection footer={content.footer} />
      <FloatingBottomBar actions={content.floatingActions} />
      <FloatingVideoAd ad={content.floatingVideoAd} />
      <PopupBanner banner={content.popupBanner} />
    </div>
  );
}
