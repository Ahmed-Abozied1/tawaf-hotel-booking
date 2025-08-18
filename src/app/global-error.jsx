"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body style={{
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
        <h2 style={{ color: '#ef4444', marginBottom: '12px' }}>Something went wrong</h2>
        <p style={{ color: '#64748b', marginBottom: '20px' }}>{error?.message || 'Unexpected error'}</p>
        <button
          onClick={() => reset()}
          style={{
            padding: '10px 18px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}


