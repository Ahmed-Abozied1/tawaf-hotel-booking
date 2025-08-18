"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import classes from "./ReviewForm.module.css";
import Rating from "@/components/general/Rating";

function ReviewForm({ hotel, onSubmit }) {
  const locale = useLocale();
  const [formData, setFormData] = useState({
    rating: 0,
    comment: "",
    name: "",
    email: ""
  });
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      alert(locale === "en" ? "Please select a rating" : "يرجى اختيار تقييم");
      return;
    }
    
    onSubmit({
      ...formData,
      hotelId: hotel.id,
      date: new Date().toISOString().split('T')[0]
    });
    
    // Reset form
    setFormData({
      rating: 0,
      comment: "",
      name: "",
      email: ""
    });
    setIsFormOpen(false);
  };

  if (!isFormOpen) {
    return (
      <div className={classes.formToggle}>
        <button 
          className={classes.toggleButton}
          onClick={() => setIsFormOpen(true)}
        >
          {locale === "en" ? "Write a Review" : "اكتب تقييم"}
        </button>
      </div>
    );
  }

  return (
    <div className={classes.main}>
      <div className={classes.formHeader}>
        <h3 className={classes.formTitle}>
          {locale === "en" ? "Write a Review" : "اكتب تقييم"}
        </h3>
        <button 
          className={classes.closeButton}
          onClick={() => setIsFormOpen(false)}
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className={classes.form}>
        {/* Rating Selection */}
        <div className={classes.ratingSection}>
          <label className={classes.label}>
            {locale === "en" ? "Your Rating" : "تقييمك"}
          </label>
          <div className={classes.ratingContainer}>
            <Rating 
              rating={formData.rating} 
              onRatingChange={handleRatingChange}
              interactive={true}
            />
            <span className={classes.ratingText}>
              {formData.rating > 0 && (
                locale === "en" 
                  ? `${formData.rating} out of 5 stars`
                  : `${formData.rating} من 5 نجوم`
              )}
            </span>
          </div>
        </div>

        {/* Comment */}
        <div className={classes.inputGroup}>
          <label htmlFor="comment" className={classes.label}>
            {locale === "en" ? "Your Review" : "تقييمك"}
          </label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleInputChange}
            className={classes.textarea}
            placeholder={locale === "en" 
              ? "Share your experience with this hotel..." 
              : "شارك تجربتك مع هذا الفندق..."
            }
            rows={4}
            required
          />
        </div>

        {/* Name */}
        <div className={classes.inputGroup}>
          <label htmlFor="name" className={classes.label}>
            {locale === "en" ? "Your Name" : "اسمك"}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={classes.input}
            placeholder={locale === "en" ? "Enter your name" : "أدخل اسمك"}
            required
          />
        </div>

        {/* Email */}
        <div className={classes.inputGroup}>
          <label htmlFor="email" className={classes.label}>
            {locale === "en" ? "Your Email" : "بريدك الإلكتروني"}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={classes.input}
            placeholder={locale === "en" ? "Enter your email" : "أدخل بريدك الإلكتروني"}
            required
          />
        </div>

        {/* Submit Button */}
        <div className={classes.buttonGroup}>
          <button 
            type="button" 
            className={classes.cancelButton}
            onClick={() => setIsFormOpen(false)}
          >
            {locale === "en" ? "Cancel" : "إلغاء"}
          </button>
          <button type="submit" className={classes.submitButton}>
            {locale === "en" ? "Submit Review" : "إرسال التقييم"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReviewForm;
