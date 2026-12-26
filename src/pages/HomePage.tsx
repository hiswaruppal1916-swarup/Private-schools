import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { AcademicsSection } from '../components/sections/AcademicsSection';
import { ResidentialSection } from '../components/sections/ResidentialSection';
import { DiningSection } from '../components/sections/DiningSection';
import { FacilitiesSection } from '../components/sections/FacilitiesSection';
import { StudentLifeSection } from '../components/sections/StudentLifeSection';
import { GallerySection } from '../components/sections/GallerySection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { AdmissionSection } from '../components/sections/AdmissionSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => (
  <main>
    <HeroSection />
    <AboutSection />
    <AcademicsSection />
    <ResidentialSection />
    <DiningSection />
    <FacilitiesSection />
    <StudentLifeSection />
    <GallerySection />
    <ReviewsSection />
    <AdmissionSection />
    <ContactSection />
  </main>
);
