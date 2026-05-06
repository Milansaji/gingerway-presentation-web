import React, { useState } from 'react';
import { COLORS } from '../../constants/colors';
import Icon from '../../components/common/Icon';
import Badge from '../../components/common/Badge';

const adminStats = [
  { label: "Total Revenue", value: "₹2.84L", change: "+12.5%", up: true, icon: "finance" },
  { label: "Active Orders", value: "148", change: "+8.2%", up: true, icon: "cart" },
  { label: "Registered Farmers", value: "64", change: "+3 new", up: true, icon: "farmers" },
  { label: "Low Stock Alerts", value: "7", change: "-2 today", up: false, icon: "stock" },
];

const recentOrders = [
  { id: "GW-2851", client: "Fresh Mart, Kochi", amount: "₹4,200", status: "pending", time: "2m ago" },
  { id: "GW-2850", client: "Veg Corner, Thrissur", amount: "₹1,850", status: "transit", time: "18m ago" },
  { id: "GW-2849", client: "Daily Greens Ltd.", amount: "₹6,400", status: "transit", time: "1h ago" },
  { id: "GW-2848", client: "Organic Hub, TVM", amount: "₹2,100", status: "delivered", time: "3h ago" },
  { id: "GW-2847", client: "Farm Fresh, EKM", amount: "₹3,550", status: "delivered", time: "5h ago" },
];

const farmerRows = [
  { name: "Rajan Kumar", location: "Wayanad, KL", crops: "Spinach, Tomatoes", supply: "240 kg", rating: 4.8, status: "delivered" },
  { name: "Suresh Pillai", location: "Idukki, KL", crops: "Carrots, Beets", supply: "180 kg", rating: 4.6, status: "delivered" },
  { name: "Meena Nair", location: "Palakkad, KL", crops: "Capsicum, Beans", supply: "90 kg", rating: 4.7, status: "pending" },
  { name: "Anil Thomas", location: "Thrissur, KL", crops: "Onions, Ginger", supply: "320 kg", rating: 4.9, status: "delivered" },
  { name: "Priya Menon", location: "Kottayam, KL", crops: "Bittergourd", supply: "0 kg", rating: 4.2, status: "cancelled" },
];

const stockData = [
  { name: "Spinach", current: 120, threshold: 50, unit: "kg", status: "delivered" },
  { name: "Tomatoes", current: 280, threshold: 100, unit: "kg", status: "delivered" },
  { name: "Carrots", current: 42, threshold: 60, unit: "kg", status: "low" },
  { name: "Capsicum", current: 95, threshold: 50, unit: "kg", status: "delivered" },
  { name: "Onions", current: 18, threshold: 80, unit: "kg", status: "low" },
  { name: "Bitter Gourd", current: 60, threshold: 40, unit: "kg", status: "delivered" },
];

