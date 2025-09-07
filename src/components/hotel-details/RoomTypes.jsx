"use client";
import classes from "./RoomTypes.module.css";
import RoomCard from "./RoomCard";

function RoomTypes({ hotel }) {

  if (!hotel) {
    return (
      <div className={classes.main}>
        <div className={classes.container}>
          <p>Loading room types...</p>
        </div>
      </div>
    );
  }

  // Use rooms from database if available, otherwise fallback to standardized types
  let roomTypes = [];
  
  if (hotel.rooms && Array.isArray(hotel.rooms) && hotel.rooms.length > 0) {
    // Use rooms from database
    roomTypes = hotel.rooms.map((room, index) => {
      const adults = Number(room?.capacity?.adults ?? room?.adults ?? 0) || 0;
      const children = Number(room?.capacity?.children ?? room?.children ?? 0) || 0;
      const capacityTotal = adults + children;
      const current = (typeof room?.discountedPrice === 'number')
        ? room.discountedPrice
        : (typeof room?.originalPrice === 'number' ? room.originalPrice : 0);
      const original = (typeof room?.originalPrice === 'number') ? room.originalPrice : current;
      return {
        id: room.id || index + 1,
        name_ar: room.name_ar || `غرفة ${index + 1}`,
        name_en: room.name_en || `Room ${index + 1}`,
        description_ar: room.description_ar || "غرفة مريحة ومجهزة بجميع المرافق",
        description_en: room.description_en || "Comfortable room equipped with all amenities",
        currentPrice: current,
        originalPrice: original,
        capacity: capacityTotal,
        size: room.size || "25",
        amenities: Array.isArray(room.amenities) ? room.amenities : [],
        images: Array.isArray(room.images) ? room.images : []
      };
    });
  } else {
    // Fallback to standardized room types
    roomTypes = [
      {
        id: 1,
        name_ar: "غرفة ثنائية",
        name_en: "Double Room",
        description_ar: "غرفة مريحة مع سريرين مفردين أو سرير مزدوج، مثالية لشخصين",
        description_en: "Comfortable room with two single beds or one double bed, perfect for two persons",
        currentPrice: hotel.discountedPrice || hotel.originalPrice || 0,
        originalPrice: hotel.originalPrice || 0,
        capacity: 2,
        size: "25",
        amenities: (hotel.amenities || []).slice(0, 4),
        images: ["/images/hotel-image-1.jpeg"]
      },
      {
        id: 2,
        name_ar: "غرفة ثلاثية",
        name_en: "Triple Room",
        description_ar: "غرفة واسعة مع ثلاثة أسرّة مفردة، مناسبة لثلاثة أشخاص",
        description_en: "Spacious room with three single beds, suitable for three persons",
        currentPrice: (hotel.discountedPrice || hotel.originalPrice || 0) + 50,
        originalPrice: (hotel.originalPrice || 0) + 100,
        capacity: 3,
        size: "35",
        amenities: (hotel.amenities || []).slice(0, 5),
        images: ["/images/hotel-image-2.jpeg"]
      },
      {
        id: 3,
        name_ar: "غرفة رباعية",
        name_en: "Quadruple Room",
        description_ar: "غرفة كبيرة مع أربعة أسرّة مفردة، مثالية للعائلات",
        description_en: "Large room with four single beds, perfect for families",
        currentPrice: (hotel.discountedPrice || hotel.originalPrice || 0) + 150,
        originalPrice: (hotel.originalPrice || 0) + 200,
        capacity: 4,
        size: "50",
        amenities: hotel.amenities || [],
        images: ["/images/hotel-image-3.jpeg"]
      }
    ];
  }

  return (
    <div className={classes.main}>
      <div className={classes.container}>
        <div className={classes.roomGrid}>
          {roomTypes.map((room) => (
            <RoomCard key={room.id} room={room} hotel={hotel} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoomTypes; 