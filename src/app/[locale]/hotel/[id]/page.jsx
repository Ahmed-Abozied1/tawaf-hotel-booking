import Link from "next/link";
import HotelDetails from "@/components/hotel-details/HotelDetails";

export default async function HotelPage({ params }) {
  console.log("=== HOTEL PAGE DEBUG ===");
  console.log("Params received:", params);
  console.log("Hotel ID from params:", params?.id);
  console.log("Type of hotel ID:", typeof params?.id);
  
  // Ensure params.id exists and is valid
  if (!params?.id) {
    console.error("No hotel ID provided in params");
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontFamily: 'Poppins, sans-serif',
        background: '#f8fafc',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#ef4444', marginBottom: '16px' }}>Error: No Hotel ID</h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>Please provide a valid hotel ID in the URL</p>
        <Link 
          href="/hotels"
          style={{
            padding: '12px 24px',
            background: '#3b82f6',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}
        >
          Go to Hotels
        </Link>
      </div>
    );
  }
  
  // Validate hotel ID is a number between 1-12
  const hotelId = parseInt(params.id);
  if (isNaN(hotelId) || hotelId < 1 || hotelId > 12) {
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontFamily: 'Poppins, sans-serif',
        background: '#f8fafc',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#ef4444', marginBottom: '16px' }}>Invalid Hotel ID</h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          Hotel ID {params.id} is not valid. Please use a number between 1 and 12.
        </p>
        <Link 
          href="/hotels"
          style={{
            padding: '12px 24px',
            background: '#3b82f6',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}
        >
          Go to Hotels
        </Link>
      </div>
    );
  }
  
  // Wrap in error boundary to prevent DOM issues
  try {
    return <HotelDetails hotelId={params.id} />;
  } catch (error) {
    console.error("Error rendering HotelDetails:", error);
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        fontFamily: 'Poppins, sans-serif',
        background: '#f8fafc',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h2 style={{ color: '#ef4444', marginBottom: '16px' }}>Error Rendering Hotel</h2>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          There was an error rendering the hotel details. Please try again.
        </p>
        <Link 
          href="/hotels"
          style={{
            padding: '12px 24px',
            background: '#3b82f6',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: '600'
          }}
        >
          Go to Hotels
        </Link>
      </div>
    );
  }
} 