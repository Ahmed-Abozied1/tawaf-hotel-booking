# Tawaf Backend API

A comprehensive backend API for the Tawaf Hotel Booking System, built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Hotel Management**: Complete CRUD operations for hotels with rooms, amenities, and location data
- **Booking System**: Full booking management with status tracking and confirmation codes
- **Review System**: Customer reviews with rating aggregation and moderation
- **Ramadan Offers**: Special promotional offers with discount calculations
- **Amenity Management**: Categorized amenities for hotels and rooms
- **File Upload**: Image upload support for hotels, rooms, and reviews
- **Search & Filtering**: Advanced search with multiple filters (city, price, rating, amenities)
- **Multi-language Support**: Arabic and English content support
- **Promo Codes**: Discount code system with validation and usage tracking

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `config.env` and update the values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/tawaf_db
   JWT_SECRET=your_super_secret_jwt_key_here
   NODE_ENV=development
   UPLOAD_PATH=./uploads
   MAX_FILE_SIZE=5242880
   FRONTEND_URL=http://localhost:3001
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Seed the database** (Optional)
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Endpoints

### Hotels
- `GET /api/hotels` - Get hotels with filters
- `GET /api/hotels?hotel_id=HTL001` - Get specific hotel
- `POST /api/hotels` - Create new hotel
- `PUT /api/hotels/:id` - Update hotel
- `DELETE /api/hotels/:id` - Delete hotel

### Bookings
- `POST /api/booknows` - Create new booking
- `GET /api/booknows` - Get all bookings (Admin)
- `GET /api/booknows/:bookingId` - Get specific booking
- `PUT /api/booknows/:bookingId/status` - Update booking status
- `GET /api/booknows/search/:phone` - Search bookings by phone

### Reviews
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews?hotel_id=HTL001` - Get hotel reviews
- `POST /api/customerreviews` - Submit new review (with image upload)
- `GET /api/customerreviews/:hotel_id` - Get reviews for specific hotel

### Ramadan Offers
- `GET /api/ramadanoffer` - Get all active offers
- `GET /api/ramadanoffer/:id` - Get specific offer
- `POST /api/ramadanoffer` - Create new offer
- `PUT /api/ramadanoffer/:id` - Update offer

### Hotel Sections
- `GET /api/hotelinmakkah` - Get Makkah hotels section
- `GET /api/hotelinmadina` - Get Madinah hotels section
- `POST /api/hotelinmakkah` - Update Makkah section
- `POST /api/hotelinmadina` - Update Madinah section

### Amenities
- `GET /api/amenity` - Get all amenities
- `GET /api/amenity?category=hotel` - Get amenities by category
- `POST /api/amenity` - Create new amenity

### Promo Codes
- `POST /api/promocode/validate` - Validate promo code
- `POST /api/promocode/apply` - Apply promo code
- `GET /api/promocode` - Get all promo codes
- `POST /api/promocode` - Create new promo code

### Terms & Conditions
- `GET /api/terms` - Get terms and conditions
- `GET /api/terms?type=privacy` - Get specific terms type
- `POST /api/terms` - Create/update terms

### Health Check
- `GET /api/health` - API health status

## 🗂️ Project Structure

```
backend/
├── models/           # MongoDB schemas
│   ├── Hotel.js
│   ├── Booking.js
│   ├── Review.js
│   ├── RamadanOffer.js
│   ├── Amenity.js
│   ├── HotelSection.js
│   ├── Terms.js
│   └── PromoCode.js
├── routes/           # API routes
│   ├── hotels.js
│   ├── bookings.js
│   ├── reviews.js
│   ├── customerReviews.js
│   ├── ramadanOffers.js
│   ├── hotelInMakkah.js
│   ├── hotelInMadina.js
│   ├── amenities.js
│   ├── terms.js
│   └── promoCodes.js
├── seeders/          # Database seeders
│   └── sampleData.js
├── uploads/          # File uploads directory
├── server.js         # Main server file
├── package.json      # Dependencies
└── README.md
```

## 🎯 Sample Data

The seeder includes:
- **18 Amenities** across different categories (hotel, room, service, facility, etc.)
- **5 Hotels** (3 in Makkah, 2 in Madinah) with detailed information
- **Multiple Room Types** for each hotel with pricing
- **2 Ramadan Offers** with special pricing and inclusions
- **5 Customer Reviews** with ratings and comments
- **Terms & Conditions** in both Arabic and English
- **Hotel Sections** for homepage display

## 🔒 Security Features

- **Helmet.js** - Security headers
- **Rate Limiting** - API rate limiting
- **CORS** - Cross-origin resource sharing
- **Input Validation** - Request validation
- **File Upload Security** - File type and size restrictions

## 📊 Key Features Details

### Multi-language Support
All content supports both Arabic (`_ar`) and English (`_en`) versions:
```javascript
{
  name_en: "Luxury Hotel",
  name_ar: "فندق فاخر",
  description_en: "Premium accommodation...",
  description_ar: "إقامة مميزة..."
}
```

### Advanced Search & Filtering
Hotels can be filtered by:
- City (Makkah/Madinah)
- Price range
- Star rating
- Amenities
- Distance from Haram
- Availability

### Booking System
Complete booking workflow:
1. Room/Offer selection
2. Guest details validation
3. Price calculation
4. Booking confirmation
5. Status tracking
6. Payment integration ready

### Review System
- Star ratings (1-5)
- Written reviews
- Image uploads
- Review moderation
- Helpful votes
- Report system

## 🚀 Getting Started with Frontend

Update your frontend `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_API_KEY=your_google_maps_api_key
```

## 📞 Support

For questions or issues:
- Email: support@tawaf.com
- GitHub Issues: Create an issue in the repository

## 📄 License

This project is licensed under the MIT License.