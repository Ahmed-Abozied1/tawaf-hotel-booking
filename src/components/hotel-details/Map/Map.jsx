"use client";

import { useState, useEffect, useContext } from "react";
import classes from "./Map.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import parse from "html-react-parser";

import Title from "../general/SecTitle";
import PriButton from "../../general/PriButton";
import Location from "../../general/Location";

import HotelDetailsContext from "@/store/hotel-details-ctx";

function Map() {
  const { hotelDetails } = useContext(HotelDetailsContext);
  const locale = useLocale();

  return (
    <section className={classes.main}>
      <div className={classes.grid}>
        <div className={classes.header}>
          <Title>{locale === "en" ? "Location/Map" : "الموقع / الخريطة"}</Title>
        </div>
        <div className={classes.mapContainer}>
          {hotelDetails.location_map ? (
            parse(hotelDetails.location_map)
          ) : (
            <div className={classes.locationLostFeedback}>
              {locale === "en"
                ? "Location data not yet set"
                : "لم يتم وضع بيانات الموقع بعد"}
            </div>
          )}
        </div>
        <Location
          className={classes.locationText}
          location={hotelDetails["possition_" + locale]}
          isBeg
        />
      </div>
    </section>
  );
}

export default Map;
