import { Link } from "@/i18n/routing";
import Image from "next/image";

import Hero from "@/components/home/Hero/Hero";
import HeaderBooking from "@/components/header/HeaderBooking/HeaderBooking";
import BestHotels from "@/components/home/BestHotels/BestHotels";
import BestChoices from "@/components/home/BestChoices/BestChoices";

export default function Home() {
  return (
    <main className="home-page">
      <Hero />
      <div className="booking-section">
        <HeaderBooking />
      </div>
      <BestHotels />
      <BestChoices />

      <Link
        href="https://wa.me/966501874525"
        target="_blank"
        className="whatsapp-floating-icon"
      >
        <Image
          src="/icons/floating-whatsapp.svg"
          alt="whatsapp"
          width="55"
          height="55"
        />
      </Link>
    </main>
  );
}
