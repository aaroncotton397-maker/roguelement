import React from 'react';
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import UpcomingOps from "@/components/home/UpcomingOps";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  const { data: operations = [] } = useQuery({
    queryKey: ['upcoming-operations'],
    queryFn: () => base44.entities.Operation.filter({ status: 'upcoming' }, 'date', 3),
  });

  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <UpcomingOps operations={operations} />
      <CTASection />
    </div>
  );
}