export const AdminDashboard = () => {
  const chartBars = [65, 80, 45, 90, 70, 85, 95, 60, 75, 88, 72, 94];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div className="fade-up">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {adminStats.map((stat, i) => (
          <div key={i} style={{
            background: COLORS.white, borderRadius: 18, padding: 20,
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            borderTop: `3px solid ${stat.up ? COLORS.primary : COLORS.error}`,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={stat.icon} size={18} color={COLORS.primary} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: stat.up ? COLORS.primary : COLORS.error, background: stat.up ? COLORS.primaryLight : COLORS.errorLight, padding: "3px 8px", borderRadius: 8 }}>
                {stat.change}
              </span>
            </div>
            <div style={{ marginTop: 14, fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.textPrimary }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: COLORS.white, borderRadius: 18, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.textPrimary }}>Revenue Trend</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>Monthly overview</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140 }}>
            {chartBars.map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: "100%", height: `${h}%`,
                  background: i === 11 ? COLORS.primary : i === 4 ? COLORS.black : `${COLORS.primary}${Math.floor(20 + h/2).toString(16)}`,
                  borderRadius: "6px 6px 0 0", transition: "height 0.3s",
                }} />
                <span style={{ fontSize: 8, color: COLORS.textMuted }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: COLORS.white, borderRadius: 18, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.textPrimary, marginBottom: 4 }}>Top Products</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 20 }}>By revenue this month</div>
          {[
            { name: "Tomatoes", val: 88, amt: "₹52K" },
            { name: "Spinach", val: 72, amt: "₹38K" },
            { name: "Capsicum", val: 60, amt: "₹29K" },
            { name: "Onions", val: 45, amt: "₹21K" },
          ].map(p => (
            <div key={p.name} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.primary }}>{p.amt}</span>
              </div>
              <div style={{ height: 6, background: COLORS.gray100, borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${p.val}%`, height: "100%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.info})`, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminFarmers = () => (
  <div className="fade-up">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.textPrimary }}>Farmer Management</div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 2 }}>64 registered · 3 pending approval</div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.white, borderRadius: 12, padding: "10px 16px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <Icon name="search" size={15} color={COLORS.textMuted} />
          <input placeholder="Search farmers..." style={{ border: "none", outline: "none", fontSize: 13, background: "transparent", color: COLORS.textPrimary, width: 160 }} />
        </div>
        <button style={{ padding: "10px 20px", borderRadius: 12, background: COLORS.primary, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13, color: COLORS.white }}>
          + Add Farmer
        </button>
      </div>
    </div>

    <div style={{ background: COLORS.white, borderRadius: 18, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["Farmer","Location","Crops","Supply Volume","Rating","Status","Actions"].map(h => (
              <th key={h} style={{ textAlign: "left", fontSize: 11, color: COLORS.textMuted, fontWeight: 600, padding: "0 0 16px", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {farmerRows.map((f, i) => (
            <tr key={i} style={{ borderTop: `1px solid ${COLORS.gray100}` }}>
              <td style={{ padding: "14px 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 12, background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👨‍🌾</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.textPrimary }}>{f.name}</div>
                  </div>
                </div>
              </td>
              <td style={{ fontSize: 13 }}>{f.location}</td>
              <td style={{ fontSize: 13 }}>{f.crops}</td>
              <td style={{ fontSize: 13, fontWeight: 700 }}>{f.supply}</td>
              <td style={{ fontSize: 13 }}>⭐ {f.rating}</td>
              <td><Badge status={f.status} /></td>
              <td>
                <button style={{ padding: "5px 12px", borderRadius: 8, background: COLORS.primaryLight, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, color: COLORS.primary }}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const AdminOrders = () => (
  <div className="fade-up">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.textPrimary }}>Recent Orders</div>
      <button style={{ padding: "6px 14px", borderRadius: 10, background: COLORS.black, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: COLORS.primary }}>View All</button>
    </div>
    <div style={{ background: COLORS.white, borderRadius: 18, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["Order ID","Client","Amount","Status","Time","Action"].map(h => (
              <th key={h} style={{ textAlign: "left", fontSize: 11, color: COLORS.textMuted, fontWeight: 600, padding: "0 0 14px", letterSpacing: 0.5, textTransform: "uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {recentOrders.map((o, i) => (
            <tr key={i} style={{ borderTop: `1px solid ${COLORS.gray100}` }}>
              <td style={{ padding: "14px 0", fontWeight: 700, fontSize: 13, color: COLORS.textPrimary }}>{o.id}</td>
              <td style={{ padding: "14px 0", fontSize: 13, color: COLORS.textSecondary }}>{o.client}</td>
              <td style={{ padding: "14px 0", fontFamily: "'DM Serif Display', serif", fontWeight: 700, fontSize: 16 }}>{o.amount}</td>
              <td style={{ padding: "14px 0" }}><Badge status={o.status} /></td>
              <td style={{ padding: "14px 0", fontSize: 12, color: COLORS.textMuted }}>{o.time}</td>
              <td style={{ padding: "14px 0" }}>
                <button style={{ padding: "5px 12px", borderRadius: 8, background: COLORS.primaryLight, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, color: COLORS.primary }}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const AdminStock = () => (
  <div className="fade-up">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.textPrimary }}>Stock Inventory</div>
      <button style={{ padding: "10px 20px", borderRadius: 12, background: COLORS.primary, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13, color: COLORS.white }}>Update Stock</button>
    </div>
    <div style={{ background: COLORS.white, borderRadius: 18, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {["Item","Current Stock","Threshold","Unit","Status","Action"].map(h => (
              <th key={h} style={{ textAlign: "left", fontSize: 11, color: COLORS.textMuted, fontWeight: 600, padding: "0 0 16px", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {stockData.map((s, i) => (
            <tr key={i} style={{ borderTop: `1px solid ${COLORS.gray100}` }}>
              <td style={{ padding: "14px 0", fontWeight: 700, fontSize: 14 }}>{s.name}</td>
              <td style={{ padding: "14px 0", fontSize: 14 }}>{s.current}</td>
              <td style={{ padding: "14px 0", fontSize: 14, color: COLORS.textMuted }}>{s.threshold}</td>
              <td style={{ padding: "14px 0", fontSize: 14 }}>{s.unit}</td>
              <td style={{ padding: "14px 0" }}><Badge status={s.status} /></td>
              <td style={{ padding: "14px 0" }}>
                <button style={{ padding: "5px 12px", borderRadius: 8, background: COLORS.gray100, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>
                  Manage
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const AdminTracking = () => (
  <div className="fade-up" style={{ textAlign: "center", padding: 80, color: COLORS.gray400 }}>
    <div style={{ fontSize: 48, marginBottom: 16 }}>🚚</div>
    <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.black }}>Live Tracking Map</div>
    <div style={{ fontSize: 13, marginTop: 6 }}>Real-time vehicle movement visualization</div>
  </div>
);

export const AdminPanel = ({ ThemeToggle }) => {
  const [activeNav, setActiveNav] = useState("dashboard");

  const navItems = [
    { id: "dashboard", icon: "dashboard", label: "Dashboard" },
    { id: "farmers", icon: "farmers", label: "Farmers" },
    { id: "orders", icon: "orders", label: "Orders" },
    { id: "stock", icon: "stock", label: "Stock" },
    { id: "tracking", icon: "tracking", label: "Tracking" },
  ];

  return (
    <div style={{ display: "flex", height: "100%", background: COLORS.gray100 }}>
      <div style={{ width: 220, background: COLORS.black, display: "flex", flexDirection: "column", padding: "24px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36, padding: "0 8px" }}>
          <img src="/logo.png" style={{ width: 44, height: 44, objectFit: "contain" }} alt="Ginger Ways Logo" />
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 700, fontSize: 16, color: COLORS.white }}>Ginger Ways</div>
            <div style={{ fontSize: 9, color: COLORS.textMuted, letterSpacing: 1, textTransform: "uppercase" }}>Admin Panel</div>
          </div>
        </div>

        {navItems.map(item => {
          const active = item.id === activeNav;
          return (
            <button key={item.id} onClick={() => setActiveNav(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "11px 12px",
              borderRadius: 12, border: "none", cursor: "pointer", marginBottom: 4,
              background: active ? COLORS.primary : "transparent",
              color: active ? COLORS.white : COLORS.textMuted,
              fontWeight: active ? 700 : 500, fontSize: 13,
              textAlign: "left",
            }}>
              <Icon name={item.icon} size={17} color={active ? COLORS.white : COLORS.textMuted} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ height: 64, background: COLORS.white, display: "flex", alignItems: "center", padding: "0 28px", justifyContent: "space-between", flexShrink: 0, boxShadow: "0 1px 0 rgba(0,0,0,0.06)" }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 700, fontSize: 20 }}>{navItems.find(n => n.id === activeNav)?.label}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {ThemeToggle && <ThemeToggle />}
            <Icon name="bell" size={18} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {activeNav === "dashboard" && <AdminDashboard />}
          {activeNav === "farmers" && <AdminFarmers />}
          {activeNav === "orders" && <AdminOrders />}
          {activeNav === "stock" && <AdminStock />}
          {activeNav === "tracking" && <AdminTracking />}
        </div>
      </div>
    </div>
  );
};
