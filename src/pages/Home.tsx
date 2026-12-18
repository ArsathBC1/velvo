import Seo from '@/components/ui/Seo';
import Hero from '@/components/home/Hero';
import BrandIntro from '@/components/home/BrandIntro';
import Showroom3D from '@/components/home/Showroom3D';
import FeaturedCollections from '@/components/home/FeaturedCollections';
import Categories from '@/components/home/Categories';
import HowItWorks from '@/components/home/HowItWorks';
import Craftsmanship from '@/components/home/Craftsmanship';
import PortfolioHighlights from '@/components/home/PortfolioHighlights';
import FabricLibrary from '@/components/home/FabricLibrary';
import Testimonials from '@/components/home/Testimonials';
import InstagramStrip from '@/components/home/InstagramStrip';
import EnquiryCTA from '@/components/home/EnquiryCTA';

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <BrandIntro />
      <Showroom3D />
      <FeaturedCollections />
      <Categories />
      <HowItWorks />
      <Craftsmanship />
      <PortfolioHighlights />
      <FabricLibrary />
      <Testimonials />
      <InstagramStrip />
      <EnquiryCTA />
    </>
  );
}
