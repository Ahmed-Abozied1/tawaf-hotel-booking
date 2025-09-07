// بيانات المراجعات للفنادق
export const reviewsData = {
  // فندق فوكو
  "voco-hotel": [
    {
      id: "voco-review-1",
      customerName: "أحمد محمد",
      customerNameEn: "Ahmed Mohamed",
      rating: 5,
      comment_ar: "فندق ممتاز وموقع استراتيجي قريب من الحرم",
      comment_en: "Excellent hotel with strategic location close to the Haram",
      date: "2024-01-15",
      helpful: 12
    },
    {
      id: "voco-review-2",
      customerName: "فاطمة علي",
      customerNameEn: "Fatima Ali",
      rating: 4,
      comment_ar: "خدمة جيدة وغرف نظيفة، أنصح به",
      comment_en: "Good service and clean rooms, I recommend it",
      date: "2024-01-10",
      helpful: 8
    },
    {
      id: "voco-review-3",
      customerName: "محمد عبدالله",
      customerNameEn: "Mohamed Abdullah",
      rating: 5,
      comment_ar: "أفضل فندق في مكة، موقع ممتاز وخدمة فاخرة",
      comment_en: "Best hotel in Makkah, excellent location and luxury service",
      date: "2024-01-05",
      helpful: 15
    }
  ],
  
  // فندق العنوان جبل عمر
  "address-hotel": [
    {
      id: "address-review-1",
      customerName: "عبدالرحمن السعد",
      customerNameEn: "Abdulrahman Al Saad",
      rating: 5,
      comment_ar: "فندق فاخر بامتياز، إطلالة رائعة على المسجد الحرام",
      comment_en: "Luxury hotel par excellence, stunning view of the Holy Mosque",
      date: "2024-01-20",
      helpful: 20
    },
    {
      id: "address-review-2",
      customerName: "نورا القحطاني",
      customerNameEn: "Nora Al Qahtani",
      rating: 5,
      comment_ar: "تجربة لا تُنسى، خدمة خمس نجوم حقيقية",
      comment_en: "Unforgettable experience, true five-star service",
      date: "2024-01-18",
      helpful: 18
    },
    {
      id: "address-review-3",
      customerName: "خالد المطيري",
      customerNameEn: "Khalid Al Mutairi",
      rating: 4,
      comment_ar: "فندق جميل وموقع ممتاز، أنصح به للمسافرين",
      comment_en: "Beautiful hotel with excellent location, I recommend it for travelers",
      date: "2024-01-12",
      helpful: 14
    }
  ],
  
  // فندق هوليداي إن
  "holiday-hotel": [
    {
      id: "holiday-review-1",
      customerName: "سارة أحمد",
      customerNameEn: "Sara Ahmed",
      rating: 4,
      comment_ar: "فندق مريح وسعر مناسب، موقع جيد",
      comment_en: "Comfortable hotel with reasonable price, good location",
      date: "2024-01-16",
      helpful: 10
    },
    {
      id: "holiday-review-2",
      customerName: "علي الحسيني",
      customerNameEn: "Ali Al Husseini",
      rating: 4,
      comment_ar: "خدمة جيدة وغرف نظيفة، أنصح به للعائلات",
      comment_en: "Good service and clean rooms, I recommend it for families",
      date: "2024-01-14",
      helpful: 9
    },
    {
      id: "holiday-review-3",
      customerName: "مريم العتيبي",
      customerNameEn: "Mariam Al Otaibi",
      rating: 5,
      comment_ar: "فندق ممتاز، موظفين ودودين وخدمة سريعة",
      comment_en: "Excellent hotel, friendly staff and fast service",
      date: "2024-01-08",
      helpful: 12
    }
  ]
};

// دالة للحصول على مراجعات فندق معين
export const getReviewsByHotelId = (hotelId) => {
  return reviewsData[hotelId] || [];
};

// دالة للحصول على متوسط التقييم لفندق معين
export const getAverageRating = (hotelId) => {
  const reviews = reviewsData[hotelId];
  if (!reviews || reviews.length === 0) return 0;
  
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((totalRating / reviews.length) * 10) / 10;
};

// دالة للحصول على عدد المراجعات لفندق معين
export const getReviewsCount = (hotelId) => {
  const reviews = reviewsData[hotelId];
  return reviews ? reviews.length : 0;
};

export default reviewsData;
