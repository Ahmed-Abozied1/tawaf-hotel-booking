const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

const Hotel = require('../models/Hotel');
const RamadanOffer = require('../models/RamadanOffer');
const Amenity = require('../models/Amenity');
const HotelSection = require('../models/HotelSection');
const Review = require('../models/Review');
const Terms = require('../models/Terms');

// Sample Amenities Data
const amenitiesData = [
  // Hotel Amenities
  { id: 'wifi', name_en: 'Free WiFi', name_ar: 'واي فاي مجاني', category: 'hotel', icon: 'wifi', isPopular: true, sortOrder: 1 },
  { id: 'parking', name_en: 'Free Parking', name_ar: 'مواقف مجانية', category: 'hotel', icon: 'parking', isPopular: true, sortOrder: 2 },
  { id: 'ac', name_en: 'Air Conditioning', name_ar: 'تكييف هواء', category: 'room', icon: 'ac', isPopular: true, sortOrder: 3 },
  { id: 'elevator', name_en: 'Elevator', name_ar: 'مصعد', category: 'hotel', icon: 'elevator', isPopular: true, sortOrder: 4 },
  { id: 'restaurant', name_en: 'Restaurant', name_ar: 'مطعم', category: 'dining', icon: 'restaurant', isPopular: true, sortOrder: 5 },
  
  // Room Amenities
  { id: 'tv', name_en: 'TV', name_ar: 'تلفزيون', category: 'room', icon: 'tv', isPopular: true, sortOrder: 6 },
  { id: 'minibar', name_en: 'Minibar', name_ar: 'ثلاجة صغيرة', category: 'room', icon: 'minibar', sortOrder: 7 },
  { id: 'safe', name_en: 'Safe', name_ar: 'خزنة', category: 'room', icon: 'safe', sortOrder: 8 },
  { id: 'balcony', name_en: 'Balcony', name_ar: 'شرفة', category: 'room', icon: 'balcony', sortOrder: 9 },
  { id: 'bathtub', name_en: 'Bathtub', name_ar: 'حوض استحمام', category: 'room', icon: 'bathtub', sortOrder: 10 },
  
  // Services
  { id: 'roomservice', name_en: '24/7 Room Service', name_ar: 'خدمة الغرف 24/7', category: 'service', icon: 'room-service', sortOrder: 11 },
  { id: 'laundry', name_en: 'Laundry Service', name_ar: 'خدمة الغسيل', category: 'service', icon: 'laundry', sortOrder: 12 },
  { id: 'concierge', name_en: 'Concierge', name_ar: 'خدمة الاستقبال', category: 'service', icon: 'concierge', sortOrder: 13 },
  { id: 'shuttle', name_en: 'Shuttle Service', name_ar: 'خدمة النقل', category: 'transport', icon: 'shuttle', sortOrder: 14 },
  
  // Facilities
  { id: 'gym', name_en: 'Fitness Center', name_ar: 'مركز لياقة بدنية', category: 'wellness', icon: 'gym', sortOrder: 15 },
  { id: 'spa', name_en: 'Spa', name_ar: 'سبا', category: 'wellness', icon: 'spa', sortOrder: 16 },
  { id: 'pool', name_en: 'Swimming Pool', name_ar: 'مسبح', category: 'facility', icon: 'pool', sortOrder: 17 },
  { id: 'business', name_en: 'Business Center', name_ar: 'مركز أعمال', category: 'business', icon: 'business', sortOrder: 18 }
];

