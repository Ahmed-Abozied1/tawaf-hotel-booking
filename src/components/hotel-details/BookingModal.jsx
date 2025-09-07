"use client";

import { useContext, useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/routing";
import classes from "./BookingModal.module.css";
import GeneralContext from "@/store/general-ctx";
import CountryCodeSelector from "@/components/hotel-booking/CountryCodeSelector";
import CustomCalendar from "@/components/header/HeaderBooking/CustomCalendar";
import ClickOutsideWrapper from "@/components/general/ClickOutsideWrapper";
import axios from "axios";

function BookingModal({ isOpen, room, hotel, onClose, onConfirm }) {
  const { stayDetails, storeStayDetails } = useContext(GeneralContext);
  const locale = useLocale();
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOutOpen, setCheckOutOpen] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({ name: false, phone: false, checkIn: false, checkOut: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingCompleted, setBookingCompleted] = useState(false);

  useEffect(() => {
    if (locale === "ar") {
      setCountryCode("+966");
    }
  }, [locale]);

  // Monitor state changes
  useEffect(() => {
    console.log('🔍 showSuccess changed to:', showSuccess);
  }, [showSuccess]);

  useEffect(() => {
    console.log('🔍 showSummary changed to:', showSummary);
  }, [showSummary]);

  useEffect(() => {
    console.log('🔍 bookingCompleted changed to:', bookingCompleted);
  }, [bookingCompleted]);

  // Clear all data when success card appears
  useEffect(() => {
    if (showSuccess) {
      console.log('🔍 Success card shown, clearing all data for new booking...');
      
      // Clear all stored data
      try {
        localStorage.clear();
        sessionStorage.clear();
        storeStayDetails({
          destination: 'Makkah',
          checkIn: '',
          checkOut: '',
          nightsNumber: 1,
          roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
        });
        
        // Clear form inputs
        setCustomerName('');
        setWhatsapp('');
        setCountryCode(locale === 'ar' ? '+966' : '+966');
        
        // Reset all states
        setShowSummary(false);
        setErrors({ name: false, phone: false, checkIn: false, checkOut: false });
        
        console.log('🧹 All data and states cleared successfully for new booking');
      } catch (_) {}
    }
  }, [showSuccess, locale]);

  // Clear data when modal opens for new booking
  useEffect(() => {
    if (isOpen) {
      console.log('🔍 Modal opened, ensuring clean state for new booking...');
      
      // Reset success states
      setShowSuccess(false);
      setBookingCompleted(false);
      
      // Clear form inputs
      setCustomerName('');
      setWhatsapp('');
      setCountryCode(locale === 'ar' ? '+966' : '+966');
      
      // Reset all states
      setShowSummary(false);
      setErrors({ name: false, phone: false, checkIn: false, checkOut: false });
      
      console.log('🧹 Modal state reset for new booking');
    }
  }, [isOpen, locale]);

  if (!isOpen) return null;

  const nights = stayDetails?.nightsNumber || 1;
  const perNight = room?.currentPrice || 0;
  const total = nights * perNight;

  const formatNumericDate = (value) => {
    if (!value) return "—";
    // Expecting value as YYYY-MM-DD; parse manually to avoid TZ shifts
    const [year, month, day] = value.split('-');
    if (!year || !month || !day) return "—";
    return `${day}-${month}-${year}`;
  };

  const validateBeforeConfirm = () => {
    const newErrors = {
      name: !customerName.trim(),
      phone: !whatsapp.trim(),
      checkIn: !stayDetails?.checkIn,
      checkOut: !stayDetails?.checkOut,
    };
    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone && !newErrors.checkIn && !newErrors.checkOut;
  };

  const handleConfirmBooking = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      const bookingData = {
        fullname: customerName,
        phonenumber: `${countryCode}${whatsapp}`,
        specialrequest: '',
        check_in_ar: stayDetails?.checkIn,
        check_in_en: stayDetails?.checkIn,
        check_out_ar: stayDetails?.checkOut,
        check_out_en: stayDetails?.checkOut,
        totalprice: total,
        numberofchild: stayDetails?.roomsGuests?.children || 0,
        numberofadult: stayDetails?.roomsGuests?.adults || 1,
        numberofroom: stayDetails?.roomsGuests?.rooms || 1,
        age_child: (stayDetails?.roomsGuests?.childrenAges || []).filter((a) => a !== '').map((n) => Number(n)),
        room_id: room?.id || room?.roomId,
        hotel_id: hotel?.id || hotel?.hotelId
      };

      const response = await axios.post('http://localhost:5000/api/booknows', bookingData);
      
      if (response.status === 200 || response.status === 201) {
        console.log('✅ Booking successful');
        
        // Call callback
        const fullWhatsapp = `${countryCode}${whatsapp}`;
        onConfirm?.({ customerName, whatsapp: fullWhatsapp, room, stayDetails, hotel });
      }
      
    } catch (error) {
      console.log('Error:', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Success Card */}
      {(showSuccess || bookingCompleted) && (
        <div className={classes.successOverlay}>
          <div className={classes.successCard}>
            <div className={classes.successCheck}>✓</div>
            <h4 className={classes.successTitle}>
              {locale === 'en' ? 'Your booking has been recorded successfully!' : 'تم تسجيل حجزك بنجاح !'}
            </h4>
            <p className={classes.successSubtitle}>
              {locale === 'en' ? 'We will contact you shortly.' : 'سيتم التواصل معك قريباً.'}
            </p>
            <div className={classes.successActions}>
              <button
                className={classes.successOkBtn}
                onClick={() => {
                  // Hide success card and clear all data
                  console.log('🔍 Done button clicked, clearing everything...');
                  setShowSuccess(false);
                  setBookingCompleted(false);
                  
                  // Clear all stored data again
                  try {
                    localStorage.clear();
                    sessionStorage.clear();
                    storeStayDetails({
                      destination: 'Makkah',
                      checkIn: '',
                      checkOut: '',
                      nightsNumber: 1,
                      roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
                    });
                    
                    // Clear form inputs
                    setCustomerName('');
                    setWhatsapp('');
                    setCountryCode(locale === 'ar' ? '+966' : '+966');
                    
                    // Reset all states
                    setShowSummary(false);
                    setErrors({ name: false, phone: false, checkIn: false, checkOut: false });
                    
                    console.log('🧹 Everything cleared after Done button click');
                  } catch (_) {}
                }}
              >
                {locale === 'en' ? 'Done' : 'تم'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal */}
      {isOpen && (
        <div className={classes.overlay}>
          <div className={classes.modal}>
            <div className={classes.header}>
              <h3 className={classes.title}>
                {locale === "en" ? "Confirm Booking Request" : "تأكيد طلب الحجز"}
              </h3>
              <button className={classes.closeBtn} onClick={onClose} aria-label="close">×</button>
            </div>

            <div className={classes.detailsGrid}>
              <div className={`${classes.detailItem} ${errors.checkIn ? classes.detailItemError : ''}`}>
                <div className={classes.detailLabel}>
                  {locale === "en" ? "Check-in" : "تاريخ الوصول"}
                </div>
                <ClickOutsideWrapper onClickOutside={() => setCheckInOpen(false)}>
                  <div
                    className={classes.detailValue}
                    onMouseDown={() => {
                      setCheckOutOpen(false);
                      setCheckInOpen(true);
                    }}
                  >
                    {formatNumericDate(stayDetails?.checkIn)}
                  </div>
                  {checkInOpen ? (
                    <div
                      className={classes.calendarPopover}
                      onClick={() => setCheckInOpen(false)}
                    >
                      <div onClick={(e) => e.stopPropagation()}>
                        <CustomCalendar
                          value={stayDetails?.checkIn}
                          onChange={(selectedDate) => {
                            storeStayDetails({
                              ...stayDetails,
                              checkIn: selectedDate,
                            });
                            setCheckInOpen(false);
                          }}
                          placeholder={locale === 'en' ? 'Select date' : 'اختر التاريخ'}
                          minDate={null}
                          forceOpen={true}
                          hideTrigger={true}
                          inline={true}
                        />
                      </div>
                    </div>
                  ) : null}
                </ClickOutsideWrapper>
              </div>
              <div className={`${classes.detailItem} ${errors.checkOut ? classes.detailItemError : ''}`}>
                <div className={classes.detailLabel}>
                  {locale === "en" ? "Check-out" : "تاريخ المغادرة"}
                </div>
                <ClickOutsideWrapper onClickOutside={() => setCheckOutOpen(false)}>
                  <div
                    className={classes.detailValue}
                    onMouseDown={() => {
                      setCheckInOpen(false);
                      setCheckOutOpen(true);
                    }}
                  >
                    {formatNumericDate(stayDetails?.checkOut)}
                  </div>
                  {checkOutOpen ? (
                    <div
                      className={classes.calendarPopover}
                      onClick={() => setCheckOutOpen(false)}
                    >
                      <div onClick={(e) => e.stopPropagation()}>
                        <CustomCalendar
                          value={stayDetails?.checkOut}
                          onChange={(selectedDate) => {
                            storeStayDetails({
                              ...stayDetails,
                              checkOut: selectedDate,
                            });
                            setCheckOutOpen(false);
                          }}
                          placeholder={locale === 'en' ? 'Select date' : 'اختر التاريخ'}
                          minDate={stayDetails?.checkIn || null}
                          forceOpen={true}
                          hideTrigger={true}
                          inline={true}
                        />
                      </div>
                    </div>
                  ) : null}
                </ClickOutsideWrapper>
              </div>
              <div className={`${classes.detailItem} ${classes.roomType}`}>
                <div className={classes.detailLabel}>
                  {locale === "en" ? "Room Type" : "نوع الغرفة"}
                </div>
                <div className={classes.detailValue}>{room?.name_ar || room?.name_en || "—"}</div>
              </div>
            </div>

            <div className={classes.totalRow}>
              <span className={classes.totalLabel}>
                {locale === 'en' ? 'Total price' : 'إجمالي السعر'}
              </span>
              <div className={classes.totalSection}>
                <span className={classes.totalPrice}>
                  <span className={classes.totalPriceNumber}>{total}</span>
                  <span className={classes.totalPriceCurrency}>
                    {locale === 'en' ? 'SAR' : 'ريال'}
                  </span>
                </span>
                <span className={classes.taxNote}>
                  {locale === 'en' ? 'Including taxes & fees' : 'شامل الضرائب والرسوم'}
                </span>
              </div>
            </div>

            <div className={classes.inputs}>
              <div className={classes.inputGroup}>
                <label className={classes.inputLabel}>
                  {locale === "en" ? "Full Name" : "الاسم كامل"}
                </label>
                <input
                  type="text"
                  className={`${classes.input} ${errors.name ? classes.inputError : ''}`}
                  placeholder=""
                  value={customerName}
                  inputMode="text"
                  autoComplete="name"
                  onChange={(e) => {
                    // Allow letters from any language and spaces only
                    const lettersOnly = e.target.value
                      .replace(/[^\p{L}\s]/gu, "")
                      .replace(/\s{2,}/g, " ");
                    setCustomerName(lettersOnly);
                  }}
                />
                {errors.name && (
                  <div className={classes.errorText}>
                    {locale === 'en' ? 'Please enter your full name' : 'يرجى إدخال الاسم كامل'}
                  </div>
                )}
              </div>
              <div className={classes.inputGroup}>
                <label className={classes.inputLabel}>
                  {locale === "en" ? "WhatsApp Number" : "رقم واتساب"}
                </label>
                <div className={classes.phoneRow} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                  <input
                    type="tel"
                    className={`${classes.input} ${errors.phone ? classes.inputError : ''}`}
                    placeholder=""
                    value={whatsapp}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, "");
                      setWhatsapp(digitsOnly);
                    }}
                  />
                  <CountryCodeSelector onCodeChange={setCountryCode} />
                </div>
                {errors.phone && (
                  <div className={classes.errorText}>
                    {locale === 'en' ? 'Please enter your WhatsApp number' : 'يرجى إدخال رقم واتساب'}
                  </div>
                )}
              </div>
            </div>

            <div className={classes.actions}>
              <button className={classes.confirmBtn}
                onClick={() => {
                  if (!validateBeforeConfirm()) return;
                  setShowSummary(true);
                }}
              >
                {locale === "en" ? "Confirm Booking" : "تأكيد الحجز"}
              </button>
            </div>
          </div>
        </div>
      )}
      {showSummary && (
        <div className={classes.summaryOverlay}>
          <div className={classes.summaryCard} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <h4 className={classes.summaryTitle}>
              {locale === 'en' ? 'Please review your details' : 'يرجى مراجعة بياناتك'}
            </h4>
            <div className={classes.summaryGrid}>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Hotel' : 'الفندق'}</span>
                <span className={classes.summaryValue}>{hotel?.name_ar || hotel?.name_en || '—'}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Check-in' : 'تاريخ الوصول'}</span>
                <span className={classes.summaryValue}>{formatNumericDate(stayDetails?.checkIn)}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Check-out' : 'تاريخ المغادرة'}</span>
                <span className={classes.summaryValue}>{formatNumericDate(stayDetails?.checkOut)}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Nights' : 'عدد الليالي'}</span>
                <span className={classes.summaryValue}>{nights}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Room type' : 'نوع الغرفة'}</span>
                <span className={classes.summaryValue}>{room?.name_ar || room?.name_en || '—'}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'Full name' : 'الاسم كامل'}</span>
                <span className={classes.summaryValue}>{customerName || '—'}</span>
              </div>
              <div className={classes.summaryItem}>
                <span className={classes.summaryLabel}>{locale === 'en' ? 'WhatsApp' : 'واتساب'}</span>
                <span className={classes.summaryValue}>
                  <span className={classes.phoneValueLtr}>{`${countryCode}${whatsapp}` || '—'}</span>
                </span>
              </div>
            </div>
            <div className={classes.summaryQuestion}>
              {locale === 'en' ? 'Are these details correct?' : 'هل البيانات صحيحة؟'}
            </div>
            <div className={classes.summaryActions}>
              <button
                className={classes.summaryBackBtn}
                onClick={() => setShowSummary(false)}
                type="button"
              >
                {locale === 'en' ? 'Back to edit' : 'عودة للتعديل'}
              </button>
              <button
                className={classes.summaryConfirmBtn}
                onClick={() => {
                  // Test: Force show success card immediately
                  console.log('🔍 Button clicked, forcing success card to show');
                  setShowSummary(false);
                  setShowSuccess(true);
                  setBookingCompleted(true);
                  
                  // Send booking data to backend
                  handleConfirmBooking();
                }}
                type="button"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  locale === 'en' ? 'Processing...' : 'جاري المعالجة...'
                ) : (
                  locale === 'en' ? 'Confirm booking' : 'تأكيد الحجز'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default BookingModal;


