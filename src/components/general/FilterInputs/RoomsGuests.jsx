"use client";

import { useState, useEffect, useContext } from "react";
import classes from "./RoomsGuests.module.css";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

import ClickOutsideWrapper from "../ClickOutsideWrapper";
import PriButton from "../PriButton";
import ChildrenAges from "./ChildrenAges";

import GeneralContext from "@/store/general-ctx";

function RoomsGuests({ onDataChange }) {
  const { stayDetails } = useContext(GeneralContext);
  const t = useTranslations("General.filterInputs");
  const locale = useLocale();
  const [dropdownIsVisible, setDropdownIsVisible] = useState(false);
  const [allData, setAllData] = useState({
    adults: 1,
    rooms: 1,
    children: 0,
    childrenAges: [],
  });

  useEffect(() => {
    if (stayDetails !== null) {
      setAllData({
        adults: stayDetails.roomsGuests.adults,
        rooms: stayDetails.roomsGuests.rooms,
        children: stayDetails.roomsGuests.children,
        childrenAges: stayDetails.roomsGuests.childrenAges,
      });
    }
  }, [stayDetails]);

  const handleToggleDropdown = () => {
    setDropdownIsVisible((prev) => !prev);
  };

  const handleCloseDropdown = () => {
    setDropdownIsVisible(false);
  };

  const handleChangeAdultsNumber = (behaviour) => {
    const newState = { ...allData };

    if (behaviour === "dec" && allData.adults > 1) {
      newState.adults -= 1;
    } else if (behaviour === "inc" && allData.adults < 30) {
      newState.adults += 1;
    }

    setAllData(newState);
    onDataChange(newState);
  };

  const handleChangeChildrenNumber = (behaviour) => {
    const newState = { ...allData };
    const newChildrenAges = [...newState.childrenAges];

    if (behaviour === "dec" && allData.children > 0) {
      newState.children -= 1;
      newChildrenAges.pop();
    } else if (behaviour === "inc" && allData.children < 10) {
      newState.children += 1;
      newChildrenAges.push("");
    }

    newState.childrenAges = newChildrenAges;
    setAllData(newState);
    onDataChange(newState);
  };

  const handleChangeRoomsNumber = (behaviour) => {
    const newState = { ...allData };

    if (behaviour === "dec" && allData.rooms > 1) {
      newState.rooms -= 1;
    } else if (behaviour === "inc" && allData.rooms < 30) {
      newState.rooms += 1;
    }

    setAllData(newState);
    onDataChange(newState);
  };

  const handleChildAgeChange = (e, childIndex) => {
    const newState = { ...allData };
    const newChildrenAges = [...newState.childrenAges];
    newChildrenAges[childIndex] = e.target.value;
    newState.childrenAges = newChildrenAges;

    setAllData(newState);
    onDataChange(newState);
  };

  return (
    <div className={classes.main}>
      <ClickOutsideWrapper onClickOutside={handleCloseDropdown}>
        <div className={classes.labelContainer} onClick={handleToggleDropdown}>
          <label>{t("roomsGuests.label")}</label>
          <Image
            src="/icons/user.svg"
            alt="destination"
            width="24"
            height="24"
          />
          <span className={classes.input}>
            {allData.adults}{" "}
            {locale === "en"
              ? allData.adults > 1
                ? "adults"
                : "adult"
              : "بالغون"}
            , {allData.children}{" "}
            {locale === "en"
              ? allData.children > 1 || allData.children === 0
                ? "children"
                : "child"
              : "أطفال"}
            , {allData.rooms}{" "}
            {locale === "en" ? (allData.rooms > 1 ? "rooms" : "room") : "غرف"}
          </span>
          <Image
            src="/icons/chevron-down-black.svg"
            alt="chevron down"
            width="24"
            height="24"
          />
        </div>
        {dropdownIsVisible ? (
          <div className={classes.dropdown}>
            <div className={classes.dropdownField}>
              <span className={classes.dropdownLabel}>
                {t("roomsGuests.adults")}
              </span>
              <div className={classes.numberControl}>
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeAdultsNumber.bind(this, "dec")}
                >
                  <Image
                    src="/icons/minus.svg"
                    alt="decrement adults"
                    width="24"
                    height="24"
                  />
                </span>
                {allData.adults}
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeAdultsNumber.bind(this, "inc")}
                >
                  <Image
                    src="/icons/plus-1.svg"
                    alt="increment adults"
                    width="24"
                    height="24"
                  />
                </span>
              </div>
            </div>
            <div className={classes.dropdownField}>
              <span className={classes.dropdownLabel}>
                {t("roomsGuests.children")}
              </span>
              <div className={classes.numberControl}>
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeChildrenNumber.bind(this, "dec")}
                >
                  <Image
                    src="/icons/minus.svg"
                    alt="decrement adults"
                    width="24"
                    height="24"
                  />
                </span>
                {allData.children}
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeChildrenNumber.bind(this, "inc")}
                >
                  <Image
                    src="/icons/plus-1.svg"
                    alt="increment adults"
                    width="24"
                    height="24"
                  />
                </span>
              </div>

              {allData.children > 0 ? (
                <ChildrenAges
                  childrenNumber={allData.children}
                  onAgeChange={handleChildAgeChange}
                />
              ) : null}
            </div>
            <div className={classes.dropdownField}>
              <span className={classes.dropdownLabel}>
                {t("roomsGuests.rooms")}
              </span>
              <div className={classes.numberControl}>
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeRoomsNumber.bind(this, "dec")}
                >
                  <Image
                    src="/icons/minus.svg"
                    alt="decrement adults"
                    width="24"
                    height="24"
                  />
                </span>
                {allData.rooms}
                <span
                  className={classes.changeNumber}
                  onClick={handleChangeRoomsNumber.bind(this, "inc")}
                >
                  <Image
                    src="/icons/plus-1.svg"
                    alt="increment adults"
                    width="24"
                    height="24"
                  />
                </span>
              </div>
            </div>
            <PriButton
              className={classes.doneBtn}
              onClick={handleCloseDropdown}
            >
              {t("roomsGuests.doneBtn")}
            </PriButton>
          </div>
        ) : null}
      </ClickOutsideWrapper>
    </div>
  );
}

export default RoomsGuests;
