const mongoose = require('mongoose');
require('dotenv').config({ path: '../config.env' });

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

// Sample Hotels Data
const hotelsData = [
  // Makkah Hotels
  {
    id: 'HTL001',
    name_en: 'Makkah Royal Clock Tower',
    name_ar: 'برج الساعة الملكي مكة',
    description_en: 'Luxury hotel with stunning views of the Holy Haram, featuring world-class amenities and exceptional service.',
    description_ar: 'فندق فاخر مع إطلالات خلابة على الحرم الشريف، يتميز بوسائل راحة عالمية وخدمة استثنائية.',
    city: 'makkah',
    address_en: 'Abraj Al-Bait Complex, King Abdul Aziz Road, Makkah',
    address_ar: 'مجمع أبراج البيت، طريق الملك عبد العزيز، مكة المكرمة',
    location: { latitude: 21.4188, longitude: 39.8262 },
    distanceFromHaram: 100,
    rating: 4.8,
    reviewsCount: 2456,
    stars: 5,
    images: ['/images/hotels/makkah-clock-tower-1.jpg', '/images/hotels/makkah-clock-tower-2.jpg'],
    mainImage: '/images/hotels/makkah-clock-tower-main.jpg',
    amenities: ['wifi', 'parking', 'ac', 'elevator', 'restaurant', 'roomservice', 'concierge', 'shuttle'],
    priceRange: { min: 800, max: 2500 },
    isActive: true,
    isFeatured: true,
    checkInTime: '15:00',
    checkOutTime: '12:00',
    policies_en: 'Check-in: 3:00 PM, Check-out: 12:00 PM. Cancellation free up to 24 hours before arrival.',
    policies_ar: 'تسجيل الوصول: 3:00 مساءً، تسجيل المغادرة: 12:00 ظهراً. إلغاء مجاني حتى 24 ساعة قبل الوصول.',
    contact: {
      phone: '+966-12-571-4000',
      email: 'info@clocktowermakkah.com',
      website: 'www.clocktowermakkah.com'
    },
    rooms: [
      {
        id: 'CLK001',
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
        id: 'CLK002',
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
    id: 'HTL002',
    name_en: 'Makkah Hilton Convention Hotel',
    name_ar: 'فندق مكة هيلتون للمؤتمرات',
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
        id: 'HIL001',
        name_en: 'Standard Room',
        name_ar: 'غرفة عادية',
        description_en: 'Comfortable room with city view',
        description_ar: 'غرفة مريحة مع إطلالة على المدينة',
        price: 400,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'safe'],
        images: ['/images/rooms/standard-room-1.jpg'],
        isAvailable: true
      }
    ]
  },
  {
    id: 'HTL003',
    name_en: 'Makkah Marriott Hotel',
    name_ar: 'فندق مكة ماريوت',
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
        id: 'MAR001',
        name_en: 'Executive Room',
        name_ar: 'غرفة تنفيذية',
        description_en: 'Elegant room with premium amenities',
        description_ar: 'غرفة أنيقة مع وسائل راحة مميزة',
        price: 600,
        capacity: { adults: 2, children: 1 },
        amenities: ['ac', 'tv', 'minibar', 'safe'],
        images: ['/images/rooms/executive-room-1.jpg'],
        isAvailable: true
      }
    ]
  },

  // Madinah Hotels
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
        id: 'OBE001',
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
        id: 'MOV001',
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

// Sample Ramadan Offers
const ramadanOffersData = [
  {
    id: 'RO001',
    title_en: 'Early Bird Ramadan Special',
    title_ar: 'عرض رمضان المبكر الخاص',
    description_en: 'Book early and save 30% on your Ramadan stay with complimentary Iftar.',
    description_ar: 'احجز مبكراً واحصل على خصم 30% على إقامتك في رمضان مع إفطار مجاني.',
    hotel_id: 'HTL001',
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
    hotel_id: 'HTL004',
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
    hotel_id: 'HTL001',
    name: 'Ahmed Al-Rashid',
    rate: 5,
    description: 'Exceptional service and perfect location. The view of Haram from our room was breathtaking. Highly recommended!',
    image: '/uploads/reviews/reviewer-1.jpg',
    isApproved: true
  },
  {
    hotel_id: 'HTL001',
    name: 'Fatima Khan',
    rate: 4,
    description: 'Very comfortable stay with excellent facilities. The staff was very helpful and courteous.',
    isApproved: true
  },
  {
    hotel_id: 'HTL002',
    name: 'Mohammad Ibrahim',
    rate: 4,
    description: 'Good hotel with reasonable prices. Clean rooms and good location near the Haram.',
    isApproved: true
  },
  {
    hotel_id: 'HTL004',
    name: 'Aisha Abdullah',
    rate: 5,
    description: 'Outstanding experience in Madinah. The hotel exceeded our expectations in every way.',
    image: '/uploads/reviews/reviewer-2.jpg',
    isApproved: true
  },
  {
    hotel_id: 'HTL005',
    name: 'Omar Hassan',
    rate: 4,
    description: 'Comfortable rooms and good service. The shuttle to the Prophet\'s Mosque was very convenient.',
    isApproved: true
  }
];

