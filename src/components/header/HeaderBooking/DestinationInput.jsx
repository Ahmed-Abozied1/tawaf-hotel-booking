"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import classes from "./DestinationInput.module.css";
import Image from "next/image";
import ClickOutsideWrapper from "@/components/general/ClickOutsideWrapper";

function DestinationInput({ value, onChange }) {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  
  const destinations = [
    { en: "Makkah", ar: "مكة المكرمة" },
    { en: "Madinah", ar: "المدينة المنورة" }
  ];

  const currentDestination = destinations.find(dest => dest.en === value);
  const displayValue = locale === "en" 
    ? currentDestination?.en || value 
    : currentDestination?.ar || value;

  const handleSelect = (destination) => {
    onChange(destination.en);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={classes.main}>
      <label className={classes.label}>
        {locale === "en" ? "Destination" : "الوجهة"}
      </label>
      <ClickOutsideWrapper onClickOutside={() => setIsOpen(false)}>
        <div className={classes.inputContainer}>
          <div className={classes.input} onClick={toggleDropdown}>
            <Image 
              src="/icons/location.svg" 
              alt="location" 
              width="16" 
              height="16" 
              className={classes.icon}
            />
            <span className={classes.value}>{displayValue}</span>
            <Image 
              src="/icons/chevron-down.svg" 
              alt="dropdown" 
              width="12" 
              height="12" 
              className={`${classes.chevron} ${isOpen ? classes.open : ''}`}
            />
          </div>
          
          {isOpen && (
            <div className={classes.dropdown}>
              {destinations.map((dest) => (
                <div 
                  key={dest.en}
                  className={`${classes.option} ${value === dest.en ? classes.selected : ''}`}
                  onClick={() => handleSelect(dest)}
                >
                  <Image 
                    src="/icons/location.svg" 
                    alt="location" 
                    width="14" 
                    height="14" 
                    className={classes.optionIcon}
                  />
                  <span>{locale === "en" ? dest.en : dest.ar}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </ClickOutsideWrapper>
    </div>
  );
}

export default DestinationInput;