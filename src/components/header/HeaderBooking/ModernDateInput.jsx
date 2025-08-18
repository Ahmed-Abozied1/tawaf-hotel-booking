"use client";

import { useLocale } from "next-intl";
import classes from "./ModernDateInput.module.css";
import CustomCalendar from "./CustomCalendar";

function ModernDateInput({ label, value, onChange, placeholder, minDate }) {
  const locale = useLocale();

  return (
    <div className={classes.main}>
      <label className={classes.label}>{label}</label>
      <CustomCalendar 
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        minDate={minDate}
      />
    </div>
  );
}

export default ModernDateInput;