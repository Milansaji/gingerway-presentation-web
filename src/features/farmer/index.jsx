import React from 'react';
import { COLORS } from '../../constants/colors';
import Icon from '../../components/common/Icon';
import Badge from '../../components/common/Badge';

export const FarmerRegistrationScreen = ({ onComplete }) => (
  <div style={{ height: "100%", background: COLORS.white, padding: 24 }}>
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 700 }}>Become a Seller</div>
      <div style={{ fontSize: 14, color: COLORS.textSecondary, marginTop: 4 }}>Register your farm to start selling wholesale</div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {["Farm Name", "Location", "Land Size (Acres)", "Crops Grown"].map(l => (
        <div key={l}>
          <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 6, display: "block", textTransform: "uppercase" }}>{l}</label>
          <input placeholder={`Enter ${l.toLowerCase()}`} style={{
            width: "100%", height: 48, borderRadius: 12, background: COLORS.bgSurface, border: `1px solid ${COLORS.gray200}`,
            padding: "0 16px", fontSize: 14, outline: "none",
          }} />
        </div>
      ))}

      <div>
        <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 6, display: "block", textTransform: "uppercase" }}>Identity Proof (Aadhaar)</label>
        <div style={{
          height: 100, borderRadius: 12, border: `2px dashed ${COLORS.gray200}`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
          background: COLORS.bgSurface, cursor: "pointer",
        }}>
          <Icon name="check" size={20} color={COLORS.textMuted} />
          <span style={{ fontSize: 12, color: COLORS.textMuted }}>Upload Document</span>
        </div>
      </div>

      <button onClick={onComplete} style={{
        marginTop: 12, width: "100%", padding: 16, borderRadius: 14, background: COLORS.primary, color: COLORS.white,
        border: "none", cursor: "pointer", fontWeight: 700, fontSize: 15,
      }}>
        Submit Application
      </button>
    </div>
  </div>
);

export const FarmerDashboardScreen = ({ onUploadClick, onEditClick }) => (
  <div style={{ height: "100%", background: COLORS.bgSurface }}>
    <div style={{ background: COLORS.black, padding: "24px 20px 40px", color: COLORS.white }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>WELCOME BACK</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24 }}>Rajan Farm</div>
        </div>
        <div style={{ width: 48, height: 48, borderRadius: 16, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👨‍🌾</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 16, padding: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>₹12.4K</div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>Sales this month</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 16, padding: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>480 kg</div>
          <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>Total Supply</div>
        </div>
      </div>
    </div>

    <div style={{ padding: 20, marginTop: -20 }}>
      <div style={{ background: COLORS.white, borderRadius: 20, padding: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Your Listings</span>
          <button onClick={onUploadClick} style={{ padding: "6px 12px", borderRadius: 8, background: COLORS.primaryLight, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 700, color: COLORS.primary }}>+ New</button>
        </div>
        {[
          { name: "Organic Spinach", qty: "40 kg", status: "delivered", price: 25 },
          { name: "Fresh Tomatoes", qty: "120 kg", status: "pending", price: 30 },
        ].map((l, i) => (
          <div key={i} onClick={() => onEditClick(l)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: i > 0 ? `1px solid ${COLORS.gray100}` : "none", cursor: "pointer" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{l.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>{l.qty} available</div>
            </div>
            <Badge status={l.status} />
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.white, borderRadius: 20, padding: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Recent Payouts</div>
        {[
          { date: "May 04", amt: "₹4,200", status: "Completed" },
          { date: "May 01", amt: "₹2,850", status: "Completed" },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: i > 0 ? `1px solid ${COLORS.gray100}` : "none" }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{p.date}</div>
            <div style={{ fontWeight: 700 }}>{p.amt}</div>
            <div style={{ fontSize: 11, color: COLORS.primary, fontWeight: 600 }}>{p.status}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const ProductUploadScreen = ({ onBack }) => (
  <div style={{ height: "100%", background: COLORS.white, padding: 24 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer" }}>
        <Icon name="chevron-left" size={24} color={COLORS.textPrimary} />
      </button>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700 }}>Upload Product</div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{
        height: 160, borderRadius: 16, border: `2px dashed ${COLORS.gray200}`,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
        background: COLORS.bgSurface, cursor: "pointer",
      }}>
        <div style={{ width: 48, height: 48, borderRadius: "50%", background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="plus" size={24} color={COLORS.primary} />
        </div>
        <span style={{ fontSize: 14, color: COLORS.textMuted, fontWeight: 500 }}>Add Product Photos</span>
      </div>

      {[
        { l: "Product Name", p: "e.g. Fresh Carrots" },
        { l: "Category", p: "Select Category" },
        { l: "Price per kg (₹)", p: "0.00" },
        { l: "Available Quantity (kg)", p: "0" },
        { l: "Harvest Date", p: "Select Date" },
      ].map(f => (
        <div key={f.l}>
          <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 6, display: "block", textTransform: "uppercase" }}>{f.l}</label>
          <input placeholder={f.p} style={{
            width: "100%", height: 48, borderRadius: 12, background: COLORS.bgSurface, border: `1px solid ${COLORS.gray200}`,
            padding: "0 16px", fontSize: 14, outline: "none",
          }} />
        </div>
      ))}

      <button onClick={onBack} style={{
        marginTop: 10, width: "100%", padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white,
        border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
        boxShadow: `0 8px 24px ${COLORS.primary}40`,
      }}>
        List Product
      </button>
    </div>
  </div>
);

export const FarmerListingEditScreen = ({ listing, onBack }) => (
  <div style={{ height: "100%", background: COLORS.white, padding: 24 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer" }}>
        <Icon name="chevron-left" size={24} color={COLORS.textPrimary} />
      </button>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700 }}>Edit Listing</div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ padding: 20, borderRadius: 16, background: COLORS.bgSurface, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🥬</div>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{listing?.name}</div>
        <div style={{ fontSize: 12, color: COLORS.textMuted }}>ID: LS-2083</div>
      </div>

      {[
        { l: "Product Name", v: listing?.name },
        { l: "Price per kg (₹)", v: listing?.price },
        { l: "Available Quantity (kg)", v: listing?.qty?.split(" ")[0] },
      ].map(f => (
        <div key={f.l}>
          <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 6, display: "block", textTransform: "uppercase" }}>{f.l}</label>
          <input defaultValue={f.v} style={{
            width: "100%", height: 48, borderRadius: 12, background: COLORS.bgSurface, border: `1px solid ${COLORS.gray200}`,
            padding: "0 16px", fontSize: 14, outline: "none",
          }} />
        </div>
      ))}

      <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
        <button onClick={onBack} style={{ flex: 1, padding: 18, borderRadius: 16, background: COLORS.bgSurface, color: COLORS.textPrimary, border: "none", cursor: "pointer", fontWeight: 700 }}>Cancel</button>
        <button onClick={onBack} style={{ flex: 2, padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white, border: "none", cursor: "pointer", fontWeight: 700 }}>Save Changes</button>
      </div>

      <button style={{ padding: 14, color: COLORS.error, background: "none", border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
        Delete Listing
      </button>
    </div>
  </div>
);
