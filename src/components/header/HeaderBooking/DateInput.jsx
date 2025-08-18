"use client";

import { useLocale } from "next-intl";
import classes from "./DateInput.module.css";
import Image from "next/image";

function DateInput({ label, value, onChange, placeholder, minDate }) {
  const locale = useLocale();

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const formatDisplayDate = (dateValue) => {
    if (!dateValue) return placeholder;
    
    const date = new Date(dateValue);
    
    if (locale === 'ar') {
      const options = { 
        month: 'long', 
        day: 'numeric'
      };
      return date.toLocaleDateString('ar-SA', options);
    } else {
      const options = { 
        month: 'short', 
        day: 'numeric'
      };
      return date.toLocaleDateString('en-US', options);
    }
  };

  // Get today's date as minimum
  const today = new Date().toISOString().split('T')[0];
  const minimumDate = minDate || today;

  return (
    <div className={classes.main}>
      <label className={classes.label}>{label}</label>
      <div className={classes.inputContainer}>
        <Image 
          src="/icons/calendar-modern.svg" 
          alt="calendar" 
          width="18" 
          height="18" 
          className={classes.icon}
        />
        <input
          type="date"
          value={value}
          onChange={handleChange}
          min={minimumDate}
          className={classes.input}
        />
        <div className={`${classes.displayValue} ${!value ? classes.placeholder : ''}`}>
          <span className={classes.dateText}>{formatDisplayDate(value)}</span>
          <Image 
            src="/icons/chevron-down.svg" 
            alt="select date" 
            width="12" 
            height="12" 
            className={classes.chevron}
          />
        </div>
      </div>
    </div>
  );
}

export default DateInput;