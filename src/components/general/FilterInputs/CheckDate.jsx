"use client";

import { useState, useEffect, useContext } from "react";
import { useLocale } from "next-intl";
import classes from "./CheckDate.module.css";
import Image from "next/image";
import Calendar from "../Calendar";
import { useTranslations } from "next-intl";

import ClickOutsideWrapper from "../ClickOutsideWrapper";

import GeneralContext from "@/store/general-ctx";

import { getDateInArabic } from "@/utils/format-date";

function CheckDate({ label, onChange }) {
  const locale = useLocale();
  const { stayDetails } = useContext(GeneralContext);
  const t = useTranslations("General.filterInputs.checkIn");
  const [dropdownIsVisible, setDropdownIsVisible] = useState(false);
  const [formattedDate, setFormattedDate] = useState(
    `${t("placeholder")} ${label}`
  );
  const [calDropdownClasses, setCalDropdownClasses] = useState([
    classes.calendar,
  ]);

  useEffect(() => {
    if (stayDetails !== null) {
      if (
        (label === "Check In" || label === "تاريخ الوصول") &&
        stayDetails.checkIn
      ) {
        setFormattedDate(stayDetails.checkIn);
        setCalDropdownClasses((prev) => {
          prev.push(classes.checkIn);
          return prev;
        });
      } else if (
        (label === "Check Out" || label === "تاريخ المغادرة") &&
        stayDetails.checkOut
      ) {
        setFormattedDate(stayDetails.checkOut);
        setCalDropdownClasses((prev) => {
          prev.push(classes.checkOut);
          return prev;
        });
      }
    }
  }, [stayDetails]);

  const handleToggleDropdown = () => {
    setDropdownIsVisible((prev) => !prev);
  };

  const handleCloseDropdown = () => {
    setDropdownIsVisible(false);
  };

  return (
    <div className={classes.main}>
      <ClickOutsideWrapper onClickOutside={handleCloseDropdown}>
        <div className={classes.labelContainer} onClick={handleToggleDropdown}>
          <label>{label}</label>
          <span className={classes.input}>
            {locale === "en" ? formattedDate : getDateInArabic(formattedDate)}
          </span>
          <Image
            src="/icons/calendar.svg"
            alt="calendar"
            width="24"
            height="24"
          />
        </div>
        {dropdownIsVisible ? (
          <Calendar
            className={calDropdownClasses.join(" ")}
            onDateChange={(selectedDate) => {
              setFormattedDate(selectedDate);
              onChange(selectedDate);
              handleCloseDropdown();
            }}
            dateValue={
              label === "Check Out" || label === "تاريخ المغادرة"
                ? stayDetails.checkOut
                : stayDetails.checkIn
            }
            typeCheckInOrOut={
              label === "Check Out" || label === "تاريخ المغادرة" ? "out" : "in"
            }
          />
        ) : null}
      </ClickOutsideWrapper>
    </div>
  );
}

export default CheckDate;
