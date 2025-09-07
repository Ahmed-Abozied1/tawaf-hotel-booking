"use client";

import { useState, useContext } from "react";
import classes from "./BookingForm.module.css";
import { useLocale } from "next-intl";
import { useRouter, Link } from "@/i18n/routing.js";
import axios from "axios";

import CountryCodeSelector from "./CountryCodeSelector";
import LoadingButton from "../general/LoadingButton";
import { ProgressIndicator, FormLoadingOverlay } from "../general/loading";

import GeneralContext from "@/store/general-ctx";

import validatePhoneNumber from "@/utils/validate-phone";

function BookingForm({ finalData, onOpenDoneModal }) {
  const { stayDetails, bookedHotel } = useContext(GeneralContext);
  const locale = useLocale();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [isPhoneNumberValid, setIsPhoneNumberValid] = useState(true);
  const [isNameValid, setIsNameValid] = useState(true);

  const handleBookNow = async (e) => {
    e.preventDefault();

    // Validating the phone number and name
    if (!isPhoneNumberValid || !isNameValid) return;

    const name = e.target.children[1].children[1].value;
    const phoneNumberWithCode =
      e.target.children[2].children[1].dataset.countrycode +
      e.target.children[2].children[2].value;

    if (!validatePhoneNumber(phoneNumberWithCode).isValid) {
      setIsPhoneNumberValid(false);
      return;
    }
    if (name === "") {
      setIsNameValid(false);
      return;
    }

    // Validating the stay details values
    if (
      (stayDetails.checkIn === "" ||
        stayDetails.checkOut === "" ||
        stayDetails.roomsGuests.adults === 0 ||
        stayDetails.roomsGuests.rooms === 0) &&
      !finalData.offerId
    ) {
      alert(
        locale === "en"
          ? "Please fill all the required fields."
          : "يرجى ملء جميع الحقول المطلوبة."
      );
      return;
    }

    // Validating that every child age is not empty
    if (
      stayDetails.roomsGuests.children > 0 &&
      stayDetails.roomsGuests.childrenAges.some((age) => age === "") &&
      !finalData.offerId
    ) {
      alert(
        locale === "en"
          ? "Please fill all the children ages."
          : "يرجى ملء جميع أعمار الأطفال."
      );
      return;
    }

    // Validating the booked hotel's data
    if (bookedHotel === null) {
      alert(
        locale === "en" ? "Please select a hotel first." : "يرجى اختيار غرفة."
      );
      return;
    }

    setSubmitting(true);

    const fullRequestBody = {
      fullname: e.target.children[1].children[1].value,
      phonenumber:
        e.target.children[2].children[1].dataset.countrycode +
        e.target.children[2].children[2].value,
      specialrequest: e.target.children[3].children[1].value,

      check_in_ar: stayDetails.checkIn,
      check_in_en: stayDetails.checkIn,
      check_out_ar: stayDetails.checkOut,
      check_out_en: stayDetails.checkOut,
      totalprice: finalData.totalPrice,
      numberofchild: stayDetails.roomsGuests.children,
      numberofadult: stayDetails.roomsGuests.adults,
      numberofroom: stayDetails.roomsGuests.rooms,
      age_child: stayDetails.roomsGuests.childrenAges,
    };

    if (finalData.roomId) {
      fullRequestBody.room_id = finalData.roomId;
    } else if (finalData.offerId) {
      fullRequestBody.offer_id = finalData.offerId;
    }

    await axios.post(
      process.env.NEXT_PUBLIC_API_BASE_URL + "/booknows",
      fullRequestBody
    );

    setSubmitting(false);
    onOpenDoneModal();
  };

  return (
    <form className={classes.main} onSubmit={handleBookNow}>
      <h2 className={classes.title}>
        {locale === "en"
          ? "Enter your information to book"
          : "أدخل بياناتك للحجز"}
      </h2>

      <div className={classes.field}>
        <label htmlFor="fullName">
          {locale === "en" ? "Full Name" : "الاسم بالكامل"}
        </label>
        <input
          type="text"
          id="fullName"
          placeholder={locale === "en" ? "Full name" : "الاسم بالكامل"}
          required
          onBlur={(e) => {
            if (e.target.value === "") setIsNameValid(false);
            else setIsNameValid(true);
          }}
        />
      </div>
      {!isNameValid ? (
        <span className={classes.validHint}>
          {locale === "en"
            ? "Your full name is required!"
            : "يجب كتابة اسمك بالكامل!"}
        </span>
      ) : null}

      <div className={classes.field}>
        <label htmlFor="whatsapp">
          {locale === "en" ? "Phone Number" : "رقم الموبايل"}
        </label>
        <CountryCodeSelector />
        <input
          type="tel"
          id="whatsapp"
          placeholder={locale === "en" ? "Phone Number" : "رقم الموبايل"}
          required
          onBlur={(e) => {
            if (e.target.value === "") return;

            const selectedCountryCode =
              e.target.previousElementSibling.dataset.countrycode;

            if (
              validatePhoneNumber(selectedCountryCode + e.target.value).isValid
            )
              setIsPhoneNumberValid(true);
            else setIsPhoneNumberValid(false);
          }}
        />
      </div>
      {!isPhoneNumberValid ? (
        <span className={classes.validHint}>
          {locale === "en" ? "Invalid phone number!" : "هذا الرقم غير سليم!"}
        </span>
      ) : null}

      <div className={classes.field}>
        <label htmlFor="requests">
          {locale === "en" ? "Email (Optional)" : "الايميل (اختياري)"}
        </label>
        <input
          type="email"
          id="requests"
          placeholder={locale === "en" ? "Email" : "الايميل"}
        />
      </div>

      <p className={classes.hint}>
        {locale === "en"
          ? "We’ll call or text you to confirm your booking. Standard message and data rates apply."
          : "سنتصل بك أو نرسل لك رسالة نصية لتأكيد حجزك. يتم تطبيق معدلات الرسائل والبيانات القياسية."}{" "}
        <Link href="/terms" className={classes.privacy}>
          {locale === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
        </Link>
      </p>

      <LoadingButton
        className={classes.bookBtn}
        loading={submitting}
        loadingText={locale === "en" ? "Booking..." : "يتم الحجز..."}
        variant="primary"
        size="large"
      >
        {locale === "en" ? "BOOK NOW" : "احجز الآن"}
      </LoadingButton>
    </form>
  );
}

export default BookingForm;
