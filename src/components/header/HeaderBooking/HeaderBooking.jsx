"use client";

import { useState, useContext } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import classes from "./HeaderBooking.module.css";
import Image from "next/image";

import DestinationInput from "./DestinationInput";
import ModernDateInput from "./ModernDateInput";
import DiscountCodeInput from "./DiscountCodeInput";

import GeneralContext from "@/store/general-ctx";
import HotelsContext from "@/store/hotels-ctx";

function HeaderBooking() {
  const { storeStayDetails, stayDetails } = useContext(GeneralContext);
  const { handleSearchHotels } = useContext(HotelsContext);
  const trans = useTranslations("Header.booking");
  const router = useRouter();
  const locale = useLocale();
  
  const [bookingData, setBookingData] = useState({
    destination: "Makkah",
    checkIn: "",
    checkOut: "",
    discountCode: ""
  });

  const handleDestinationChange = (destination) => {
    setBookingData(prev => ({ ...prev, destination }));
  };

  const handleCheckInChange = (checkIn) => {
    setBookingData(prev => ({ ...prev, checkIn }));
  };

  const handleCheckOutChange = (checkOut) => {
    setBookingData(prev => ({ ...prev, checkOut }));
  };

  const handleDiscountCodeChange = (discountCode) => {
    setBookingData(prev => ({ ...prev, discountCode }));
  };

  const handleSearch = () => {
    // Validate dates
    if (!bookingData.checkIn || !bookingData.checkOut) {
      alert(
        locale === "en"
          ? "Please select check-in and check-out dates."
          : "يرجى اختيار تاريخ الوصول والمغادرة."
      );
      return;
    }

    // Calculate nights
    const checkInDate = new Date(bookingData.checkIn);
    const checkOutDate = new Date(bookingData.checkOut);
    const nightsNumber = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

    if (nightsNumber <= 0) {
      alert(
        locale === "en"
          ? "Check-out date must be after check-in date."
          : "تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول."
      );
      return;
    }

    // Store stay details
    const stayDetailsData = {
      destination: bookingData.destination,
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
      nightsNumber,
      roomsGuests: {
        adults: 1,
        rooms: 1,
        children: 0,
        childrenAges: []
      }
    };

    storeStayDetails(stayDetailsData);
    
    // Search for hotels
    handleSearchHotels();
    router.push("/hotels");
  };

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        <DestinationInput 
          value={bookingData.destination}
          onChange={handleDestinationChange}
        />
        
        <ModernDateInput 
          label={locale === "en" ? "Check-in" : "تاريخ الوصول"}
          value={bookingData.checkIn}
          onChange={handleCheckInChange}
          placeholder={locale === "en" ? "Select date" : "اختر التاريخ"}
        />
        
        <ModernDateInput 
          label={locale === "en" ? "Check-out" : "تاريخ المغادرة"}
          value={bookingData.checkOut}
          onChange={handleCheckOutChange}
          placeholder={locale === "en" ? "Select date" : "اختر التاريخ"}
          minDate={bookingData.checkIn}
        />
        
        <DiscountCodeInput 
          value={bookingData.discountCode}
          onChange={handleDiscountCodeChange}
        />
        
        <button 
          className={classes.searchButton}
          onClick={handleSearch}
        >
          <Image 
            src="/icons/search.svg" 
            alt="search" 
            width="16" 
            height="16" 
          />
          <span>{locale === "en" ? "Search" : "ابحث"}</span>
        </button>
      </div>
    </div>
  );
}

export default HeaderBooking;