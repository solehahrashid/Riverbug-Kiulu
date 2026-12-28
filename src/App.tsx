import { useCallback, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CampingAndGroupsSection } from './components/CampingAndGroupsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationsAndFaqsSection } from './components/LocationsAndFaqsSection';
import { SafetyAndGallerySection } from './components/SafetyAndGallerySection';

export default function App() {
  const [selectedPackageValue, setSelectedPackageValue] = useState('rafting-no-transfer');

  const scrollToBooking = useCallback(() => {
    const target = document.getElementById('book-now');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectPackage = useCallback(
    (bookingValue: string) => {
      setSelectedPackageValue(bookingValue);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen bg-[#F7F3E9] text-[#222A27]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1F4D36] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F3E9]"
      >
        Skip to main content
      </a>

      <Header onBookNow={scrollToBooking} />

      <main id="main-content">
        <Hero />
        <ExperiencesSection onSelectPackage={handleSelectPackage} />
        <CampingAndGroupsSection onSelectPackage={handleSelectPackage} />
        <FacilitiesSection />
        <SafetyAndGallerySection />
        <LocationsAndFaqsSection />
        <BookingSection
          selectedPackageValue={selectedPackageValue}
          onPackageChange={setSelectedPackageValue}
        />
      </main>

      <Footer />
    </div>
  );
}
