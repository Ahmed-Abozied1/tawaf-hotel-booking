// بيانات الغرف للفنادق
export const roomsData = {
  // فندق فوكو
  "voco-hotel": [
    {
      id: "voco-standard",
      name_ar: "غرفة قياسية",
      name_en: "Standard Room",
      description_ar: "غرفة قياسية مريحة مع إطلالة على المدينة",
      description_en: "Comfortable standard room with city view",
      price: 175,
      originalPrice: 185,
      capacity: 2,
      size: "25",
      amenities: ["wifi", "ac", "tv", "minibar", "room_service"],
      images: ["/images/hotel-image-1.jpeg", "/images/hotel-image-2.jpeg"]
    },
    {
      id: "voco-deluxe",
      name_ar: "غرفة ديلوكس",
      name_en: "Deluxe Room",
      description_ar: "غرفة ديلوكس فاخرة مع إطلالة على المسجد الحرام",
      description_en: "Luxury deluxe room with Holy Mosque view",
      price: 220,
      originalPrice: 240,
      capacity: 3,
      size: "35",
      amenities: ["wifi", "ac", "tv", "minibar", "room_service", "balcony"],
      images: ["/images/hotel-image-3.jpeg", "/images/hotel-image-4.jpeg"]
    }
  ],
  
  // فندق العنوان جبل عمر
  "address-hotel": [
    {
      id: "address-suite",
      name_ar: "جناح فاخر",
      name_en: "Luxury Suite",
      description_ar: "جناح فاخر مع إطلالة رائعة على المسجد الحرام",
      description_en: "Luxury suite with stunning Holy Mosque view",
      price: 700,
      originalPrice: 850,
      capacity: 4,
      size: "60",
      amenities: ["wifi", "ac", "tv", "minibar", "room_service", "balcony", "spa_access"],
      images: ["/images/address.jpg", "/images/hotel-image-5.jpeg"]
    },
    {
      id: "address-deluxe",
      name_ar: "غرفة ديلوكس",
      name_en: "Deluxe Room",
      description_ar: "غرفة ديلوكس أنيقة مع إطلالة على جبل عمر",
      description_en: "Elegant deluxe room with Jabal Omar view",
      price: 550,
      originalPrice: 650,
      capacity: 3,
      size: "45",
      amenities: ["wifi", "ac", "tv", "minibar", "room_service", "balcony"],
      images: ["/images/hotel-image-1.jpeg", "/images/hotel-image-2.jpeg"]
    }
  ],
  
  // فندق هوليداي إن
  "holiday-hotel": [
    {
      id: "holiday-standard",
      name_ar: "غرفة قياسية",
      name_en: "Standard Room",
      description_ar: "غرفة قياسية مريحة مع إطلالة على المدينة",
      description_en: "Comfortable standard room with city view",
      price: 155,
      originalPrice: 165,
      capacity: 2,
      size: "28",
      amenities: ["wifi", "ac", "tv", "minibar"],
      images: ["/images/holiday.jpg", "/images/hotel-image-3.jpeg"]
    },
    {
      id: "holiday-family",
      name_ar: "غرفة عائلية",
      name_en: "Family Room",
      description_ar: "غرفة عائلية واسعة مناسبة للعائلات",
      description_en: "Spacious family room suitable for families",
      price: 200,
      originalPrice: 220,
      capacity: 4,
      size: "40",
      amenities: ["wifi", "ac", "tv", "minibar", "room_service"],
      images: ["/images/hotel-image-4.jpeg", "/images/hotel-image-5.jpeg"]
    }
  ]
};

// دالة للحصول على غرف فندق معين
export const getRoomsByHotelId = (hotelId) => {
  return roomsData[hotelId] || [];
};

// دالة للحصول على غرفة معينة
export const getRoomById = (hotelId, roomId) => {
  const hotelRooms = roomsData[hotelId];
  if (!hotelRooms) return null;
  
  return hotelRooms.find(room => room.id === roomId);
};

export default roomsData;
