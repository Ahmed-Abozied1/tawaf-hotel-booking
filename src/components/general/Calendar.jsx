"use client";

import { useState, useEffect, useContext } from "react";
import classes from "./Calendar.module.css";
import { useLocale } from "next-intl";
import Calendar from "react-calendar";

import GeneralContext from "@/store/general-ctx";

import formatDate from "@/utils/format-date";

function Calen({ className, onDateChange, dateValue, typeCheckInOrOut }) {
  const { stayDetails } = useContext(GeneralContext);
  const locale = useLocale();
  const [date, setDate] = useState("");
  const [activeStartDate, setActiveStartDate] = useState(new Date());

  useEffect(() => {
    if (stayDetails.checkIn) {
      // Making the start date of this calendar to be after the check in date by a day if it is a check out calendar
      if (typeCheckInOrOut === "out") {
        const checkInDate = new Date(stayDetails.checkIn);
        setActiveStartDate(
          new Date(checkInDate.setDate(checkInDate.getDate() + 1))
        );
      }
    }
  }, [stayDetails]);

  const handleDateChange = (date) => {
    setDate(date);

    // Format the selected date to a human-readable format
    const formattedDate = formatDate(date);

    onDateChange(formattedDate);
  };

  return (
    <div className={`${classes.calendarDropdown} ${className}`}>
      <Calendar
        className={classes.calendar}
        onChange={handleDateChange}
        tileClassName={classes.tileClassName}
        value={date || dateValue}
        minDate={activeStartDate}
        locale={locale}
      />
    </div>
  );
}

export default Calen;
