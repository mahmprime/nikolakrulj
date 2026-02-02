import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import FilmsSection from '@/components/FilmsSection';
import AwardsSection from '@/components/AwardsSection';
import AboutSection from '@/components/AboutSection';
import ShowreelSection from '@/components/ShowreelSection';
import DesignSection from '@/components/DesignSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <FilmsSection />
        <AwardsSection />
        <ShowreelSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
