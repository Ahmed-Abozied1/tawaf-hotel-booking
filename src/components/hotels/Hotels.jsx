"use client";

import { useState, useContext, useEffect, useCallback } from "react";
import classes from "./Hotels.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import HeaderBooking from "../header/HeaderBooking/HeaderBooking";
import HotelCard from "../general/HotelCard";
import ClickOutsideWrapper from "../general/ClickOutsideWrapper";
import HotelResults from "./HotelResults";
import SideFilters from "./SideFilters";
import LoadingState from "../general/LoadingState";

import GeneralContext from "@/store/general-ctx";
import HotelsContext from "@/store/hotels-ctx";

function Hotels({ initialDestination = "Makkah" }) {
  const { storeStayDetails, stayDetails } = useContext(GeneralContext);
  const {
    handleSearchHotels,
    searchResults,
    loadingResults,
    totalResultsNumber,
    currentResultsPage,
    totalResultsPages,
    addSearchFilter: handleAddSearchFilter,
  } = useContext(HotelsContext);
  const locale = useLocale();
  const [sideFiltersOpen, setSideFiltersOpen] = useState(false);

  // تحديد الوجهة المختارة من الهيدر إن وُجدت، وإلا استخدم القيمة الافتراضية
  const selectedDestination = (stayDetails?.destination || initialDestination);

  // عند الدخول لصفحة الفنادق: طبّق فلتر الوجهة المختارة ثم نفّذ البحث
  useEffect(() => {
    handleAddSearchFilter("destination", selectedDestination);
    handleSearchHotels();
    // نعتمد على selectedDestination حتى لو تغيرت من الصفحة الرئيسية
  }, [selectedDestination]);

  const handleToggleSideFilters = () => {
    setSideFiltersOpen((prev) => !prev);
  };

  return (
    <section className={`${classes.main} hotels-page`}>
      <div className={classes.bookingSection}>
        <HeaderBooking />
      </div>
      <div className={classes.body}>
        <SideFilters
          isOpen={sideFiltersOpen}
          onToggle={handleToggleSideFilters}
        />

        <div className={classes.hotelResultsContainer}>
          <div className={classes.resultsHeader}>
            <span
              className={classes.sideFiltersOpener}
              onClick={handleToggleSideFilters}
            >
              <Image
                src="/icons/filter.svg"
                alt="show filters"
                width="30"
                height="30"
              />
            </span>
          </div>

          {/********* SEARCH RESULTS ***********/}
          <HotelResults
            results={searchResults}
            isLoadingResults={loadingResults}
          />
          {/************************************/}
        </div>
      </div>
    </section>
  );
}

export default Hotels;
