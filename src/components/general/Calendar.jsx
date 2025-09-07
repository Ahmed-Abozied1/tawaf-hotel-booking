"use client";

import { useState, useEffect, useContext } from "react";
import classes from "./Calendar.module.css";
import { useLocale } from "next-intl";
import Calendar from "react-calendar";

import GeneralContext from "@/store/general-ctx";

import formatDate from "@/utils/format-date";

function Calen({ className, onDateChange, dateValue, typeCheckInOrOut, returnType = "text" }) {
  const { stayDetails } = useContext(GeneralContext);
  const locale = useLocale();
  const [date, setDate] = useState("");
  const [activeStartDate, setActiveStartDate] = useState(new Date());
  const today = new Date(); today.setHours(0,0,0,0);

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

    // Formatters
    const formattedDate = formatDate(date);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const localIso = `${year}-${month}-${day}`; // local date string

    onDateChange(returnType === "iso" ? localIso : formattedDate);
  };

  return (
    <div className={`${classes.calendarDropdown} ${className}`}>
      <Calendar
        className={classes.calendar}
        onChange={handleDateChange}
        tileClassName={classes.tileClassName}
        value={date || dateValue}
        minDate={activeStartDate}
        tileDisabled={({ date: d }) => {
          try {
            if (typeCheckInOrOut === "out") {
              if (!stayDetails?.checkIn) return false;
              const [y, m, day] = stayDetails.checkIn.split('-').map(Number);
              const checkInLocal = new Date(y, m - 1, day);
              return d <= checkInLocal; // disable same-day and before
            } else if (typeCheckInOrOut === "in") {
              // Disable past days for check-in
              const dd = new Date(d); dd.setHours(0,0,0,0);
              return dd < today;
            }
          } catch (_) {}
          return false;
        }}
        locale={locale}
        showNeighboringMonth={false}
        maxDetail="month"
        minDetail="month"
      />
    </div>
  );
}

export default Calen;
