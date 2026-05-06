import React from 'react';
import { COLORS } from '../../constants/colors';
import Icon from '../../components/common/Icon';
import Badge from '../../components/common/Badge';

export const EmployeeDashboardScreen = ({ onTaskClick }) => (
  <div style={{ height: "100%", background: COLORS.bgSurface }}>
    <div style={{ background: COLORS.info, padding: "24px 20px 32px", color: COLORS.white }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 12, opacity: 0.8 }}>FIELD OPERATIONS</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24 }}>Task Board</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="bell" size={20} color={COLORS.white} />
        </div>
      </div>
      
      <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Today's Progress</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>6/10 Tasks</span>
        </div>
        <div style={{ height: 6, background: "rgba(255,255,255,0.2)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: "60%", height: "100%", background: COLORS.white, borderRadius: 3 }} />
        </div>
      </div>
    </div>

    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {["Deliveries", "Pickups"].map((t, i) => (
          <button key={t} style={{
            flex: 1, padding: "12px", borderRadius: 12, border: "none", cursor: "pointer",
            background: i === 0 ? COLORS.black : COLORS.white,
            color: i === 0 ? COLORS.white : COLORS.textPrimary,
            fontWeight: 700, fontSize: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { id: "DLV-924", title: "Fresh Mart delivery", type: "delivery", time: "10:30 AM", status: "pending" },
          { id: "PKP-102", title: "Rajan Farm pickup", type: "pickup", time: "12:00 PM", status: "pending" },
          { id: "DLV-925", title: "Veg Corner delivery", type: "delivery", time: "02:15 PM", status: "pending" },
        ].map((task, i) => (
          <div key={i} onClick={() => onTaskClick(task)} style={{
            background: COLORS.white, borderRadius: 16, padding: 16, display: "flex", alignItems: "center", gap: 14,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)", cursor: "pointer",
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: task.type === "delivery" ? COLORS.infoLight : COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={task.type === "delivery" ? "tracking" : "farmers"} size={20} color={task.type === "delivery" ? COLORS.info : COLORS.primary} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{task.title}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{task.time} · ID: {task.id}</div>
            </div>
            <Icon name="chevron-right" size={16} color={COLORS.gray200} />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const DeliveryDetailScreen = ({ task, onBack }) => (
  <div style={{ height: "100%", background: COLORS.white }}>
    <div style={{ padding: "20px 20px 0" }}>
      <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer", marginBottom: 16 }}>
        <Icon name="chevron-left" size={24} color={COLORS.textPrimary} />
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700 }}>{task?.title || "Delivery Details"}</div>
          <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 4 }}>Order ID: {task?.id || "GW-2851"}</div>
        </div>
        <Badge status="pending" />
      </div>
    </div>

    <div style={{ padding: 20 }}>
      <div style={{ background: COLORS.bgSurface, borderRadius: 16, padding: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textMuted, marginBottom: 10, textTransform: "uppercase" }}>DELIVERY ADDRESS</div>
        <div style={{ display: "flex", gap: 12 }}>
          <Icon name="mapPin" size={18} color={COLORS.info} />
          <div style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.5 }}>
            Fresh Mart Wholesale<br />
            MG Road, Ernakulam, Kerala 682016<br />
            Ph: +91 94460 12345
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.textMuted, marginBottom: 12, textTransform: "uppercase" }}>ORDER ITEMS</div>
        {[
          { name: "Spinach", qty: "20 kg", price: "₹560" },
          { name: "Tomatoes", qty: "45 kg", price: "₹1,575" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.gray100}` }}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{item.qty} x {item.name}</span>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{item.price}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <button style={{
          width: "100%", padding: 18, borderRadius: 16, background: COLORS.black, color: COLORS.white,
          border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        }}>
          <Icon name="mapPin" size={20} color={COLORS.primary} />
          Open Navigation
        </button>
        <button style={{
          width: "100%", padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white,
          border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
          boxShadow: `0 8px 24px ${COLORS.primary}40`,
        }}>
          Mark as Delivered
        </button>
      </div>
    </div>
  </div>
);

export const BillingScreen = () => (
  <div style={{ height: "100%", background: COLORS.bgSurface, padding: 20 }}>
    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Billing History</div>
    {[
      { id: "INV-9241", date: "Today", amt: "₹2,135", client: "Fresh Mart" },
      { id: "INV-9238", date: "Yesterday", amt: "₹4,820", client: "Veg Corner" },
      { id: "INV-9235", date: "May 03", amt: "₹1,240", client: "Daily Greens" },
    ].map((b, i) => (
      <div key={i} style={{
        background: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 12,
        display: "flex", alignItems: "center", gap: 14,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.accentLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="finance" size={20} color={COLORS.accent} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{b.client}</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>{b.id} · {b.date}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{b.amt}</div>
          <button style={{ border: "none", background: "none", cursor: "pointer", padding: 4 }}>
            <Icon name="check" size={16} color={COLORS.primary} />
          </button>
        </div>
      </div>
    ))}
  </div>
);
