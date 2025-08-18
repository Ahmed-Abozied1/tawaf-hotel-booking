# إعداد Google Maps API للخريطة

## 🚀 الخطوات المطلوبة:

### 1. الحصول على Google Maps API Key:
- اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
- أنشئ مشروع جديد أو اختر مشروع موجود
- فعّل Google Maps JavaScript API
- أنشئ API Key جديد

### 2. تحديث الكود:
في ملف `src/components/hotel-details/HotelMap.jsx`، استبدل:
```javascript
script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places`;
```

بـ:
```javascript
script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY&libraries=places`;
```

### 3. إضافة API Key في ملف البيئة:
أنشئ ملف `.env.local` في مجلد المشروع:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

ثم استخدمه في الكود:
```javascript
script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
```

## 🎯 المميزات:

### ✅ خريطة تفاعلية حقيقية
### ✅ علامة واضحة لموقع الفندق
### ✅ نافذة معلومات تظهر اسم الفندق
### ✅ إحداثيات دقيقة لمكة والمدينة
### ✅ تصميم متجاوب مع جميع الأجهزة

## 🔧 إعدادات إضافية:

### إضافة إحداثيات لفنادق أخرى:
```javascript
if (hotel.id === 3) {
  coordinates = { lat: 21.4225, lng: 39.8262 }; // فندق آخر في مكة
} else if (hotel.id === 4) {
  coordinates = { lat: 24.4672, lng: 39.6112 }; // فندق آخر في المدينة
}
```

### تخصيص تصميم العلامة:
يمكنك تغيير لون وشكل العلامة في SVG الموجود في الكود.

## ⚠️ ملاحظات مهمة:

1. **لا تشارك API Key** في الكود العام
2. **اقصر استخدام API** على النطاق المطلوب
3. **راقب استخدام API** لتجنب تجاوز الحدود
4. **اختبر الخريطة** على أجهزة مختلفة

## 🎨 التصميم:

- **الخريطة**: 300px ارتفاع على الأجهزة الكبيرة
- **العلامة**: دائرة زرقاء مع أيقونة موقع بيضاء
- **نافذة المعلومات**: اسم الفندق، الموقع، التقييم
- **الألوان**: متناسقة مع باقي التطبيق 