"use client";

import { useContext } from "react";
import classes from "./BestHotels.module.css";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "@/i18n/routing";


import Title from "../general/SecTitle";
import Desc from "../general/SecDesc";
import CityCard from "./CityCard";

import GeneralContext from "@/store/general-ctx";
import HotelsContext from "@/store/hotels-ctx";

function BestHotels() {
  const { storeStayDetails, stayDetails } = useContext(GeneralContext);
  const { addSearchFilter: handleAddSearchFilter } = useContext(HotelsContext);
  const t = useTranslations("HomePage.BestHotels");
  const locale = useLocale();
  const router = useRouter();

  const cities = [
    {
      id: "makkah",
      title_ar: "فنادق مكة المكرمة",
      title_en: "Makkah Hotels",
      description_ar: "أقرب الفنادق للحرم المكي الشريف",
      description_en: "Closest hotels to the Holy Mosque",
      image: "/images/makka.JPG",
      destination: "Makkah",
      hotelsCount: 6,
      featuredHotels: [
        "فندق فوكو",
        "فندق ميدان", 
        "فندق النزهة بلس",
        "فندق إيلاف أجياد",
        "فندق أبراج البيت",
        "فندق الحرمين"
      ]
    },
    {
      id: "madinah", 
      title_ar: "فنادق المدينة المنورة",
      title_en: "Madinah Hotels",
      description_ar: "أفضل الفنادق قريباً من المسجد النبوي",
      description_en: "Best hotels near the Prophet's Mosque",
      image: "/images/maddinha.webp",
      destination: "Madinah",
      hotelsCount: 6,
      featuredHotels: [
        "فندق أنوار المدينة",
        "فندق دار التقوى",
        "فندق المدينة بلازا", 
        "فندق النور المدني",
        "فندق الطيبة",
        "فندق المدينة الذهبية"
      ]
    }
  ];

  const handleCityClick = (city) => {
    // Set destination in stay details
    storeStayDetails({
      ...stayDetails,
      destination: city.destination,
    });

    // Add search filter
    handleAddSearchFilter("destination", city.destination);

    // Navigate to appropriate hotels page
    if (city.destination === "Makkah") {
      router.push("/hotels");
    } else if (city.destination === "Madinah") {
      router.push("/madinah-hotels");
    }
  };

  return (
    <section className={classes.main} id="home-page-best-hotels">
      <div className={classes.grid}>
        <div className={classes.header}>
          <Title>{t("title")}</Title>
          <Desc>{t("desc")}</Desc>
        </div>

        <div className={classes.citiesContainer}>
          {cities.map((city) => (
            <CityCard
              key={city.id}
              city={city}
              onClick={() => handleCityClick(city)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestHotels;