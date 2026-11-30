import React, { useEffect, useState } from "react";
import { ScrollTrigger } from "./animation/gsap";
import SmoothScroll from "./components/SmoothScroll";
import LeftRail from "./components/LeftRail";
import TopNav from "./components/TopNav";
import BookingModal from "./components/BookingModal";
import HeroSection from "./sections/HeroSection";
import RealLifeSection from "./sections/RealLifeSection";
import ConceptHorizontalSection from "./sections/ConceptHorizontalSection";
import SuitesExplorerSection from "./sections/SuitesExplorerSection";
import SpaceToBreatheDining from "./sections/SpaceToBreatheDining";
import ArchitectureMergeSection from "./sections/ArchitectureMergeSection";
import SeaViewsFinaleSection from "./sections/SeaViewsFinaleSection";

export default function App() {
  const [isDarkInk, setIsDarkInk] = useState(false);
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    title: "Select A Suite"
  });

  useEffect(() => {
    // Switch fixed LeftRail and TopNav between light ink (on dark scenes) and dark ink (on Sky #C6D8E4 & Ivory #F6F4EF scenes)
    const lightBgTrigger = ScrollTrigger.create({
      trigger: ".era-reallife-wipe",
      start: "top 30%",
      endTrigger: ".era-twilight-showcase",
      end: "top 35%",
      onEnter: () => setIsDarkInk(true),
      onLeave: () => setIsDarkInk(false),
      onEnterBack: () => setIsDarkInk(true),
      onLeaveBack: () => setIsDarkInk(false)
    });

    const ivoryDiningTrigger = ScrollTrigger.create({
      trigger: ".era-space-wipe",
      start: "top 30%",
      endTrigger: ".era-arch-stage",
      end: "top 10%",
      onEnter: () => setIsDarkInk(true),
      onLeave: () => setIsDarkInk(false),
      onEnterBack: () => setIsDarkInk(true),
      onLeaveBack: () => setIsDarkInk(false)
    });

    return () => {
      lightBgTrigger.kill();
      ivoryDiningTrigger.kill();
    };
  }, []);

  const openBooking = (title = "Select A Suite") => {
    setBookingModal({ isOpen: true, title });
  };

  const closeBooking = () => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <SmoothScroll>
      <LeftRail isDarkInk={isDarkInk} />
      <TopNav isDarkInk={isDarkInk} onOpenBooking={openBooking} />

      <main>
        <HeroSection />
        <RealLifeSection />
        <ConceptHorizontalSection />
        <SuitesExplorerSection onOpenBooking={openBooking} />
        <SpaceToBreatheDining onOpenBooking={openBooking} />
        <ArchitectureMergeSection onOpenBooking={openBooking} />
        <SeaViewsFinaleSection onOpenBooking={openBooking} />
      </main>

      <BookingModal
        isOpen={bookingModal.isOpen}
        title={bookingModal.title}
        onClose={closeBooking}
      />
    </SmoothScroll>
  );
}
