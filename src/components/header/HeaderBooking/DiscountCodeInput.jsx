"use client";

import { useState, useRef, useContext } from "react";
import { useLocale } from "next-intl";
import classes from "./DiscountCodeInput.module.css";
import Image from "next/image";
import axios from "axios";

import GeneralContext from "@/store/general-ctx";

function DiscountCodeInput({ value, onChange }) {
  const locale = useLocale();
  const { discount, setDiscount } = useContext(GeneralContext);
  const timeoutRef = useRef();
  const [isValidating, setIsValidating] = useState(false);
  const [validationState, setValidationState] = useState(""); // "", "success", "error"

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    onChange(newValue);
    
    // Clear previous validation
    clearTimeout(timeoutRef.current);
    setValidationState("");
    setIsValidating(false);
    
    if (newValue.trim() === "") {
      setDiscount(0);
      return;
    }

    // Start validation after user stops typing
    setIsValidating(true);
    timeoutRef.current = setTimeout(async () => {
      try {
        const response = await axios.get(
          process.env.NEXT_PUBLIC_API_BASE_URL +
            "/promocodes?promocode=" +
            newValue
        );
        
        const discountValue = response.data.discount;
        
        if (discountValue !== null && discountValue > 0) {
          setValidationState("success");
          setDiscount(parseFloat(discountValue) / 100);
        } else {
          setValidationState("error");
          setDiscount(0);
        }
      } catch (error) {
        setValidationState("error");
        setDiscount(0);
      }
      setIsValidating(false);
    }, 1500);
  };

  const getStatusIcon = () => {
    if (isValidating) {
      return (
        <div className={classes.spinner}>
          <Image 
            src="/icons/spinner.svg" 
            alt="validating" 
            width="14" 
            height="14" 
          />
        </div>
      );
    }
    
    if (validationState === "success") {
      return (
        <Image 
          src="/icons/check-circle.svg" 
          alt="valid" 
          width="14" 
          height="14" 
          className={classes.successIcon}
        />
      );
    }
    
    if (validationState === "error") {
      return (
        <div 
          className={classes.errorIcon}
          onClick={() => {
            onChange("");
            setValidationState("");
            setDiscount(0);
          }}
          style={{ cursor: 'pointer' }}
        >
          <Image 
            src="/icons/x-circle.svg" 
            alt="clear" 
            width="14" 
            height="14" 
          />
        </div>
      );
    }

    return (
      <Image 
        src="/icons/tag.svg" 
        alt="discount" 
        width="14" 
        height="14" 
        className={classes.icon}
      />
    );
  };

  const getStatusText = () => {
    if (isValidating) {
      return locale === "en" ? "Validating..." : "جاري التحقق...";
    }
    
    if (validationState === "success") {
      return locale === "en" 
        ? `${discount * 100}% discount applied!` 
        : `تم تطبيق خصم ${discount * 100}%!`;
    }
    
    if (validationState === "error") {
      return locale === "en" ? "Invalid code" : "كود غير صالح";
    }

    return "";
  };

  return (
    <div className={classes.main}>
      <label className={classes.label}>
        {locale === "en" ? "Discount Code" : "كود الخصم"}
      </label>
      <div className={classes.inputContainer}>
        {getStatusIcon()}
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={
            isValidating 
              ? (locale === "en" ? "Validating..." : "جاري التحقق...")
              : validationState === "success"
              ? (locale === "en" ? `${discount * 100}% discount applied!` : `تم تطبيق خصم ${discount * 100}%!`)
              : validationState === "error"
              ? (locale === "en" ? "Invalid code" : "كود غير صالح")
              : (locale === "en" ? "Enter code" : "أدخل الكود")
          }
          className={`${classes.input} ${
            validationState === "success" ? classes.success : ""
          } ${validationState === "error" ? classes.error : ""}`}
        />
      </div>

    </div>
  );
}

export default DiscountCodeInput;