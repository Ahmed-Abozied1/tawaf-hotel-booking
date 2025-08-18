"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import classes from "./CustomCalendar.module.css";
import Image from "next/image";

function CustomCalendar({ value, onChange, minDate, placeholder }) {
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const calendarRef = useRef(null);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format display date (always Gregorian)
  const formatDisplayDate = (dateValue) => {
    if (!dateValue) return placeholder;
    
    const date = new Date(dateValue);
    
    if (locale === 'ar') {
      const options = { 
        month: 'long', 
        day: 'numeric',
        calendar: 'gregory'
      };
      return date.toLocaleDateString('ar-SA', options);
    } else {
      const options = { 
        month: 'short', 
        day: 'numeric',
        calendar: 'gregory'
      };
      return date.toLocaleDateString('en-US', options);
    }
  };

  // Get month/year display (always Gregorian)
  const getMonthYearDisplay = () => {
    if (locale === 'ar') {
      return currentMonth.toLocaleDateString('ar-SA', { 
        month: 'long', 
        year: 'numeric',
        calendar: 'gregory'
      });
    } else {
      return currentMonth.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric',
        calendar: 'gregory'
      });
    }
  };

  // Get days in month
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    
    // Start from Sunday
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const currentDate = new Date(startDate);
    
    // Generate 6 weeks (42 days)
    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    const dateString = date.toISOString().split('T')[0];
    onChange(dateString);
    setIsOpen(false);
  };

  // Check if date is disabled
  const isDateDisabled = (date) => {
    if (!minDate) return false;
    return date < new Date(minDate);
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Check if date is selected
  const isSelected = (date) => {
    if (!value) return false;
    const selectedDate = new Date(value);
    return date.toDateString() === selectedDate.toDateString();
  };

  // Check if date is in current month
  const isCurrentMonth = (date) => {
    return date.getMonth() === currentMonth.getMonth();
  };

  const toggleCalendar = () => {
    setIsOpen(!isOpen);
    if (!isOpen && value) {
      setCurrentMonth(new Date(value));
    }
  };

  const days = getDaysInMonth();
  const weekDays = locale === 'ar' 
    ? ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']
    : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className={classes.main} ref={calendarRef}>
      <div className={classes.trigger} onClick={toggleCalendar}>
        <Image 
          src="/icons/calendar-modern.svg" 
          alt="calendar" 
          width="18" 
          height="18" 
          className={classes.icon}
        />
        <span className={`${classes.dateText} ${!value ? classes.placeholder : ''}`}>
          {formatDisplayDate(value)}
        </span>
        <Image 
          src="/icons/chevron-down.svg" 
          alt="select date" 
          width="12" 
          height="12" 
          className={`${classes.chevron} ${isOpen ? classes.open : ''}`}
        />
      </div>

      {isOpen && (
        <div className={classes.calendar}>
          <div className={classes.header}>
            <button 
              className={classes.navButton} 
              onClick={goToPreviousMonth}
              type="button"
            >
              <Image 
                src="/icons/chevron-left.svg" 
                alt="previous" 
                width="16" 
                height="16" 
              />
            </button>
            <span className={classes.monthYear}>{getMonthYearDisplay()}</span>
            <button 
              className={classes.navButton} 
              onClick={goToNextMonth}
              type="button"
            >
              <Image 
                src="/icons/chevron-right.svg" 
                alt="next" 
                width="16" 
                height="16" 
              />
            </button>
          </div>

          <div className={classes.weekDays}>
            {weekDays.map((day, index) => (
              <div key={index} className={classes.weekDay}>
                {day}
              </div>
            ))}
          </div>

          <div className={classes.daysGrid}>
            {days.map((date, index) => (
              <button
                key={index}
                type="button"
                className={`${classes.day} ${
                  !isCurrentMonth(date) ? classes.otherMonth : ''
                } ${
                  isSelected(date) ? classes.selected : ''
                } ${
                  isToday(date) ? classes.today : ''
                } ${
                  isDateDisabled(date) ? classes.disabled : ''
                }`}
                onClick={() => !isDateDisabled(date) && handleDateSelect(date)}
                disabled={isDateDisabled(date)}
              >
                {date.getDate()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomCalendar;