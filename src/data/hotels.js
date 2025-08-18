// بيانات الفنادق الثابتة
export const hotelsData = [
  // فنادق مكة
  {
    id: 1,
    name_ar: "فندق فوكو مكة",
    name_en: "Voco Hotel Makkah",
    location_ar: "شارع إبراهيم الخليل",
    location_en: "Ibrahim Al Khalil Street",
    city: "Makkah",
    starsNumber: 5,
    originalPrice: 185,
    currentPrice: 175,
    image: "/images/voco.webp",
    lat: 21.4225,
    lng: 39.8262,
    description_ar: "فندق فوكو مكة يقع على بعد 1500 متر من المسجد الحرام تحديدا شارع ابراهيم الخليل يصنف الفندق 5 نجوم ويوفر خدمة النقل المجانى للحرم",
    description_en: "Voco Hotel Makkah is located 1500 meters from the Holy Mosque, specifically on Ibrahim Al Khalil Street. The hotel is classified as 5 stars and provides free transportation service to the Haram.",
    amenities: ["wifi", "pool", "parking", "restaurant", "gym", "room_service", "haram_shuttle"]
  },
  {
    id: 2,
    name_ar: "فندق ميدان",
    name_en: "Maidan Hotel",
    location_ar: "العزيزية",
    location_en: "Al Aziziyyah",
    city: "Makkah",
    starsNumber: 4,
    originalPrice: 230,
    currentPrice: 190,
    image: "/images/hotel-image-2.jpeg",
    lat: 21.4200,
    lng: 39.8300,
    description_ar: "فندق ميدان يقع في منطقة العزيزية ويوفر إقامة مريحة للزوار",
    description_en: "Maidan Hotel is located in Al Aziziyyah area and provides comfortable accommodation for visitors",
    amenities: ["wifi", "parking", "restaurant", "room_service", "haram_shuttle"]
  },
  {
    id: 3,
    name_ar: "فندق النزهة بلس",
    name_en: "Al Nozha Plus Hotel",
    location_ar: "شارع النزهة",
    location_en: "Al Nozha Street",
    city: "Makkah",
    starsNumber: 3,
    originalPrice: 80,
    currentPrice: 70,
    image: "/images/hotel-image-1.jpeg",
    lat: 21.4180,
    lng: 39.8280,
    description_ar: "فندق النزهة بلس يوفر إقامة اقتصادية في قلب مكة المكرمة",
    description_en: "Al Nozha Plus Hotel provides economical accommodation in the heart of Makkah",
    amenities: ["wifi", "parking", "haram_shuttle"]
  },
  {
    id: 4,
    name_ar: "فندق إيلاف أجياد",
    name_en: "Elaf Ajyad Hotel",
    location_ar: "أجياد",
    location_en: "Ajyad",
    city: "Makkah",
    starsNumber: 4,
    originalPrice: 280,
    currentPrice: 260,
    image: "/images/holiday.jpg",
    lat: 21.4250,
    lng: 39.8250,
    description_ar: "فندق إيلاف أجياد يقع في منطقة أجياد التاريخية",
    description_en: "Elaf Ajyad Hotel is located in the historic Ajyad area",
    amenities: ["wifi", "pool", "parking", "restaurant", "gym", "haram_shuttle"]
  },
  // فنادق المدينة
  {
    id: 5,
    name_ar: "فندق أنوار المدينة",
    name_en: "Anwar Al Madinah Hotel",
    location_ar: "وسط المدينة",
    location_en: "City Center",
    city: "Madinah",
    starsNumber: 5,
    originalPrice: 220,
    currentPrice: 195,
    image: "/images/anwar-elmadinah.jpg",
    lat: 24.4672,
    lng: 39.6112,
    description_ar: "فندق أنوار المدينة يوفر إقامة فاخرة في قلب المدينة المنورة",
    description_en: "Anwar Al Madinah Hotel provides luxury accommodation in the heart of Madinah",
    amenities: ["wifi", "pool", "parking", "restaurant", "gym", "room_service", "haram_shuttle"]
  },
  {
    id: 6,
    name_ar: "فندق دار التقوى",
    name_en: "Dar Al Taqwa Hotel",
    location_ar: "المنطقة المركزية",
    location_en: "Central Area",
    city: "Madinah",
    starsNumber: 4,
    originalPrice: 180,
    currentPrice: 160,
    image: "/images/Dar-Eltaqwa.webp",
    lat: 24.4650,
    lng: 39.6100,
    description_ar: "فندق دار التقوى يقع في المنطقة المركزية من المدينة المنورة",
    description_en: "Dar Al Taqwa Hotel is located in the central area of Madinah",
    amenities: ["wifi", "parking", "restaurant", "room_service", "haram_shuttle"]
  },
  {
    id: 7,
    name_ar: "فندق المدينة بلازا",
    name_en: "Madinah Plaza Hotel",
    location_ar: "قريب من الحرم",
    location_en: "Near Haram",
    city: "Madinah",
    starsNumber: 3,
    originalPrice: 120,
    currentPrice: 100,
    image: "/images/Blaza.webp",
    lat: 24.4680,
    lng: 39.6120,
    description_ar: "فندق المدينة بلازا يقع قريباً من المسجد النبوي الشريف",
    description_en: "Madinah Plaza Hotel is located near the Prophet's Mosque",
    amenities: ["wifi", "parking", "haram_shuttle"]
  },
  {
    id: 8,
    name_ar: "فندق النور المدني",
    name_en: "Al Noor Madani Hotel",
    location_ar: "شارع قباء",
    location_en: "Quba Street",
    city: "Madinah",
    starsNumber: 4,
    originalPrice: 200,
    currentPrice: 180,
    image: "/images/maddinha.webp",
    lat: 24.4700,
    lng: 39.6080,
    description_ar: "فندق النور المدني يقع على شارع قباء التاريخي",
    description_en: "Al Noor Madani Hotel is located on the historic Quba Street",
    amenities: ["wifi", "pool", "parking", "restaurant", "gym", "room_service", "haram_shuttle"]
  }
];

// دالة للحصول على فندق بالـ ID
export const getHotelById = (id) => {
  console.log("=== getHotelById DEBUG ===");
  console.log("Searching for hotel with ID:", id);
  console.log("Type of ID:", typeof id);
  console.log("Available IDs:", hotelsData.map(hotel => hotel.id));
  
  // Ensure id is a number
  const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
  console.log("Converted numeric ID:", numericId);
  
  if (isNaN(numericId)) {
    console.error("Invalid ID provided:", id);
    return null;
  }
  
  const hotel = hotelsData.find(hotel => hotel.id === numericId);
  console.log("Hotel found:", hotel);
  
  return hotel;
};

// دالة للحصول على الفنادق حسب المدينة
export const getHotelsByCity = (city) => {
  return hotelsData.filter(hotel => hotel.city === city);
};

// دالة للحصول على الفنادق حسب التقييم
export const getHotelsByRating = (minRating) => {
  return hotelsData.filter(hotel => hotel.starsNumber >= minRating);
};

// دالة للحصول على الفنادق حسب نطاق السعر
export const getHotelsByPriceRange = (minPrice, maxPrice) => {
  return hotelsData.filter(hotel => 
    hotel.currentPrice >= minPrice && hotel.currentPrice <= maxPrice
  );
};

// دالة للحصول على الفنادق حسب وسائل الراحة
export const getHotelsByAmenities = (requiredAmenities) => {
  return hotelsData.filter(hotel => 
    requiredAmenities.every(amenity => hotel.amenities.includes(amenity))
  );
};

// دالة شاملة للفلترة
export const filterHotels = (filters = {}) => {
  const { 
    minPrice = 0, 
    maxPrice = 999999, 
    rating = 1, 
    amenities = [], 
    destination 
  } = filters;
  
  const filtered = hotelsData.filter(hotel => {
    // فلتر المدينة
    if (destination && hotel.city !== destination) {
      return false;
    }
    
    // فلتر السعر
    if (hotel.currentPrice < minPrice || hotel.currentPrice > maxPrice) {
      return false;
    }
    
    // فلتر التقييم
    if (hotel.starsNumber < rating) {
      return false;
    }
    
    // فلتر وسائل الراحة (تم إيقافه مؤقتاً)
    // if (amenities && amenities.length > 0) {
    //   const hasAllAmenities = amenities.every(amenity => 
    //     hotel.amenities.includes(amenity)
    //   );
    //   if (!hasAllAmenities) {
    //     return false;
    //   }
    // }
    
    return true;
  });
  
  return filtered;
};

export default hotelsData;