// ========================================
// 🏨 MAKKAH HOTELS - فنادق مكة المكرمة
// ========================================
const makkahHotelsData = [
  {
    id: 'voco-hotel',
    name_en: 'Voco Hotel Makkah',
    name_ar: 'فندق فوكو مكة',
    description_en: 'voco™ Makkah by IHG is located in the heart of Makkah, on Ibrahim Al Khalil Street in the Misfalah area, less than one kilometer away from the Holy Mosque.',
    description_ar: "يقع فندق voco™ Makkah by IHG في قلب مكة المكرمة، على شارع إبراهيم الخليل في منطقة المصفّى، ويبعد أقل من كيلومتر واحد عن الحرم المكي الشريف",
    city: 'makkah',
    address_en: 'Makkah, Misfalah District, Ibrahim Al Khalil Street',
    address_ar: 'مكة المكرمة، حي المسفلة، شارع إبراهيم الخليل',
    location: { latitude: 21.4188, longitude: 39.8262 },
    distanceFromHaram: 1400,
    rating: 4.8,
    reviewsCount: 2456,
    stars: 5,
    images: ['/images/voco2.jpeg', '/voco3.jpeg', '/voco4.jpeg','/voco5.jpeg'],
    mainImage: '/images/voco1.jpeg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'roomservice', 'concierge', 'shuttle'],
    priceRange: { min: 800, max: 2500 },
    isActive: true,
    isFeatured: true,
    checkInTime: '15:00',
    checkOutTime: '12:00',
    policies_en: 'Check-in: 3:00 PM, Check-out: 12:00 PM. Cancellation free up to 24 hours before arrival.',
    policies_ar: 'تسجيل الوصول: 3:00 مساءً، تسجيل المغادرة: 12:00 ظهراً. إلغاء مجاني حتى 24 ساعة قبل الوصول.',
    rooms: [
      {
        id: '1',
        name_en: 'Deluxe Room',
        name_ar: 'غرفة ديلوكس',
        description_en: 'Spacious room with modern amenities and Haram view',
        description_ar: 'غرفة واسعة مع وسائل راحة حديثة وإطلالة على الحرم',
        price: 800,
        originalPrice: 1000,
        discount: 20,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'minibar', 'safe'],
        images: ['/images/rooms/deluxe-room-1.jpg'],
        isAvailable: true
      },
      {
        id: '2',
        name_en: 'Royal Suite',
        name_ar: 'جناح ملكي',
        description_en: 'Luxurious suite with panoramic Haram view and premium services',
        description_ar: 'جناح فاخر مع إطلالة بانورامية على الحرم وخدمات مميزة',
        price: 2500,
        capacity: { adults: 4, children: 2 },
        amenities: ['ac', 'tv', 'minibar', 'safe', 'balcony', 'bathtub'],
        images: ['/images/rooms/royal-suite-1.jpg'],
        isAvailable: true
      }
    ]
  },
  {
    id: 'holiday-hotel',
    name_en: 'Holiday Hotel Makkah',
    name_ar: 'فندق هوليداي مكة',
    description_en: 'Modern hotel offering comfortable accommodation with easy access to the Holy Haram.',
    description_ar: 'فندق حديث يوفر إقامة مريحة مع سهولة الوصول إلى الحرم الشريف.',
    city: 'makkah',
    address_en: 'King Abdul Aziz Road, Makkah',
    address_ar: 'طريق الملك عبد العزيز، مكة المكرمة',
    location: { latitude: 21.4201, longitude: 39.8282 },
    distanceFromHaram: 300,
    rating: 4.5,
    reviewsCount: 1834,
    stars: 4,
    images: ['/images/hotels/hilton-makkah-1.jpg', '/images/hotels/hilton-makkah-2.jpg'],
    mainImage: '/images/hotels/hilton-makkah-main.jpg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'gym', 'business'],
    priceRange: { min: 400, max: 1200 },
    isActive: true,
    isFeatured: true,
    rooms: [
      {
        id: '1',
        name_en: 'Standard Room',
        name_ar: 'غرفة عادية',
        description_en: 'Comfortable room with city view',
        description_ar: 'غرفة مريحة مع إطلالة على المدينة',
        price: 400,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'safe'],
        images: ['/images/rooms/standard-room-1.jpg'],
        isAvailable: true
      },
      {
        id: '2',
        name_en: 'Superior Room',
        name_ar: 'غرفة مميزة',
        description_en: 'Upgraded room with better amenities and view',
        description_ar: 'غرفة محسنة مع وسائل راحة أفضل وإطلالة أجمل',
        price: 600,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'safe', 'minibar'],
        images: ['/images/rooms/superior-room-1.jpg'],
        isAvailable: true
      }
    ]
  },
  {
    id: 'address-hotel',
    name_en: 'Address Hotel Makkah',
    name_ar: 'فندق أدرس مكة',
    description_en: 'Premium hotel with excellent facilities and prime location near the Holy Mosque.',
    description_ar: 'فندق مميز بمرافق ممتازة وموقع رئيسي بالقرب من المسجد الحرام.',
    city: 'makkah',
    address_en: 'Jabal Omar Development, Makkah',
    address_ar: 'تطوير جبل عمر، مكة المكرمة',
    location: { latitude: 21.4225, longitude: 39.8267 },
    distanceFromHaram: 250,
    rating: 4.6,
    reviewsCount: 1567,
    stars: 5,
    images: ['/images/hotels/marriott-makkah-1.jpg'],
    mainImage: '/images/hotels/marriott-makkah-main.jpg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'spa', 'gym'],
    priceRange: { min: 600, max: 1800 },
    isActive: true,
    isFeatured: true,
    rooms: [
      {
        id: '1',
        name_en: 'Executive Room',
        name_ar: 'غرفة تنفيذية',
        description_en: 'Elegant room with premium amenities',
        description_ar: 'غرفة أنيقة مع وسائل راحة مميزة',
        price: 600,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'minibar', 'safe'],
        images: ['/images/rooms/executive-room-1.jpg'],
        isAvailable: true
      },
      {
        id: '2',
        name_en: 'Deluxe Suite',
        name_ar: 'جناح ديلوكس',
        description_en: 'Spacious suite with luxury amenities and city view',
        description_ar: 'جناح واسع مع وسائل راحة فاخرة وإطلالة على المدينة',
        price: 1200,
        capacity: { adults: 3, children: 2 },
        amenities: ['ac', 'tv', 'minibar', 'safe', 'balcony', 'bathtub'],
        images: ['/images/rooms/deluxe-suite-1.jpg'],
        isAvailable: true
      }
    ]
  }
];

// ========================================
// 🏨 MADINAH HOTELS - فنادق المدينة المنورة
// ========================================
const madinahHotelsData = [
  {
    id: 'HTL004',
    name_en: 'Madinah Oberoi Hotel',
    name_ar: 'فندق المدينة أوبروي',
    description_en: 'Luxury hotel with exceptional service and close proximity to the Prophet\'s Mosque.',
    description_ar: 'فندق فاخر بخدمة استثنائية وقرب من المسجد النبوي الشريف.',
    city: 'madinah',
    address_en: 'Prince Abdul Majeed Street, Madinah',
    address_ar: 'شارع الأمير عبد المجيد، المدينة المنورة',
    location: { latitude: 24.4672, longitude: 39.6142 },
    distanceFromHaram: 150,
    rating: 4.7,
    reviewsCount: 1923,
    stars: 5,
    images: ['/images/hotels/oberoi-madinah-1.jpg', '/images/hotels/oberoi-madinah-2.jpg'],
    mainImage: '/images/hotels/oberoi-madinah-main.jpg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'spa', 'concierge', 'shuttle'],
    priceRange: { min: 700, max: 2200 },
    isActive: true,
    isFeatured: true,
    rooms: [
      {
        id: '1',
        name_en: 'Premier Room',
        name_ar: 'غرفة بريمير',
        description_en: 'Luxurious room with mosque view',
        description_ar: 'غرفة فاخرة مع إطلالة على المسجد',
        price: 700,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'minibar', 'safe', 'balcony'],
        images: ['/images/rooms/premier-room-1.jpg'],
        isAvailable: true
      }
    ]
  },
  {
    id: 'HTL005',
    name_en: 'Madinah Movenpick Hotel',
    name_ar: 'فندق المدينة موفنبيك',
    description_en: 'Contemporary hotel offering modern comfort with traditional hospitality.',
    description_ar: 'فندق عصري يوفر الراحة الحديثة مع الضيافة التقليدية.',
    city: 'madinah',
    address_en: 'Al Haram Road, Madinah',
    address_ar: 'طريق الحرم، المدينة المنورة',
    location: { latitude: 24.4689, longitude: 39.6156 },
    distanceFromHaram: 200,
    rating: 4.4,
    reviewsCount: 1456,
    stars: 4,
    images: ['/images/hotels/movenpick-madinah-1.jpg'],
    mainImage: '/images/hotels/movenpick-madinah-main.jpg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'gym', 'business'],
    priceRange: { min: 450, max: 1100 },
    isActive: true,
    isFeatured: true,
    rooms: [
      {
        id: '1',
        name_en: 'Superior Room',
        name_ar: 'غرفة فائقة',
        description_en: 'Comfortable room with modern amenities',
        description_ar: 'غرفة مريحة مع وسائل راحة حديثة',
        price: 450,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'safe'],
        images: ['/images/rooms/superior-room-1.jpg'],
        isAvailable: true
      }
    ]
  }
];

// Combine all hotels data
const hotelsData = [...makkahHotelsData, ...madinahHotelsData];

