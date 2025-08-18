"use client";

import { useContext } from "react";
import classes from "./BestChoices.module.css";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/routing";


import Title from "../general/SecTitle";
import Desc from "../general/SecDesc";
import HotelCard from "./HotelCard";

import GeneralContext from "@/store/general-ctx";

function BestChoices() {
  const { storeStayDetails, stayDetails } = useContext(GeneralContext);
  const t = useTranslations("HomePage.BestChoices");
  const locale = useLocale();
  const router = useRouter();

  const hotels = [
    {
      id: "voco-hotel",
      name_ar: "فندق فوكو",
      name_en: "Voco Hotel",
      location_ar: "شارع إبراهيم الخليل، المسفلة، مكة المكرمة",
      location_en: "Ibrahim Al Khalil Street, Al Masfala, Makkah",
      rating: 4.8,
      image: "/images/voco.webp",
      price: 175,
      originalPrice: 185
    },
    {
      id: "address-hotel",
      name_ar: "فندق العنوان جبل عمر",
      name_en: "Address Jabal Omar Hotel",
      location_ar: "جبل عمر",
      location_en: "Jabal Omar",
      rating: 4.9,
      image: "/images/address.jpg",
      price: 700,
      originalPrice: 850
    },
    {
      id: "holiday-hotel",
      name_ar: "فندق هوليداي إن",
      name_en: "Holiday Inn Hotel",
      location_ar: "العزيزية - مكة المكرمة",
      location_en: "Al Aziziyah - Makkah",
      rating: 4.7,
      image: "/images/holiday.jpg",
      price: 155,
      originalPrice: 165
    }
  ];

  const handleHotelClick = (hotel) => {
    // Store hotel data and navigate to hotel details or booking
    const hotelData = {
      id: hotel.id,
      name: hotel[`name_${locale}`],
      location: hotel[`location_${locale}`],
      rating: hotel.rating,
      image: hotel.image,
      price: hotel.price,
      originalPrice: hotel.originalPrice
    };

    // Navigate to hotel details or booking page
    router.push(`/hotel-details?hotel=${hotel.id}`);
  };

  return (
    <section className={classes.main} id="home-page-best-choices">
      <div className={classes.grid}>
        <div className={classes.header}>
          <Title>{t("title")}</Title>
          <Desc>{t("desc")}</Desc>
        </div>

        <div className={classes.hotelsContainer}>
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onClick={() => handleHotelClick(hotel)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestChoices;