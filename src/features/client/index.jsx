import React, { useState } from 'react';
import { COLORS } from '../../constants/colors';
import Icon from '../../components/common/Icon';
import Badge from '../../components/common/Badge';
import { products } from '../../data/mockData';

export const HomeScreen = ({ onProductClick, onAddToCart, cartCount, onSearchClick, onNotifyClick }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Leafy", "Root", "Fruit Veg", "Seasonal"];
  const filtered = activeCategory === "All" ? products : products.filter(p => p.tag === activeCategory);

  return (
    <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
      {/* Header */}
      <div style={{ background: COLORS.black, padding: "16px 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 2 }}>DELIVER TO</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="mapPin" size={13} color={COLORS.primary} />
              <span style={{ color: COLORS.white, fontWeight: 600, fontSize: 14 }}>Ernakulam, KL</span>
              <Icon name="chevron-down" size={14} color={COLORS.textMuted} />
            </div>
          </div>
          <div style={{ position: "relative" }} onClick={onNotifyClick}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Icon name="bell" size={18} color={COLORS.white} />
            </div>
            <div style={{ position: "absolute", top: -4, right: -4, width: 16, height: 16, background: COLORS.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: COLORS.white }}>3</span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div onClick={onSearchClick} style={{
          background: "rgba(255,255,255,0.1)", borderRadius: 14, padding: "12px 16px",
          display: "flex", alignItems: "center", gap: 10, cursor: "pointer"
        }}>
          <Icon name="search" size={16} color={COLORS.textMuted} />
          <span style={{ color: COLORS.textMuted, fontSize: 14 }}>Search vegetables, farmers...</span>
          <div style={{ marginLeft: "auto", background: COLORS.primary, borderRadius: 8, padding: "4px 10px" }}>
            <Icon name="check" size={13} color={COLORS.white} />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "20px 0 0", overflowX: "auto", whiteSpace: "nowrap", display: "flex", gap: 8, paddingLeft: 20 }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} style={{
            padding: "8px 18px", borderRadius: 10, border: "none", cursor: "pointer",
            background: activeCategory === cat ? COLORS.primary : COLORS.white,
            color: activeCategory === cat ? COLORS.white : COLORS.textPrimary,
            fontWeight: 700, fontSize: 13, boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}>{cat}</button>
        ))}
      </div>

      {/* Product List */}
      <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {filtered.map(p => (
          <div key={p.id} onClick={() => onProductClick(p)} style={{
            background: COLORS.white, borderRadius: 20, padding: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
            display: "flex", flexDirection: "column", gap: 8
          }}>
            <div style={{ height: 110, background: COLORS.bgSurface, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>{p.img}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>{p.farmer}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <span style={{ fontWeight: 800, color: COLORS.primary }}>₹{p.price}/kg</span>
                <button onClick={(e) => { e.stopPropagation(); onAddToCart(p); }} style={{ width: 32, height: 32, borderRadius: 10, background: COLORS.black, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Icon name="plus" size={14} color={COLORS.primary} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProductDetailScreen = ({ product, onBack, onAddToCart }) => (
  <div style={{ background: COLORS.white, minHeight: "100%" }}>
    <div style={{ height: 320, background: COLORS.bgSurface, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120 }}>
      <button onClick={onBack} style={{ position: "absolute", top: 20, left: 20, width: 44, height: 44, borderRadius: 14, background: COLORS.white, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <Icon name="chevron-left" size={24} />
      </button>
      {product?.img || "🥬"}
    </div>
    
    <div style={{ padding: "24px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 700 }}>{product?.name || "Product Name"}</div>
          <div style={{ fontSize: 14, color: COLORS.textSecondary, marginTop: 4 }}>From {product?.farmer || "Rajan Farm"}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 800, fontSize: 24, color: COLORS.primary }}>₹{product?.price || "0"}/kg</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>In Stock</div>
        </div>
      </div>

      <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.6, marginBottom: 24 }}>
        Freshly harvested {product?.name || "vegetables"} from the fertile lands of {product?.farmer || "local farms"}. 
        Grown using organic practices with zero chemical pesticides.
      </p>

      <div style={{ background: COLORS.bgSurface, borderRadius: 20, padding: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: COLORS.white, display: "flex", alignItems: "center", justifyContent: "center" }}>👨‍🌾</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{product?.farmer || "Rajan Kumar"}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>Wayanad, Kerala · 4.8★</div>
          </div>
          <button style={{ border: `1.5px solid ${COLORS.primary}`, borderRadius: 10, padding: "6px 12px", background: "none", color: COLORS.primary, fontWeight: 700, fontSize: 12 }}>View Farm</button>
        </div>
      </div>

      <button onClick={() => onAddToCart(product)} style={{
        width: "100%", padding: 18, borderRadius: 18, background: COLORS.primary, color: COLORS.white,
        border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16, boxShadow: `0 8px 24px ${COLORS.primary}40`
      }}>Add to Cart</button>
    </div>
  </div>
);

export const CartScreen = ({ cartItems, onUpdateQty }) => {
  const total = cartItems.reduce((acc, item) => acc + (item.price * (item.qty || 1)), 0);

  return (
    <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
      <div style={{ background: COLORS.white, padding: "24px 20px 20px" }}>
        <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 700 }}>My Cart</div>
        <div style={{ fontSize: 14, color: COLORS.textMuted }}>{cartItems.length} items selected</div>
      </div>

      <div style={{ padding: 20 }}>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: COLORS.gray400 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>Your cart is empty</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>Add some fresh veggies!</div>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {cartItems.map((item, i) => (
                <div key={i} style={{ background: COLORS.white, borderRadius: 20, padding: 12, display: "flex", gap: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div style={{ width: 80, height: 80, background: COLORS.bgSurface, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{item.img}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMuted }}>{item.farmer}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                      <span style={{ fontWeight: 800, color: COLORS.primary }}>₹{item.price * (item.qty || 1)}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, background: COLORS.bgSurface, borderRadius: 10, padding: 4 }}>
                        <button onClick={() => onUpdateQty(i, (item.qty || 1) - 1)} style={{ width: 24, height: 24, borderRadius: 6, background: COLORS.white, border: "none", cursor: "pointer" }}>-</button>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>{item.qty || 1}</span>
                        <button onClick={() => onUpdateQty(i, (item.qty || 1) + 1)} style={{ width: 24, height: 24, borderRadius: 6, background: COLORS.white, border: "none", cursor: "pointer" }}>+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: COLORS.white, borderRadius: 24, padding: 20, boxShadow: "0 -4px 20px rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: COLORS.textSecondary }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>₹{total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ color: COLORS.textSecondary }}>Delivery</span>
                <span style={{ fontWeight: 700, color: COLORS.primary }}>FREE</span>
              </div>
              <div style={{ height: 1, background: COLORS.gray100, marginBottom: 16 }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                <span style={{ fontWeight: 700, fontSize: 18 }}>Total Bill</span>
                <span style={{ fontWeight: 800, fontSize: 20, color: COLORS.primary }}>₹{total}</span>
              </div>
              <button style={{
                width: "100%", padding: 18, borderRadius: 18, background: COLORS.black, color: COLORS.primary,
                border: "none", cursor: "pointer", fontWeight: 800, fontSize: 16
              }}>Checkout Now</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const OrderTrackingScreen = () => (
  <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
    <div style={{ background: COLORS.white, padding: "24px 20px 20px", borderBottom: `1px solid ${COLORS.gray100}` }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, fontWeight: 700 }}>Track Order</div>
      <div style={{ fontSize: 14, color: COLORS.textMuted }}>ID: VG-2847 · Expected Today</div>
    </div>

    <div style={{ padding: 20 }}>
      <div style={{ background: COLORS.white, borderRadius: 24, padding: 24, marginBottom: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
        {[
          { label: "Order Placed", time: "10:30 AM", active: true },
          { label: "Processing at Warehouse", time: "11:45 AM", active: true },
          { label: "Out for Delivery", time: "02:15 PM", active: true, current: true },
          { label: "Delivered", time: "Expected by 04:30 PM", active: false },
        ].map((step, i, arr) => (
          <div key={i} style={{ display: "flex", gap: 16, minHeight: 70 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                width: 24, height: 24, borderRadius: "50%",
                background: step.active ? COLORS.primary : COLORS.gray100,
                border: step.current ? `4px solid ${COLORS.primaryLight}` : "none",
                zIndex: 1,
              }} />
              {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: step.active ? COLORS.primary : COLORS.gray100, margin: "-4px 0" }} />}
            </div>
            <div style={{ paddingBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: step.active ? COLORS.textPrimary : COLORS.textMuted }}>{step.label}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{step.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.black, borderRadius: 24, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 50, height: 50, borderRadius: 16, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🚚</div>
        <div style={{ flex: 1 }}>
          <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 15 }}>Suresh Kumar</div>
          <div style={{ color: COLORS.textMuted, fontSize: 12 }}>Your delivery partner</div>
        </div>
        <button style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.1)", border: "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="check" size={20} color={COLORS.primary} />
        </button>
      </div>
    </div>
  </div>
);

export const ProfileScreen = ({ onAddressClick }) => (
  <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
    <div style={{
      background: COLORS.black, padding: "30px 20px 60px",
      position: "relative",
    }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700, color: COLORS.white, marginBottom: 20 }}>Profile</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 64, height: 64, borderRadius: 20, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👤</div>
        <div>
          <div style={{ color: COLORS.white, fontWeight: 700, fontSize: 18 }}>Rahul Menon</div>
          <div style={{ color: COLORS.textMuted, fontSize: 13 }}>rahul@example.com · +91 98765 43210</div>
          <div style={{ marginTop: 6 }}><Badge status="delivered" /></div>
        </div>
      </div>
    </div>

    <div style={{ margin: "-24px 16px 0", position: "relative" }}>
      <div style={{ background: COLORS.white, borderRadius: 20, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0 }}>
        {[["24", "Orders"], ["₹4.2K", "Spent"], ["4.8★", "Rating"]].map(([v, l]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontWeight: 700, fontSize: 20 }}>{v}</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ background: COLORS.white, borderRadius: 20, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
        {[
          { icon: "mapPin", label: "Saved Addresses", sub: "3 addresses", id: "addresses" },
          { icon: "orders", label: "Order History", sub: "24 orders", id: "orders" },
          { icon: "check", label: "Invoices", sub: "Download PDFs", id: "invoices" },
          { icon: "bell", label: "Notifications", sub: "Manage alerts", id: "notify" },
          { icon: "settings", label: "Settings", sub: "", id: "settings" },
        ].map((item, i, arr) => (
          <div key={item.label} onClick={() => item.id === "addresses" && onAddressClick()} style={{
            padding: "16px 20px", display: "flex", alignItems: "center", gap: 14,
            borderBottom: i < arr.length - 1 ? `1px solid ${COLORS.gray100}` : "none",
            cursor: "pointer",
          }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={item.icon} size={16} color={COLORS.primary} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</div>
              {item.sub && <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 1 }}>{item.sub}</div>}
            </div>
            <Icon name="chevron-right" size={16} color={COLORS.gray200} strokeWidth={1.5} />
          </div>
        ))}
      </div>

      <button style={{
        width: "100%", marginTop: 16, padding: "14px", borderRadius: 16,
        background: COLORS.errorLight, border: "none", cursor: "pointer",
        fontWeight: 700, fontSize: 14, color: COLORS.error,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}>
        <Icon name="logout" size={16} color={COLORS.error} /> Sign Out
      </button>
    </div>
  </div>
);

export const SearchScreen = ({ onProductClick }) => {
  const [query, setQuery] = useState("");
  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
      <div style={{ background: COLORS.white, padding: "24px 20px 16px", borderBottom: `1px solid ${COLORS.gray100}` }}>
        <div style={{
          background: COLORS.bgSurface, borderRadius: 14, padding: "12px 16px",
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <Icon name="search" size={18} color={COLORS.textMuted} />
          <input
            autoFocus
            placeholder="Search vegetables..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ border: "none", background: "transparent", outline: "none", fontSize: 15, flex: 1, color: COLORS.textPrimary }}
          />
        </div>
      </div>
      
      <div style={{ padding: 16 }}>
        {query && (
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 12 }}>Showing {filtered.length} results for "{query}"</div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(p => (
            <div key={p.id} onClick={() => onProductClick(p)} style={{
              background: COLORS.white, borderRadius: 16, padding: 12, display: "flex", alignItems: "center", gap: 14,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)", cursor: "pointer"
            }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                {p.img}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{p.farmer} · ₹{p.price}/kg</div>
              </div>
              <Icon name="chevron-right" size={16} color={COLORS.gray200} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const NotificationScreen = ({ onBack }) => (
  <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
    <div style={{ background: COLORS.white, padding: "20px", display: "flex", alignItems: "center", gap: 16, borderBottom: `1px solid ${COLORS.gray100}` }}>
      <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer" }}>
        <Icon name="chevron-left" size={24} />
      </button>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700 }}>Notifications</div>
    </div>

    <div style={{ padding: 16 }}>
      {[
        { title: "Order Delivered!", sub: "Your order #VG-2847 has been delivered.", time: "2h ago", icon: "check", color: COLORS.primary },
        { title: "Price Drop Alert", sub: "Tomatoes from Rajan Farm are now 10% cheaper.", time: "5h ago", icon: "star", color: COLORS.accent },
        { title: "Payment Successful", sub: "Payment of ₹420 for order #VG-2801 was received.", time: "Yesterday", icon: "wallet", color: COLORS.info },
      ].map((n, i) => (
        <div key={i} style={{
          background: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 10, display: "flex", gap: 14,
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: n.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={n.icon} size={20} color={n.color} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{n.title}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 2, lineHeight: 1.4 }}>{n.sub}</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 6 }}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const AddressScreen = ({ onBack }) => (
  <div style={{ background: COLORS.bgSurface, minHeight: "100%" }}>
    <div style={{ background: COLORS.white, padding: "20px", display: "flex", alignItems: "center", gap: 16, borderBottom: `1px solid ${COLORS.gray100}` }}>
      <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer" }}>
        <Icon name="chevron-left" size={24} />
      </button>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, fontWeight: 700 }}>My Addresses</div>
    </div>

    <div style={{ padding: 16 }}>
      {[
        { type: "Home", addr: "42/108, Skyline Apartments, MG Road, Kochi, KL 682016", icon: "home" },
        { type: "Work", addr: "Fresh Mart Wholesale, Infopark, Kakkanad, Kochi, KL 682030", icon: "finance" },
      ].map((a, i) => (
        <div key={i} style={{
          background: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 12, display: "flex", gap: 14,
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={a.icon} size={20} color={COLORS.primary} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{a.type}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4, lineHeight: 1.5 }}>{a.addr}</div>
            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <span style={{ fontSize: 11, color: COLORS.primary, fontWeight: 700, cursor: "pointer" }}>EDIT</span>
              <span style={{ fontSize: 11, color: COLORS.error, fontWeight: 700, cursor: "pointer" }}>DELETE</span>
            </div>
          </div>
        </div>
      ))}

      <button style={{
        width: "100%", marginTop: 8, padding: "16px", borderRadius: 16,
        background: COLORS.white, border: `1px dashed ${COLORS.primary}`, cursor: "pointer",
        fontWeight: 700, fontSize: 14, color: COLORS.primary,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}>
        + Add New Address
      </button>
    </div>
  </div>
);
