"use client";

import { useState, useContext, useEffect } from "react";
import classes from "./RoomsDetails.module.css";
import Image from "next/image";
import { useLocale } from "next-intl";

import ChildrenAges from "../general/FilterInputs/ChildrenAges";
import ClickOutsideWrapper from "../general/ClickOutsideWrapper";
import Calendar from "../general/Calendar";

import GeneralContext from "@/store/general-ctx";

import { getDateInArabic } from "@/utils/format-date";

function RoomsDetails({ disabled }) {
  const { stayDetails, storeStayDetails } = useContext(GeneralContext);
  const locale = useLocale();
  const [checkInDateDropdownVisiable, setCheckInDateDropdownVisiable] =
    useState(false);
  const [checkOutDateDropdownVisiable, setCheckOutDateDropdownVisiable] =
    useState(false);
  const [counters, setCounters] = useState({
    rooms: 1,
    adults: 1,
    children: 0,
    childrenAges: [],
  });
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");

  useEffect(() => {
    if (stayDetails !== null) {
      setCounters({
        rooms: stayDetails.roomsGuests.rooms,
        adults: stayDetails.roomsGuests.adults,
        children: stayDetails.roomsGuests.children,
        childrenAges: stayDetails.roomsGuests.childrenAges,
      });
      setCheckInDate(stayDetails.checkIn);
      setCheckOutDate(stayDetails.checkOut);
    }
  }, [stayDetails]);

  const handleToggleDropdown = (checkInOrOut) => {
    if (checkInOrOut === "in") {
      setCheckInDateDropdownVisiable((prev) => !prev);
    } else {
      setCheckOutDateDropdownVisiable((prev) => !prev);
    }
  };

  const handleCloseDropdown = (checkInOrOut) => {
    if (checkInOrOut === "in") {
      setCheckInDateDropdownVisiable(false);
    } else {
      setCheckOutDateDropdownVisiable(false);
    }
  };

  const handleChangeDate = (checkInOrOut, date) => {
    const newStayDetails = { ...stayDetails };

    if (checkInOrOut === "in") {
      setCheckInDate(date);
      newStayDetails.checkIn = date;
    } else {
      setCheckOutDate(date);
      newStayDetails.checkOut = date;
    }

    storeStayDetails(newStayDetails);
  };

  const handleChangeCounterValue = (counter, behaviour) => {
    const newStayDetails = { ...stayDetails };

    let counterMinValue, counterMaxValue;
    if (counter === "adults" || counter === "rooms") {
      counterMinValue = 1;
      counterMaxValue = 30;
    } else {
      counterMinValue = 0;
      counterMaxValue = 10;
    }

    if (behaviour === "dec" && counters[counter] > counterMinValue) {
      setCounters((prev) => ({ ...prev, [counter]: prev[counter] - 1 }));
      newStayDetails.roomsGuests[counter] -= 1;

      if (counter === "children") {
        setCounters((prev) => {
          const newAges = [...prev.childrenAges];
          newAges.pop();
          return { ...prev, childrenAges: newAges };
        });
        newStayDetails.roomsGuests.childrenAges.pop();
      }
    } else if (behaviour === "inc" && counters[counter] < counterMaxValue) {
      setCounters((prev) => ({ ...prev, [counter]: prev[counter] + 1 }));
      newStayDetails.roomsGuests[counter] += 1;

      if (counter === "children") {
        setCounters((prev) => {
          const newAges = [...prev.childrenAges];
          newAges.push("");
          return { ...prev, childrenAges: newAges };
        });
        newStayDetails.roomsGuests.childrenAges.push("");
      }
    }

    storeStayDetails(newStayDetails);
  };

  const handleChildAgeChange = (e, childIndex) => {
    const newStayDetails = { ...stayDetails };

    setCounters((prev) => {
      const newAges = [...prev.childrenAges];
      newAges[childIndex] = e.target.value;
      return { ...prev, childrenAges: newAges };
    });
    newStayDetails.roomsGuests.childrenAges[childIndex] = e.target.value;

    storeStayDetails(newStayDetails);
  };

  return (
    <div
      className={`${classes.roomsDetails} ${disabled ? classes.disabled : ""}`}
    >
      {/* <h2 className={classes.roomStyle}>
        Superior room - 1 double bed or 2 twin beds
      </h2> */}
      <div className={classes.numbersContainer}>
        <div className={classes.roomsNumberContainer}>
          <p className={classes.roomsNumberLabel}>
            {locale === "en" ? "Number of rooms" : "عدد الغرف"}
          </p>
          <div className={classes.roomsNumber}>
            <span
              className={classes.decrement}
              onClick={handleChangeCounterValue.bind(this, "rooms", "dec")}
            >
              <Image
                src="/icons/minus.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
            {counters.rooms}
            <span
              className={classes.increment}
              onClick={handleChangeCounterValue.bind(this, "rooms", "inc")}
            >
              <Image
                src="/icons/plus-1.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
          </div>
        </div>
        <div className={classes.roomsNumberContainer}>
          <p className={classes.roomsNumberLabel}>
            {locale === "en" ? "Number of adults" : "عدد البالغين"}
          </p>
          <div className={classes.roomsNumber}>
            <span
              className={classes.decrement}
              onClick={handleChangeCounterValue.bind(this, "adults", "dec")}
            >
              <Image
                src="/icons/minus.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
            {counters.adults}
            <span
              className={classes.increment}
              onClick={handleChangeCounterValue.bind(this, "adults", "inc")}
            >
              <Image
                src="/icons/plus-1.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
          </div>
        </div>
        <div className={classes.roomsNumberContainer}>
          <p className={classes.roomsNumberLabel}>
            {locale === "en" ? "Number of children" : "عدد الأطفال"}
          </p>
          <div className={classes.roomsNumber}>
            <span
              className={classes.decrement}
              onClick={handleChangeCounterValue.bind(this, "children", "dec")}
            >
              <Image
                src="/icons/minus.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
            {counters.children}
            <span
              className={classes.increment}
              onClick={handleChangeCounterValue.bind(this, "children", "inc")}
            >
              <Image
                src="/icons/plus-1.svg"
                alt="decrement number"
                width="15"
                height="15"
              />
            </span>
          </div>
        </div>
        {counters.children > 0 ? (
          <ChildrenAges
            childrenNumber={counters.children}
            onAgeChange={handleChildAgeChange}
          />
        ) : null}
      </div>
      <div className={classes.checkDurationContainer}>
        <div className={classes.checkInContainer}>
          <ClickOutsideWrapper
            onClickOutside={handleCloseDropdown.bind(this, "in")}
          >
            <span
              className={classes.checkInDate}
              onClick={handleToggleDropdown.bind(this, "in")}
            >
              {locale === "en" ? checkInDate : getDateInArabic(checkInDate)}
              <Image src="/icons/edit.svg" alt="edit" width="24" height="24" />
            </span>
            {locale === "en" ? "Check-In" : "الوصول"}

            {checkInDateDropdownVisiable ? (
              <Calendar
                onDateChange={(date) => {
                  handleChangeDate("in", date);
                  handleCloseDropdown("in");
                }}
                dateValue={checkInDate}
                typeCheckInOrOut="in"
              />
            ) : null}
          </ClickOutsideWrapper>
        </div>

        <Image
          src="/icons/check-in-and-out-duration.svg"
          alt="building"
          width="168"
          height="48"
        />

        <div className={classes.checkOutContainer}>
          <ClickOutsideWrapper
            onClickOutside={handleCloseDropdown.bind(this, "out")}
          >
            <span
              className={classes.checkOutDate}
              onClick={handleToggleDropdown.bind(this, "out")}
            >
              {locale === "en" ? checkOutDate : getDateInArabic(checkOutDate)}
              <Image src="/icons/edit.svg" alt="edit" width="24" height="24" />
            </span>
            {locale === "en" ? "Check-Out" : "المغادرة"}

            {checkOutDateDropdownVisiable ? (
              <Calendar
                onDateChange={(date) => {
                  handleChangeDate("out", date);
                  handleCloseDropdown("out");
                }}
                dateValue={checkOutDate}
                typeCheckInOrOut="out"
              />
            ) : null}
          </ClickOutsideWrapper>
        </div>
      </div>
    </div>
  );
}

export default RoomsDetails;
