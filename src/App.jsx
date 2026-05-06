import React, { useState, useEffect } from 'react';
import { COLORS } from './constants/colors';
import Icon from './components/common/Icon';
import MobileShell from './components/layout/MobileShell';
import { SplashScreen, OnboardingScreen, LoginScreen, OTPScreen } from './features/auth';
import { HomeScreen, ProductDetailScreen, CartScreen, OrderTrackingScreen, ProfileScreen, SearchScreen, NotificationScreen, AddressScreen } from './features/client';
import { FarmerRegistrationScreen, FarmerDashboardScreen, ProductUploadScreen, FarmerListingEditScreen } from './features/farmer';
import { EmployeeDashboardScreen, DeliveryDetailScreen, BillingScreen } from './features/employee';
import { AdminPanel } from './features/admin';

function App() {
  const [view, setView] = useState("mobile"); // "mobile" or "admin"
  const [role, setRole] = useState("client"); // "client", "farmer", "employee"
  const [auth, setAuth] = useState(false);
  const [mobileTab, setMobileTab] = useState("splash");
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedListing, setSelectedListing] = useState(null);

  const [isDark, setIsDark] = useState(false);

  // Apply theme class to body
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  // Auto-transition from splash
  useEffect(() => {
    if (mobileTab === "splash") {
      const timer = setTimeout(() => setMobileTab("onboarding"), 2500);
      return () => clearTimeout(timer);
    }
  }, [mobileTab]);

  const ThemeToggle = () => (
    <button onClick={() => setIsDark(!isDark)} style={{
      display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 14,
      background: isDark ? "#333" : "#eee", border: "none", cursor: "pointer",
      color: isDark ? "#fff" : "#111", fontSize: 13, fontWeight: 700, transition: "all 0.3s"
    }}>
      <Icon name={isDark ? "sun" : "moon"} size={16} color={isDark ? COLORS.accent : COLORS.primary} />
      {isDark ? "Light Mode" : "Dark Mode"}
    </button>
  );

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: (item.qty || 1) + (product.qty || 1) } : item);
      }
      return [...prev, product];
    });
    setMobileTab("cart");
  };

  const handleUpdateQty = (index, qty) => {
    if (qty < 1) {
      setCartItems(prev => prev.filter((_, i) => i !== index));
    } else {
      setCartItems(prev => prev.map((item, i) => i === index ? { ...item, qty } : item));
    }
  };

  // Screen mapping
  const mobileScreens = {
    splash: <SplashScreen />,
    onboarding: <OnboardingScreen onFinish={() => setMobileTab("login")} />,
    login: <LoginScreen onLogin={() => setMobileTab("otp")} />,
    otp: <OTPScreen onVerify={() => { setAuth(true); setMobileTab("home"); }} />,
    
    // Client
    home: <HomeScreen onProductClick={(p) => { setSelectedProduct(p); setMobileTab("detail"); }} onAddToCart={handleAddToCart} cartCount={cartItems.length} onSearchClick={() => setMobileTab("search")} onNotifyClick={() => setMobileTab("notify")} />,
    detail: <ProductDetailScreen product={selectedProduct} onBack={() => setMobileTab("home")} onAddToCart={handleAddToCart} />,
    cart: <CartScreen cartItems={cartItems} onUpdateQty={handleUpdateQty} />,
    orders: <OrderTrackingScreen />,
    profile: <ProfileScreen onAddressClick={() => setMobileTab("addresses")} />,
    search: <SearchScreen onProductClick={(p) => { setSelectedProduct(p); setMobileTab("detail"); }} />,
    notify: <NotificationScreen onBack={() => setMobileTab("home")} />,
    addresses: <AddressScreen onBack={() => setMobileTab("profile")} />,

    // Farmer
    farmerReg: <FarmerRegistrationScreen onComplete={() => { setAuth(true); setMobileTab("farmerDash"); }} />,
    farmerDash: <FarmerDashboardScreen onUploadClick={() => setMobileTab("upload")} onEditClick={(l) => { setSelectedListing(l); setMobileTab("editListing"); }} />,
    upload: <ProductUploadScreen onBack={() => setMobileTab("farmerDash")} />,
    editListing: <FarmerListingEditScreen listing={selectedListing} onBack={() => setMobileTab("farmerDash")} />,

    // Employee
    employeeDash: <EmployeeDashboardScreen onTaskClick={(t) => { setSelectedTask(t); setMobileTab("taskDetail"); }} />,
    taskDetail: <DeliveryDetailScreen task={selectedTask} onBack={() => setMobileTab("employeeDash")} />,
    bills: <BillingScreen />,
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bgSurface, padding: "40px 20px" }}>
      {/* Subtle View Toggle */}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 1000, display: "flex", gap: 8, background: COLORS.literalBlack, padding: 6, borderRadius: 14, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}>
        {["mobile", "admin"].map(v => (
          <button key={v} onClick={() => setView(v)} style={{
            padding: "8px 16px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700,
            background: view === v ? COLORS.primary : "transparent",
            color: view === v ? COLORS.white : COLORS.textMuted,
            transition: "all 0.3s"
          }}>
            {v.toUpperCase()}
          </button>
        ))}
      </div>

      {view === "mobile" && (
        <div style={{ display: "flex", justifyContent: "center", gap: 60, alignItems: "flex-start", maxWidth: 1200, margin: "0 auto" }}>
          {/* Persona Switcher */}
          <div style={{ width: 260, marginTop: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <img src="/logo.png" style={{ width: 44, height: 44, objectFit: "contain" }} alt="Ginger Ways Logo" />
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 20, fontWeight: 700 }}>Ginger Ways</div>
            </div>
            
            <div style={{ fontSize: 10, color: COLORS.primary, fontWeight: 700, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>SWITCH ROLE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {[
                { id: "client", label: "Client App", icon: "search" },
                { id: "farmer", label: "Farmer Portal", icon: "farmers" },
                { id: "employee", label: "Field App", icon: "tracking" }
              ].map(r => (
                <button key={r.id} onClick={() => { setRole(r.id); setAuth(false); setMobileTab(r.id === "farmer" ? "farmerReg" : r.id === "employee" ? "employeeDash" : "splash"); }} style={{
                  padding: "12px 16px", borderRadius: 16, border: role === r.id ? `2px solid ${COLORS.primary}` : `1px solid ${COLORS.gray200}`,
                  background: role === r.id ? COLORS.primaryLight : COLORS.card, cursor: "pointer", textAlign: "left", transition: "all 0.2s"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: role === r.id ? COLORS.primary : COLORS.gray100, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={r.icon} size={16} color={role === r.id ? COLORS.white : COLORS.textMuted} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: COLORS.textPrimary }}>{r.label}</div>
                  </div>
                </button>
              ))}
            </div>

            <div style={{ fontSize: 10, color: COLORS.primary, fontWeight: 700, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>APPEARANCE</div>
            <ThemeToggle />
          </div>

          {/* Mobile Frame */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{
              width: 380, height: 820, background: COLORS.literalBlack, borderRadius: 54, padding: 12,
              boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 0 2px #222",
              position: "relative", border: "5px solid #1A1A1A"
            }}>
              <div style={{ position: "absolute", top: 24, left: "50%", transform: "translateX(-50%)", width: 70, height: 5, background: "#222", borderRadius: 3 }} />
              
              <div style={{
                width: "100%", height: "100%", background: COLORS.white, borderRadius: 34, overflow: "hidden",
                position: "relative"
              }}>
                {!auth && ["splash", "onboarding", "login", "otp", "farmerReg"].includes(mobileTab) ? (
                  mobileScreens[mobileTab]
                ) : (
                  <MobileShell
                    screen={mobileScreens[mobileTab] || mobileScreens.home}
                    activeTab={mobileTab}
                    onTabChange={setMobileTab}
                    role={role}
                  />
                )}
              </div>
            </div>
            
            {/* Quick Flow Jump */}
            {!auth && (
              <div style={{ display: "flex", gap: 8 }}>
                {["onboarding", "login", "otp"].map(t => (
                  <button key={t} onClick={() => setMobileTab(t)} style={{
                    padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700,
                    background: mobileTab === t ? COLORS.primary : "#111",
                    color: mobileTab === t ? COLORS.white : COLORS.textMuted
                  }}>{t.toUpperCase()}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {view === "admin" && (
        <div style={{ padding: "40px" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 13, color: COLORS.primary, fontWeight: 700, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>CENTRAL COMMAND</div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 42, fontWeight: 700, color: COLORS.white, lineHeight: 1.1, marginBottom: 16 }}>Admin Control Plane</div>
            <div style={{ fontSize: 16, color: COLORS.textMuted, maxWidth: 600, margin: "0 auto" }}>
              Full visibility into the supply chain. Manage farmers, monitor logistics, and analyze performance from a unified dashboard.
            </div>
          </div>
          <div style={{
            width: "100%", maxWidth: 1200, margin: "0 auto",
            height: 700, borderRadius: 24, overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px #222",
          }}>
            <AdminPanel ThemeToggle={ThemeToggle} />
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
