import React, { useState } from 'react';
import { COLORS } from '../../constants/colors';

export const OnboardingScreen = ({ onFinish }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { title: "Fresh from Farm", sub: "Directly connect with local farmers for the freshest wholesale produce.", icon: "/logo.png", color: COLORS.primary, isImage: true },
    { title: "Smart Tracking", sub: "Real-time visibility into your orders from harvest to doorstep.", icon: "🚛", color: COLORS.info },
    { title: "Easy Payments", sub: "Secure and transparent financial transactions with automated invoices.", icon: "💰", color: COLORS.accent },
  ];

  return (
    <div style={{ height: "100%", background: COLORS.white, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center" }}>
        <div className="fade-up" key={currentSlide} style={{
          width: 200, height: 200, borderRadius: 60, background: slides[currentSlide].color + "15",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100,
          marginBottom: 40, overflow: "hidden"
        }}>
          {slides[currentSlide].isImage ? (
            <img src={slides[currentSlide].icon} style={{ width: "80%", height: "80%", objectFit: "contain" }} alt="Logo" />
          ) : (
            slides[currentSlide].icon
          )}
        </div>
        <div className="fade-up-1" key={currentSlide + "t"} style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 16 }}>
          {slides[currentSlide].title}
        </div>
        <div className="fade-up-2" key={currentSlide + "s"} style={{ fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.6 }}>
          {slides[currentSlide].sub}
        </div>
      </div>

      <div style={{ padding: 40 }}>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 32 }}>
          {slides.map((_, i) => (
            <div key={i} style={{ width: i === currentSlide ? 24 : 8, height: 8, borderRadius: 4, background: i === currentSlide ? COLORS.primary : COLORS.gray200, transition: "all 0.3s" }} />
          ))}
        </div>
        <button onClick={() => currentSlide < 2 ? setCurrentSlide(currentSlide + 1) : onFinish()} style={{
          width: "100%", padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white,
          border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
          boxShadow: `0 8px 24px ${COLORS.primary}40`,
        }}>
          {currentSlide === 2 ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  );
};

export const LoginScreen = ({ onLogin }) => (
  <div style={{ height: "100%", background: COLORS.white, padding: 32, display: "flex", flexDirection: "column" }}>
    <div style={{ marginTop: 60, marginBottom: 40 }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.textPrimary }}>Welcome Back</div>
      <div style={{ fontSize: 16, color: COLORS.textSecondary, marginTop: 8 }}>Enter your phone number to continue</div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <label style={{ fontSize: 12, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 8, display: "block", textTransform: "uppercase", letterSpacing: 0.5 }}>Phone Number</label>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 80, height: 56, borderRadius: 14, background: COLORS.bgSurface, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 15, border: `1px solid ${COLORS.gray200}` }}>
            🇮🇳 +91
          </div>
          <input type="tel" placeholder="98765 43210" style={{
            flex: 1, height: 56, borderRadius: 14, background: COLORS.bgSurface, border: `1px solid ${COLORS.gray200}`,
            padding: "0 16px", fontSize: 16, fontWeight: 500, outline: "none",
          }} />
        </div>
      </div>

      <button onClick={onLogin} style={{
        marginTop: 12, width: "100%", padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white,
        border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
        boxShadow: `0 8px 24px ${COLORS.primary}40`,
      }}>
        Send OTP
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "12px 0" }}>
        <div style={{ flex: 1, height: 1, background: COLORS.gray100 }} />
        <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600 }}>OR</span>
        <div style={{ flex: 1, height: 1, background: COLORS.gray100 }} />
      </div>

      <button style={{
        width: "100%", padding: 16, borderRadius: 16, background: COLORS.white, color: COLORS.textPrimary,
        border: `1px solid ${COLORS.gray200}`, cursor: "pointer", fontWeight: 600, fontSize: 15,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
      }}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" style={{ width: 18 }} />
        Continue with Google
      </button>
    </div>

    <div style={{ marginTop: "auto", textAlign: "center", fontSize: 14, color: COLORS.textSecondary }}>
      Don't have an account? <span style={{ color: COLORS.primary, fontWeight: 700, cursor: "pointer" }}>Sign Up</span>
    </div>
  </div>
);

export const OTPScreen = ({ onVerify }) => (
  <div style={{ height: "100%", background: COLORS.white, padding: 32, display: "flex", flexDirection: "column" }}>
    <div style={{ marginTop: 60, marginBottom: 40 }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.textPrimary }}>Verify OTP</div>
      <div style={{ fontSize: 16, color: COLORS.textSecondary, marginTop: 8 }}>We sent a 4-digit code to +91 98765 43210</div>
    </div>

    <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 32 }}>
      {[4, 2, "", ""].map((v, i) => (
        <div key={i} style={{
          width: 64, height: 72, borderRadius: 16, background: COLORS.bgSurface,
          border: `2px solid ${v !== "" ? COLORS.primary : COLORS.gray200}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, fontWeight: 700, color: COLORS.textPrimary,
        }}>
          {v}
        </div>
      ))}
    </div>

    <button onClick={onVerify} style={{
      width: "100%", padding: 18, borderRadius: 16, background: COLORS.primary, color: COLORS.white,
      border: "none", cursor: "pointer", fontWeight: 700, fontSize: 16,
      boxShadow: `0 8px 24px ${COLORS.primary}40`,
    }}>
      Verify & Continue
    </button>

    <div style={{ textAlign: "center", marginTop: 24 }}>
      <span style={{ fontSize: 14, color: COLORS.textSecondary }}>Didn't receive code? </span>
      <span style={{ fontSize: 14, color: COLORS.primary, fontWeight: 700, cursor: "pointer" }}>Resend in 0:24</span>
    </div>
  </div>
);

export const SplashScreen = () => (
  <div style={{
    height: "100%", background: `linear-gradient(160deg, ${COLORS.black} 0%, #0D2D1A 60%, ${COLORS.black} 100%)`,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 0, position: "relative", overflow: "hidden",
  }}>
    <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.primary}20 0%, transparent 70%)`, top: "30%", left: "50%", transform: "translate(-50%,-50%)" }} />
    <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.primary}10 0%, transparent 70%)`, bottom: "20%", right: "10%" }} />

    <div className="fade-up" style={{ position: "relative", marginBottom: 20 }}>
      <div style={{
        width: 100, height: 100, borderRadius: 28,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: `0 0 40px ${COLORS.primary}30, 0 0 80px ${COLORS.primary}10`,
        animation: "glow 3s ease-in-out infinite",
        overflow: "hidden"
      }}>
        <img src="/logo.png" style={{ width: "90%", height: "90%", objectFit: "contain" }} alt="Logo" />
      </div>
    </div>

    <div className="fade-up-1" style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.white, letterSpacing: -0.5 }}>
        Ginger <span style={{ color: COLORS.primary }}>Ways</span>
      </div>
      <div style={{ fontSize: 12, color: COLORS.gray400, marginTop: 6, letterSpacing: 2, textTransform: "uppercase" }}>
        Smart Supply Chain
      </div>
    </div>

    <div className="fade-up-2" style={{ position: "absolute", bottom: 60, display: "flex", gap: 8 }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i === 1 ? COLORS.primary : COLORS.gray400, opacity: i === 1 ? 1 : 0.3 }} />
      ))}
    </div>
  </div>
);
