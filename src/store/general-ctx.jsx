"use client";

import React, { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import axios from "axios";

import formatDate from "@/utils/format-date";

const GeneralContext = React.createContext({
  stayDetails: null,
  favourites: [],
  discount: "",
  bookedHotel: null,
  // * METHODS:
  storeStayDetails: () => {},
  removeFavourite: () => {},
  addFavourite: () => {},
});

export function GeneralContextProvider({ children }) {
  const locale = useLocale();
  const [discount, setDiscount] = useState("");
  const [favourites, setFavourites] = useState([]);
  const [stayDetails, setStayDetails] = useState({
    destination: "Makkah",
    checkIn: "",
    checkOut: "",
    nightsNumber: 1,
    roomsGuests: {
      adults: 1,
      rooms: 1,
      children: 0,
      childrenAges: [],
    },
  });
  const [bookedHotel, setBookedHotel] = useState(null);

  useEffect(() => {
    // On hard reload of the homepage, clear stored stayDetails so dates reset
    try {
      const pathname = typeof window !== "undefined" ? window.location.pathname : "";
      const isHomepage = /^\/(ar|en)?\/?$/.test(pathname);
      let isReload = false;
      try {
        const nav = performance.getEntriesByType("navigation")[0];
        isReload = nav && nav.type === "reload";
      } catch (_) {
        // Fallback for older browsers
        // 1 === TYPE_RELOAD
        isReload = typeof performance !== "undefined" && performance.navigation && performance.navigation.type === 1;
      }
      if (isHomepage && isReload) {
        localStorage.removeItem("stayDetails");
      }
    } catch (_) {}

    setFavourites(
      localStorage.getItem("favourites")
        ? JSON.parse(localStorage.getItem("favourites"))
        : []
    );
    setStayDetails(
      localStorage.getItem("stayDetails")
        ? JSON.parse(localStorage.getItem("stayDetails"))
        : {
            destination: "Makkah",
            checkIn: "",
            checkOut: "",
            nightsNumber: 1,
            roomsGuests: {
              adults: 1,
              rooms: 1,
              children: 0,
              childrenAges: [],
            },
          }
    );
    setBookedHotel(
      localStorage.getItem("bookedHotel")
        ? JSON.parse(localStorage.getItem("bookedHotel"))
        : null
    );
  }, []);

  const handleStoreStayDetails = (stayDet) => {
    // Make the check out date to be after the check in date by a day automatically if the check in date is after or equal it
    if (
      stayDet.checkIn &&
      stayDet.checkOut &&
      new Date(stayDet.checkIn) >= new Date(stayDet.checkOut)
    ) {
      const newCheckOutDate = new Date(stayDet.checkIn);
      newCheckOutDate.setDate(newCheckOutDate.getDate() + 1);
      stayDet.checkOut = formatDate(newCheckOutDate);
    }

    // Calculate the number of nights from the check in date and check out date
    if (stayDet.checkIn && stayDet.checkOut) {
      const checkInDate = new Date(stayDet.checkIn);
      const checkOutDate = new Date(stayDet.checkOut);
      const nightsNumber = Math.floor(
        (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      stayDet.nightsNumber = nightsNumber;
    }
    // Avoid unnecessary state updates if nothing changed
    try {
      const prevStr = JSON.stringify(stayDetails);
      const nextStr = JSON.stringify(stayDet);
      if (prevStr === nextStr) {
        return;
      }
    } catch (_) {}

    setStayDetails(stayDet);
    localStorage.setItem("stayDetails", JSON.stringify(stayDet));
  };

  const handleRemoveFavourite = (id) => {
    const newFavourites = [...favourites];
    newFavourites.splice(
      newFavourites.findIndex((fav) => fav.id === id),
      1
    );

    setFavourites(newFavourites);
    localStorage.setItem("favourites", JSON.stringify(newFavourites));
  };

  const handleAddFavourite = (favourite) => {
    // Check if the favourite already exists
    const existingFavouriteIndex = favourites.findIndex(
      (fav) => fav.id === favourite.id
    );
    if (existingFavouriteIndex !== -1) {
      return;
    }

    // If not, add the new favourite to the list
    const newFavourites = [...favourites, favourite];
    setFavourites(newFavourites);
    localStorage.setItem("favourites", JSON.stringify(newFavourites));
  };

  const context = {
    stayDetails,
    favourites,
    discount,
    bookedHotel,
    // * METHODS:
    storeStayDetails: handleStoreStayDetails,
    removeFavourite: handleRemoveFavourite,
    addFavourite: handleAddFavourite,
    setDiscount,
    setBookedHotel,
  };

  return (
    <GeneralContext.Provider value={context}>
      {children}
    </GeneralContext.Provider>
  );
}

export default GeneralContext;