// Sample Ramadan Offers
const ramadanOffersData = [
  {
    id: 'RO001',
    title_en: 'Early Bird Ramadan Special',
    title_ar: 'عرض رمضان المبكر الخاص',
    description_en: 'Book early and save 30% on your Ramadan stay with complimentary Iftar.',
    description_ar: 'احجز مبكراً واحصل على خصم 30% على إقامتك في رمضان مع إفطار مجاني.',
    hotel_id: 'voco-hotel',
    originalPrice: 1000,
    offerPrice: 700,
    discount: 30,
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-04-30'),
    minStayNights: 3,
    includes: {
      en: ['Free Iftar buffet', 'Free WiFi', 'Airport shuttle', 'Late checkout'],
      ar: ['بوفيه إفطار مجاني', 'واي فاي مجاني', 'نقل من المطار', 'مغادرة متأخرة']
    },
    terms: {
      en: ['Valid for bookings made before March 1st', 'Non-refundable', 'Subject to availability'],
      ar: ['صالح للحجوزات قبل 1 مارس', 'غير قابل للاسترداد', 'حسب التوفر']
    },
    roomType: 'Deluxe Room',
    capacity: { adults: 2, children: 1 },
    images: ['/images/offers/ramadan-offer-1.jpg'],
    mainImage: '/images/offers/ramadan-offer-1-main.jpg',
    isActive: true,
    isFeatured: true,
    availableRooms: 50,
    bookedCount: 15
  },
  {
    id: 'RO002',
    title_en: 'Family Ramadan Package',
    title_ar: 'باقة رمضان العائلية',
    description_en: 'Perfect family package with spacious rooms and special amenities for children.',
    description_ar: 'باقة عائلية مثالية مع غرف واسعة ووسائل راحة خاصة للأطفال.',
    hotel_id: 'address-hotel',
    originalPrice: 800,
    offerPrice: 600,
    discount: 25,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-05-15'),
    minStayNights: 2,
    includes: {
      en: ['Family room upgrade', 'Kids activities', 'Free breakfast', 'Welcome gifts'],
      ar: ['ترقية للغرفة العائلية', 'أنشطة للأطفال', 'إفطار مجاني', 'هدايا ترحيبية']
    },
    capacity: { adults: 2, children: 2 },
    images: ['/images/offers/family-package-1.jpg'],
    mainImage: '/images/offers/family-package-main.jpg',
    isActive: true,
    isFeatured: true,
    availableRooms: 30,
    bookedCount: 8
  }
];

// Sample Reviews
const reviewsData = [
  {
    hotel_id: 'voco-hotel',
    name: 'Ahmed Al-Rashid',
    rate: 5,
    description: 'Exceptional service and perfect location. The view of Haram from our room was breathtaking. Highly recommended!',
    image: '/uploads/reviews/reviewer-1.jpg',
    isApproved: true
  },
  {
    hotel_id: 'voco-hotel',
    name: 'Fatima Khan',
    rate: 4,
    description: 'Very comfortable stay with excellent facilities. The staff was very helpful and courteous.',
    isApproved: true
  },
  {
    hotel_id: 'holiday-hotel',
    name: 'Mohammad Ibrahim',
    rate: 4,
    description: 'Good hotel with reasonable prices. Clean rooms and good location near the Haram.',
    isApproved: true
  },
  {
    hotel_id: 'address-hotel',
    name: 'Sarah Al-Zahra',
    rate: 5,
    description: 'Excellent hotel with beautiful rooms and great service. Perfect for families.',
    isApproved: true
  },
  {
    hotel_id: 'HTL004',
    name: 'Omar Al-Mahmoud',
    rate: 5,
    description: 'Amazing experience at this hotel. The proximity to the Prophet\'s Mosque is perfect.',
    isApproved: true
  }
];

