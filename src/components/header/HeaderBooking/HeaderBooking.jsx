"use client";

import { useState, useContext, useEffect, useRef } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import classes from "./HeaderBooking.module.css";
import Image from "next/image";

import DestinationInput from "./DestinationInput";
import ModernDateInput from "./ModernDateInput";
import DiscountCodeInput from "./DiscountCodeInput";

import GeneralContext from "@/store/general-ctx";
import Modal from "@/components/general/Modal";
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
  const [showDatesModal, setShowDatesModal] = useState(false);
  const [blockedModal, setBlockedModal] = useState(false);
  const syncingFromContextRef = useRef(false);

  const handleDestinationChange = (destination) => {
    setBookingData(prev => ({ ...prev, destination }));
  };

  const handleCheckInChange = (checkIn) => {
    setBookingData(prev => ({ ...prev, checkIn }));
    
    // Save to context immediately
    storeStayDetails({
      ...stayDetails,
      checkIn,
      checkOut: stayDetails?.checkOut || "",
      destination: stayDetails?.destination || "Makkah",
      nightsNumber: stayDetails?.nightsNumber || 1,
      roomsGuests: stayDetails?.roomsGuests || { adults: 1, rooms: 1, children: 0, childrenAges: [] }
    });
  };

  const handleCheckOutChange = (checkOut) => {
    setBookingData(prev => ({ ...prev, checkOut }));
    
    // Save to context immediately
    storeStayDetails({
      ...stayDetails,
      checkIn: stayDetails?.checkIn || "",
      checkOut,
      destination: stayDetails?.destination || "Makkah",
      nightsNumber: stayDetails?.nightsNumber || 1,
      roomsGuests: stayDetails?.roomsGuests || { adults: 1, rooms: 1, children: 0, childrenAges: [] }
    });
  };

  // Note: We only push changes to context when the user clicks search to avoid feedback loops

  // Sync changes coming from other places (e.g., BookingModal) back into the header inputs
  useEffect(() => {
    if (!stayDetails) return;
    syncingFromContextRef.current = true;
    setBookingData((prev) => {
      const next = {
        ...prev,
        destination: stayDetails.destination ?? prev.destination,
        checkIn: stayDetails.checkIn ?? "",
        checkOut: stayDetails.checkOut ?? "",
      };

      if (
        next.destination === prev.destination &&
        next.checkIn === prev.checkIn &&
        next.checkOut === prev.checkOut
      ) {
        return prev;
      }
      return next;
    });
    // Release the guard on next tick to avoid immediate feedback loop
    Promise.resolve().then(() => {
      syncingFromContextRef.current = false;
    });
  }, [stayDetails]);

  const handleDiscountCodeChange = (discountCode) => {
    setBookingData(prev => ({ ...prev, discountCode }));
  };

  const handleSearch = () => {
    // Validate dates
    if (!bookingData.checkIn || !bookingData.checkOut) {
      setShowDatesModal(true);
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

    // Store stay details with calculated nights
    storeStayDetails({
      destination: bookingData.destination,
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
      nightsNumber,
      roomsGuests: stayDetails?.roomsGuests || { adults: 1, rooms: 1, children: 0, childrenAges: [] }
    });

    // Search hotels
    handleSearchHotels(bookingData.destination, bookingData.checkIn, bookingData.checkOut);
  };

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        {(showDatesModal || blockedModal) && (
          <Modal 
            title={locale === "en" ? (blockedModal ? "Action blocked" : "Missing Dates") : (blockedModal ? "تنبيه" : "البيانات ناقصة")}
            message={blockedModal
              ? (locale === 'en' ? 'Please choose check-in first' : 'يرجى اختيار تاريخ الوصول أولاً')
              : (locale === "en" ? "Please select check-in and check-out dates!" : "يرجى اختيار تاريخ الوصول والمغادرة!")}
            confirmText={locale === "en" ? "OK" : "حسناً"}
            onClose={() => { setShowDatesModal(false); setBlockedModal(false); }}
          />
        )}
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
          onBlockedOpen={() => setBlockedModal(true)}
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