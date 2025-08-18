"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { hotelsData } from "@/data/hotels";

const HomeContext = React.createContext({
  stayDetails: null,
  ramadanOffers: new Array(),
  adHotels: new Array(),
  adTitle: "",
  adDescription: "",
  madinaSectionHotels: new Array(),
  madinaSectionTitle: "",
  madinaSectionDescription: "",
  reviews: new Array(),
  // * METHODS:
  storeStayDetails: () => {},
});

export function HomeContextProvider({ children }) {
  const locale = useLocale();
  const pathName = usePathname();

  const [stayDetails, setStayDetails] = useState(null);
  const [ramadanOffers, setRamadanOffers] = useState(new Array());
  const [adHotels, setAdHotels] = useState(new Array());
  const [adTitle, setAdTitle] = useState("");
  const [adDescription, setAdDescription] = useState("");
  const [madinaSectionHotels, setMadinaSectionHotels] = useState(new Array());
  const [madinaSectionTitle, setMadinaSectionTitle] = useState("");
  const [madinaSectionDescription, setMadinaSectionDescription] = useState("");
  const [reviews, setReviews] = useState(new Array());

  useEffect(() => {
    setStayDetails(
      localStorage.getItem("stayDetails")
        ? JSON.parse(localStorage.getItem("stayDetails"))
        : null
    );

    handleFetchRamadanOffers();
    handleFetchHotels();
    handleFetchMadinaSectionHotels();
    handleFetchReviews();
  }, [pathName]);

  const handleStoreStayDetails = (stayDet) => {
    setStayDetails(stayDet);
    localStorage.setItem("stayDetails", JSON.stringify(stayDet));
  };

  const handleFetchRamadanOffers = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/ramadanoffer"
      );
      const data = response.data.ramadanoffers;
      setRamadanOffers(data);
    } catch (error) {
      console.warn("Falling back to local ramadan offers due to network error", error?.message);
      const fallback = [
        {
          id: 1,
          image: "/images/hotel-image-1.jpeg",
          title_en: "3 Nights Offer",
          title_ar: "عرض 3 ليالي",
          hotelname_en: "Voco Hotel Makkah",
          hotelname_ar: "فندق فوكو مكة",
          roomtype_en: "Double Room",
          roomtype_ar: "غرفة ثنائية",
          price: 175,
          number_of_night: 3,
          suhoor_price: 0,
          breakfast_price: 0,
        },
        {
          id: 2,
          image: "/images/hotel-image-2.jpeg",
          title_en: "5 Nights Offer",
          title_ar: "عرض 5 ليالي",
          hotelname_en: "Elaf Ajyad Hotel",
          hotelname_ar: "فندق إيلاف أجياد",
          roomtype_en: "Triple Room",
          roomtype_ar: "غرفة ثلاثية",
          price: 260,
          number_of_night: 5,
          suhoor_price: 0,
          breakfast_price: 0,
        },
        {
          id: 3,
          image: "/images/hotel-image-3.jpeg",
          title_en: "Family Package",
          title_ar: "باقة العائلة",
          hotelname_en: "Anwar Al Madinah Hotel",
          hotelname_ar: "فندق أنوار المدينة",
          roomtype_en: "Quadruple Room",
          roomtype_ar: "غرفة رباعية",
          price: 195,
          number_of_night: 4,
          suhoor_price: 0,
          breakfast_price: 0,
        },
      ];
      setRamadanOffers(fallback);
    }
  };

  const handleFetchHotels = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/hotelinmakkah"
      );
      const resData = response.data.hotelinmakkahs[0];

      setAdHotels(resData.hotels);
      setAdTitle(resData["title_" + locale]);
      setAdDescription(resData["description_" + locale]);
    } catch (error) {
      console.warn("Falling back to local Makkah hotels due to network error", error?.message);
      const makkah = hotelsData
        .filter((h) => h.city === "Makkah")
        .map((h) => ({
          id: h.id,
          image: [h.image],
          name_en: h.name_en,
          name_ar: h.name_ar,
          possition_en: h.location_en,
          possition_ar: h.location_ar,
          rate: h.starsNumber,
          price: h.currentPrice,
          discount_price: h.originalPrice,
        }));
      setAdHotels(makkah);
      setAdTitle(locale === "en" ? "Top Hotels in Makkah" : "أفضل فنادق مكة");
      setAdDescription(
        locale === "en"
          ? "Handpicked stays near the Holy Mosque for a comfortable visit."
          : "إقامات مختارة بالقرب من المسجد الحرام لزيارة مريحة."
      );
    }
  };

  const handleFetchMadinaSectionHotels = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/hotelinmadina"
      );
      const resData = response.data.hotelinmadinas[0];

      setMadinaSectionHotels(resData.hotels);
      setMadinaSectionTitle(resData["title_" + locale]);
      setMadinaSectionDescription(resData["description_" + locale]);
    } catch (error) {
      console.warn("Falling back to local Madinah hotels due to network error", error?.message);
      const madinah = hotelsData
        .filter((h) => h.city === "Madinah")
        .map((h) => ({
          id: h.id,
          image: [h.image],
          name_en: h.name_en,
          name_ar: h.name_ar,
          possition_en: h.location_en,
          possition_ar: h.location_ar,
          rate: h.starsNumber,
          price: h.currentPrice,
          discount_price: h.originalPrice,
        }));
      setMadinaSectionHotels(madinah);
      setMadinaSectionTitle(
        locale === "en" ? "Top Hotels in Madinah" : "أفضل فنادق المدينة"
      );
      setMadinaSectionDescription(
        locale === "en"
          ? "Comfortable stays near the Prophet's Mosque for your journey."
          : "إقامات مريحة بالقرب من المسجد النبوي لرحلتك."
      );
    }
  };

  const handleFetchReviews = async () => {
    try {
      const response = await axios.get(
        process.env.NEXT_PUBLIC_API_BASE_URL + "/reviews"
      );
      const data = response.data.customerreviews;
      setReviews(data);
    } catch (error) {
      console.warn("Falling back to local reviews due to network error", error?.message);
      const fallback = [
        {
          id: 1,
          comment_en: "Excellent service and location.",
          comment_ar: "خدمة ممتازة وموقع مميز.",
          description_en: "The stay was comfortable and the staff were very helpful.",
          description_ar: "الإقامة كانت مريحة والموظفون متعاونون جداً.",
          rate: 5,
          name_en: "Ahmed",
          name_ar: "أحمد",
          possition_en: "Saudi Arabia",
          possition_ar: "المملكة العربية السعودية",
        },
        {
          id: 2,
          comment_en: "Great value for money.",
          comment_ar: "قيمة ممتازة مقابل المال.",
          description_en: "Rooms are clean and the shuttle to Haram was on time.",
          description_ar: "الغرف نظيفة وخدمة النقل للحرم كانت في الموعد.",
          rate: 4,
          name_en: "Sara",
          name_ar: "سارة",
          possition_en: "Kuwait",
          possition_ar: "الكويت",
        },
      ];
      setReviews(fallback);
    }
  };

  const context = {
    stayDetails,
    ramadanOffers,
    adHotels,
    adTitle,
    adDescription,
    madinaSectionHotels,
    madinaSectionTitle,
    madinaSectionDescription,
    reviews,
    // * METHODS:
    storeStayDetails: handleStoreStayDetails,
  };

  return (
    <HomeContext.Provider value={context}>{children}</HomeContext.Provider>
  );
}

export default HomeContext;
