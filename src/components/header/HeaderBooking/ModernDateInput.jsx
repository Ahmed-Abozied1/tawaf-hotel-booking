"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import classes from "./ModernDateInput.module.css";
import CustomCalendar from "./CustomCalendar";

function ModernDateInput({ label, value, onChange, placeholder, minDate, onBlockedOpen }) {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const isCheckout = label && (label.includes("out") || label.includes("المغادرة"));

  return (
    <div className={`${classes.main} ${isOpen ? classes.open : ""}`}>
      <label className={classes.label}>{label}</label>
      <CustomCalendar 
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        minDate={minDate}
        onOpenChange={setIsOpen}
        canOpen={isCheckout ? Boolean(minDate) : true}
        onBlockedOpen={onBlockedOpen}
      />
    </div>
  );
}

export default ModernDateInput;