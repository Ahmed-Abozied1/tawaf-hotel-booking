"use client";

import { useState, useEffect, useContext } from "react";
import classes from "./FilterInputs.module.css";
import Image from "next/image";
import { useTranslations } from "next-intl";

import DestinationInput from "./Destination";
import CheckDateInput from "./CheckDate";
import RoomsGuestsInput from "./RoomsGuests";

import GeneralContext from "@/store/general-ctx";

function FilterInputs({ onDataChange }) {
  const { stayDetails } = useContext(GeneralContext);
  const t = useTranslations("General.filterInputs");
  const [filtersData, setFiltersData] = useState({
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

  useEffect(() => {
    if (stayDetails !== null) {
      setFiltersData({
        destination: stayDetails.destination,
        checkIn: stayDetails.checkIn,
        checkOut: stayDetails.checkOut,
        nightsNumber: stayDetails.nightsNumber,
        roomsGuests: {
          adults: stayDetails.roomsGuests.adults,
          rooms: stayDetails.roomsGuests.rooms,
          children: stayDetails.roomsGuests.children,
          childrenAges: stayDetails.roomsGuests.childrenAges,
        },
      });
    }
  }, [stayDetails]);

  const handleDestinationChange = (data) => {
    const newData = { ...filtersData, destination: data };
    setFiltersData(newData);
    onDataChange(newData);
  };

  const handleCheckInChange = (data) => {
    const newData = { ...filtersData, checkIn: data };
    setFiltersData(newData);
    onDataChange(newData);
  };

  const handleCheckOutChange = (data) => {
    const newData = { ...filtersData, checkOut: data };
    setFiltersData(newData);
    onDataChange(newData);
  };

  const handleRoomsGuestsChange = (data) => {
    const newData = { ...filtersData, roomsGuests: data };
    setFiltersData(newData);
    onDataChange(newData);
  };

  return (
    <div className={classes.filtersContainer}>
      <DestinationInput onDataChange={handleDestinationChange} />
      <hr className={classes.resLine1} />
      <CheckDateInput
        label={t("checkIn.label")}
        onChange={handleCheckInChange}
      />
      <hr className={classes.resLine2} />
      <CheckDateInput
        label={t("checkOut.label")}
        onChange={handleCheckOutChange}
      />
      <hr className={classes.resLine3} />
      <RoomsGuestsInput onDataChange={handleRoomsGuestsChange} />
    </div>
  );
}

export default FilterInputs;
