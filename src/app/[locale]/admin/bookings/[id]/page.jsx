"use client";
import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/routing";

export default function AdminBookingDetailsPage({ params }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const t = localStorage.getItem("ADMIN_TOKEN");
    if (!t) { router.push("/admin/login"); return; }
    setToken(t);
  }, [router]);

  useEffect(() => {
    if (!token) return;
    (async () => {
      const { id } = await params;
      const r = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + `/admin/bookings/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const d = await r.json();
      if (d.success) {
        setData(d.data);
        setStatus(d.data.status);
        setNotes(d.data.adminNotes || "");
      }
    })();
  }, [token, params]);

  const update = async () => {
    const { id } = await params;
    await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + `/admin/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status, adminNotes: notes })
    });
    router.push('/admin');
  };

  if (!data) return null;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={()=>router.push('/admin')}>← Back</button>
      <h2>Booking {data.bookingId}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <div><strong>Name:</strong> {data.fullname}</div>
          <div><strong>Phone:</strong> {data.phonenumber}</div>
          <div><strong>Status:</strong> {data.status}</div>
          <div><strong>Hotel:</strong> {data.hotel?.name_en || data.hotel?.name_ar || '-'}</div>
          <div><strong>Dates:</strong> {data.check_in_en} → {data.check_out_en}</div>
          <div><strong>Rooms/Adults/Children:</strong> {data.numberofroom}/{data.numberofadult}/{data.numberofchild}</div>
          <div><strong>Total:</strong> {data.totalprice} SAR</div>
        </div>
        <div>
          <label>Status</label>
          <select value={status} onChange={(e)=>setStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
          <label>Admin notes</label>
          <textarea value={notes} onChange={(e)=>setNotes(e.target.value)} rows={6} />
          <button onClick={update} style={{ marginTop: 10, padding: '8px 12px', background: '#f19b2d', color: '#fff', border: 0, borderRadius: 6 }}>Save</button>
        </div>
      </div>
    </div>
  );
}


