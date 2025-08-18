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

import GeneralContext from "@/store/general-ctx";
import HotelsContext from "@/store/hotels-ctx";

function Hotels({ initialDestination = "Makkah" }) {
  const { storeStayDetails } = useContext(GeneralContext);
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

  // تحديث الوجهة عند تحميل الصفحة
  useEffect(() => {
    handleAddSearchFilter("destination", initialDestination);
    handleSearchHotels();
  }, [initialDestination]); // Removed dependencies that cause infinite loop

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
