"use client";

import { useState, useContext, useEffect } from "react";
import classes from "./Destination.module.css";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

import ClickOutsideWrapper from "../ClickOutsideWrapper";

import GeneralContext from "@/store/general-ctx";

const DESTINATIONS_TRANSLATIONS = {
  Makkah: { en: "Makkah", ar: "مكة" },
  Madina: { en: "Madina", ar: "المدينة" },
};

function Destination({ onDataChange }) {
  const locale = useLocale();
  const { stayDetails } = useContext(GeneralContext);
  const t = useTranslations("General.filterInputs");
  const [destination, setDestination] = useState(
    locale === "en" ? "Makkah" : "مكة"
  );
  const [dropdownIsVisible, setDropdownIsVisible] = useState(false);

  useEffect(() => {
    if (stayDetails !== null)
      setDestination(
        DESTINATIONS_TRANSLATIONS[stayDetails.destination][locale]
      );
  }, [stayDetails]);

  const handleSelectDestination = (destEN, destAR) => {
    setDestination(locale === "en" ? destEN : destAR);
    onDataChange(destEN);
  };

  const handleToggleDropdown = () => {
    setDropdownIsVisible((prev) => !prev);
  };

  const handleCloseDropdown = () => {
    setDropdownIsVisible(false);
  };

  return (
    <div className={classes.main} onClick={handleToggleDropdown}>
      <ClickOutsideWrapper onClickOutside={handleCloseDropdown}>
        <label>{t("destination")}</label>
        <Image
          src="/icons/location.svg"
          alt="destination"
          width="24"
          height="24"
        />
        <span className={classes.input}>{destination}</span>
        <Image
          src="/icons/chevron-down-black.svg"
          alt="chevron down"
          width="24"
          height="24"
        />
        {dropdownIsVisible ? (
          <div className={classes.dropdown}>
            <span
              className={classes.destChoice}
              onClick={handleSelectDestination.bind(this, "Makkah", "مكة")}
            >
              <Image
                src="/icons/location.svg"
                alt="destination"
                width="24"
                height="24"
              />
              {locale === "en" ? "Makkah" : "مكة"}
            </span>
            <span
              className={classes.destChoice}
              onClick={handleSelectDestination.bind(this, "Madina", "المدينة")}
            >
              <Image
                src="/icons/location.svg"
                alt="destination"
                width="24"
                height="24"
              />
              {locale === "en" ? "Madina" : "المدينة"}
            </span>
          </div>
        ) : null}
      </ClickOutsideWrapper>
    </div>
  );
}

export default Destination;