// Terms and Conditions
const termsData = {
  id: 'terms_2024',
  title_en: 'Terms and Conditions',
  title_ar: 'الشروط والأحكام',
  content_en: `
    <h2>Terms and Conditions</h2>
    <p>Welcome to Tawaf Hotel Booking System. By using our services, you agree to the following terms:</p>
    
    <h3>1. Booking Policy</h3>
    <p>All bookings are subject to availability and confirmation. Rates are subject to change without prior notice.</p>
    
    <h3>2. Payment Terms</h3>
    <p>Payment is required at the time of booking confirmation. We accept major credit cards and bank transfers.</p>
    
    <h3>3. Cancellation Policy</h3>
    <p>Cancellations must be made at least 24 hours before check-in for a full refund. Late cancellations may incur charges.</p>
    
    <h3>4. Hotel Policies</h3>
    <p>Guests must comply with individual hotel policies and regulations. Check-in time is typically 3:00 PM and check-out is 12:00 PM.</p>
    
    <h3>5. Liability</h3>
    <p>Tawaf acts as a booking platform and is not liable for hotel services, amenities, or any incidents during your stay.</p>
    
    <h3>6. Privacy Policy</h3>
    <p>We respect your privacy and protect your personal information according to our Privacy Policy.</p>
    
    <h3>Contact Us</h3>
    <p>For any questions or support, please contact our customer service team at support@tawaf.com or +966-XX-XXXX-XXX.</p>
  `,
  content_ar: `
    <h2>الشروط والأحكام</h2>
    <p>مرحباً بكم في نظام حجز فنادق طواف. باستخدام خدماتنا، فإنكم توافقون على الشروط التالية:</p>
    
    <h3>1. سياسة الحجز</h3>
    <p>جميع الحجوزات تخضع للتوفر والتأكيد. الأسعار قابلة للتغيير دون إشعار مسبق.</p>
    
    <h3>2. شروط الدفع</h3>
    <p>يتطلب الدفع في وقت تأكيد الحجز. نقبل بطاقات الائتمان الرئيسية والتحويلات البنكية.</p>
    
    <h3>3. سياسة الإلغاء</h3>
    <p>يجب إجراء الإلغاءات قبل 24 ساعة على الأقل من تسجيل الوصول للحصول على استرداد كامل. الإلغاءات المتأخرة قد تتضمن رسوماً.</p>
    
    <h3>4. سياسات الفندق</h3>
    <p>يجب على الضيوف الامتثال لسياسات ولوائح الفندق الفردية. وقت تسجيل الوصول عادة 3:00 مساءً والمغادرة 12:00 ظهراً.</p>
    
    <h3>5. المسؤولية</h3>
    <p>طواف يعمل كمنصة حجز وغير مسؤول عن خدمات الفندق أو وسائل الراحة أو أي حوادث أثناء إقامتكم.</p>
    
    <h3>6. سياسة الخصوصية</h3>
    <p>نحن نحترم خصوصيتكم ونحمي معلوماتكم الشخصية وفقاً لسياسة الخصوصية الخاصة بنا.</p>
    
    <h3>اتصل بنا</h3>
    <p>لأي استفسارات أو دعم، يرجى الاتصال بفريق خدمة العملاء على support@tawaf.com أو +966-XX-XXXX-XXX.</p>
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
    console.log(`🏨 ${hotelsData.length} hotels (${hotelsData.filter(h => h.city === 'makkah').length} in Makkah, ${hotelsData.filter(h => h.city === 'madinah').length} in Madinah)`);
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