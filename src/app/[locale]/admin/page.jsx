"use client";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "@/i18n/routing";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [bookings, setBookings] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem("ADMIN_TOKEN");
    if (!t) {
      router.push("/admin/login");
      return;
    }
    setToken(t);
  }, [router]);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    const url = new URL(process.env.NEXT_PUBLIC_API_BASE_URL + "/admin/bookings");
    if (q) url.searchParams.set("q", q);
    if (status) url.searchParams.set("status", status);
    url.searchParams.set("page", page);
    url.searchParams.set("limit", 20);
    fetch(url.toString(), { headers: { Authorization: `Bearer ${token}` }})
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setBookings(d.data);
          setTotal(d.total);
        }
      })
      .finally(() => setLoading(false));
  }, [token, q, status, page]);

  const pages = useMemo(() => Math.max(1, Math.ceil(total / 20)), [total]);

  if (!token) return null;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2>Admin Dashboard</h2>
        <button onClick={()=>{ localStorage.removeItem("ADMIN_TOKEN"); router.push("/admin/login"); }} style={{ padding: "8px 12px", background: "#e11d48", color: "#fff", border: 0, borderRadius: 6 }}>Logout</button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <input placeholder="Search name/phone/ID" value={q} onChange={(e)=>{ setPage(1); setQ(e.target.value); }} />
        <select value={status} onChange={(e)=>{ setPage(1); setStatus(e.target.value); }}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Hotel</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.bookingId}>
                  <td style={{ padding: 8 }}>
                    <a href={`/admin/bookings/${b.bookingId}`}>{b.bookingId}</a>
                  </td>
                  <td style={{ padding: 8 }}>{b.fullname}</td>
                  <td style={{ padding: 8 }}>{b.phonenumber}</td>
                  <td style={{ padding: 8 }}>{b.status}</td>
                  <td style={{ padding: 8 }}>{b.hotel?.name_en || b.hotel?.name_ar || '-'}</td>
                  <td style={{ padding: 8 }}>{new Date(b.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
            <span>Page {page} / {pages}</span>
            <button disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}