// Sample Terms and Conditions
const termsData = {
  title_en: 'Terms and Conditions',
  title_ar: 'الشروط والأحكام',
  content_en: `
    Welcome to our hotel booking platform. By using our services, you agree to the following terms and conditions:
    
    1. **Booking and Cancellation**: Bookings can be cancelled up to 24 hours before check-in for free.
    2. **Payment**: Full payment is required at the time of booking.
    3. **Check-in/Check-out**: Check-in time is 3:00 PM, check-out time is 12:00 PM.
    4. **Children**: Children under 12 stay free when sharing a room with parents.
    5. **Pets**: No pets are allowed in our hotels.
    6. **Smoking**: Smoking is prohibited in all rooms and public areas.
    7. **Damages**: Guests are responsible for any damages to hotel property.
    8. **Privacy**: We respect your privacy and will not share your personal information.
    
    For any questions, please contact our customer service team.
  `,
  content_ar: `
    مرحباً بكم في منصة حجز الفنادق لدينا. باستخدام خدماتنا، فإنكم توافقون على الشروط والأحكام التالية:
    
    1. **الحجز والإلغاء**: يمكن إلغاء الحجوزات مجاناً حتى 24 ساعة قبل تسجيل الوصول.
    2. **الدفع**: مطلوب الدفع الكامل في وقت الحجز.
    3. **تسجيل الوصول/المغادرة**: وقت تسجيل الوصول هو 3:00 مساءً، وقت تسجيل المغادرة هو 12:00 ظهراً.
    4. **الأطفال**: الأطفال تحت 12 سنة يبقون مجاناً عند مشاركة غرفة مع الوالدين.
    5. **الحيوانات الأليفة**: لا يُسمح بالحيوانات الأليفة في فنادقنا.
    6. **التدخين**: التدخين ممنوع في جميع الغرف والمناطق العامة.
    7. **الأضرار**: الضيوف مسؤولون عن أي أضرار تلحق بممتلكات الفندق.
    8. **الخصوصية**: نحترم خصوصيتكم ولن نشارك معلوماتكم الشخصية.
    
    لأي أسئلة، يرجى الاتصال بفريق خدمة العملاء لدينا.
  `,
  type: 'terms',
  version: '1.0',
  effectiveDate: new Date(),
  isActive: true
};

// Seeder function
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tawaf_db');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Hotel.deleteMany({}),
      RamadanOffer.deleteMany({}),
      Amenity.deleteMany({}),
      HotelSection.deleteMany({}),
      Review.deleteMany({}),
      Terms.deleteMany({})
    ]);
    console.log('🗑️ Cleared existing data');

    // Seed Amenities
    await Amenity.insertMany(amenitiesData);
    console.log('✅ Seeded amenities');

    // Seed Hotels
    await Hotel.insertMany(hotelsData);
    console.log('✅ Seeded hotels');

    // Seed Ramadan Offers
    await RamadanOffer.insertMany(ramadanOffersData);
    console.log('✅ Seeded Ramadan offers');

    // Seed Reviews
    await Review.insertMany(reviewsData);
    console.log('✅ Seeded reviews');

    // Seed Terms
    await Terms.create(termsData);
    console.log('✅ Seeded terms and conditions');

    // Create Hotel Sections
    const makkahHotels = await Hotel.find({ city: 'makkah', isActive: true }).limit(6);
    const madinahHotels = await Hotel.find({ city: 'madinah', isActive: true }).limit(6);

    const hotelSections = [
      {
        id: 'makkah_section_1',
        city: 'makkah',
        title_en: 'Premium Hotels in Makkah',
        title_ar: 'فنادق مميزة في مكة المكرمة',
        description_en: 'Discover our carefully selected premium hotels near the Holy Haram in Makkah. Experience comfort, luxury, and proximity to the sacred sites.',
        description_ar: 'اكتشف فنادقنا المميزة المختارة بعناية بالقرب من الحرم الشريف في مكة المكرمة. استمتع بالراحة والفخامة والقرب من المواقع المقدسة.',
        hotels: makkahHotels.map(hotel => hotel.id),
        sortOrder: 1,
        isActive: true
      },
      {
        id: 'madinah_section_1',
        city: 'madinah',
        title_en: 'Premium Hotels in Madinah',
        title_ar: 'فنادق مميزة في المدينة المنورة',
        description_en: 'Experience the serenity of the Prophet\'s city with our premium hotels near the Prophet\'s Mosque. Comfort and spirituality combined.',
        description_ar: 'اختبر سكينة مدينة النبي مع فنادقنا المميزة بالقرب من المسجد النبوي الشريف. الراحة والروحانية في مكان واحد.',
        hotels: madinahHotels.map(hotel => hotel.id),
        sortOrder: 1,
        isActive: true
      }
    ];

    await HotelSection.insertMany(hotelSections);
    console.log('✅ Seeded hotel sections');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nSample data includes:');
    console.log(`📊 ${amenitiesData.length} amenities`);
    console.log(`🏨 ${makkahHotelsData.length} hotels in Makkah`);
    console.log(`🏨 ${madinahHotelsData.length} hotels in Madinah`);
    console.log(`🎁 ${ramadanOffersData.length} Ramadan offers`);
    console.log(`⭐ ${reviewsData.length} customer reviews`);
    console.log(`📋 Terms and conditions`);
    console.log(`🏷️ Hotel sections for both cities`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };