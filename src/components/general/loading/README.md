# Loading Components

مجموعة شاملة من مكونات التحميل والانتظار للموقع.

## المكونات المتاحة

### 1. Spinner
مؤشر تحميل دائري أنيق مع خيارات متعددة.

```jsx
import { Spinner } from '@/components/general/loading';

// استخدام أساسي
<Spinner />

// مع خيارات
<Spinner 
  size="large" 
  color="primary" 
  text="جاري التحميل..." 
/>
```

**الخصائص:**
- `size`: "small" | "medium" | "large" | "extraLarge"
- `color`: "primary" | "secondary" | "white" | "gray" | "success" | "error"
- `text`: نص اختياري

### 2. LoadingState
مكون لإدارة حالات التحميل مع محتوى بديل.

```jsx
import { LoadingState, useLoadingState } from '@/components/general/loading';

// استخدام أساسي
<LoadingState isLoading={true}>
  <div>المحتوى هنا</div>
</LoadingState>

// مع Hook
function MyComponent() {
  const { isLoading, withLoading } = useLoadingState();
  
  const handleApiCall = () => {
    withLoading(async () => {
      await fetchData();
    });
  };
}
```

### 3. LoadingButton
زر مع حالة تحميل مدمجة.

```jsx
import { LoadingButton } from '@/components/general/loading';

<LoadingButton
  loading={isSubmitting}
  loadingText="جاري الحفظ..."
  variant="primary"
  size="large"
  onClick={handleSubmit}
>
  احفظ
</LoadingButton>
```

### 4. ProgressIndicator
مؤشر تقدم خطي أو دائري.

```jsx
import { ProgressIndicator, CircularProgress, StepProgress } from '@/components/general/loading';

// مؤشر خطي
<ProgressIndicator 
  progress={75} 
  total={100}
  text="جاري التحميل..."
  showPercentage={true}
/>

// مؤشر دائري
<CircularProgress 
  progress={60}
  size={80}
  text="60%"
/>

// مؤشر خطوات
<StepProgress 
  steps={['الخطوة 1', 'الخطوة 2', 'الخطوة 3']}
  currentStep={1}
/>
```

### 5. SkeletonLoader
مؤشر تحميل على شكل هيكل عظمي للمحتوى.

```jsx
import { SkeletonLoader, HotelCardSkeleton, BookingFormSkeleton } from '@/components/general/loading';

// أنواع مختلفة
<SkeletonLoader variant="text" lines={3} />
<SkeletonLoader variant="card" />
<SkeletonLoader variant="table" />

// مكونات مخصصة
<HotelCardSkeleton />
<BookingFormSkeleton />
```

### 6. LoadingOverlay
طبقة تحميل تغطي الصفحة بالكامل.

```jsx
import { 
  LoadingOverlay, 
  PageLoadingOverlay, 
  ApiLoadingOverlay,
  UploadLoadingOverlay,
  FormLoadingOverlay 
} from '@/components/general/loading';

// تحميل الصفحة
<PageLoadingOverlay 
  isLoading={true}
  text="جاري تحميل الصفحة..."
/>

// تحميل API
<ApiLoadingOverlay 
  isLoading={isLoading}
  text="جاري معالجة الطلب..."
  showCancel={true}
  onCancel={handleCancel}
/>

// تحميل رفع ملف
<UploadLoadingOverlay 
  isLoading={isUploading}
  progress={uploadProgress}
  text="جاري رفع الملف..."
/>
```

## أمثلة الاستخدام

### في صفحة الفنادق
```jsx
import { LoadingState, HotelCardSkeleton } from '@/components/general/loading';

function HotelsPage() {
  const [isLoading, setIsLoading] = useState(true);
  
  return (
    <div>
      {isLoading ? (
        <div className="hotels-grid">
          <HotelCardSkeleton />
          <HotelCardSkeleton />
          <HotelCardSkeleton />
        </div>
      ) : (
        <div className="hotels-grid">
          {hotels.map(hotel => <HotelCard key={hotel.id} hotel={hotel} />)}
        </div>
      )}
      
      <LoadingState isLoading={isLoading}>
        <div>المحتوى هنا</div>
      </LoadingState>
    </div>
  );
}
```

### في نموذج الحجز
```jsx
import { LoadingButton, FormLoadingOverlay } from '@/components/general/loading';

function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  return (
    <form onSubmit={handleSubmit}>
      {/* حقول النموذج */}
      
      <LoadingButton
        loading={isSubmitting}
        loadingText="جاري الحجز..."
        type="submit"
      >
        احجز الآن
      </LoadingButton>
      
      <FormLoadingOverlay 
        isLoading={isSubmitting}
        text="جاري حفظ البيانات..."
      />
    </form>
  );
}
```

### في صفحة تفاصيل الفندق
```jsx
import { PageLoadingOverlay, SkeletonLoader } from '@/components/general/loading';

function HotelDetails() {
  const [loading, setLoading] = useState(true);
  
  if (loading) {
    return (
      <div>
        <SkeletonLoader variant="card" />
        <SkeletonLoader variant="card" />
        <PageLoadingOverlay 
          isLoading={true}
          text="جاري تحميل تفاصيل الفندق..."
        />
      </div>
    );
  }
  
  return <div>محتوى الفندق</div>;
}
```

## التخصيص

جميع المكونات تدعم التخصيص من خلال:
- **الألوان**: primary, secondary, success, error, warning, info
- **الأحجام**: small, medium, large, extraLarge
- **الأنماط**: يمكن تخصيص CSS classes
- **النصوص**: نصوص مخصصة بالعربية والإنجليزية

## أفضل الممارسات

1. **استخدم SkeletonLoader** للمحتوى الذي سيظهر
2. **استخدم LoadingOverlay** للعمليات المهمة
3. **استخدم LoadingButton** للأزرار التي تنتظر استجابة
4. **استخدم ProgressIndicator** للعمليات الطويلة
5. **أضف نصوص واضحة** بالعربية والإنجليزية
6. **اختبر على الأجهزة المختلفة** للتأكد من الشكل
