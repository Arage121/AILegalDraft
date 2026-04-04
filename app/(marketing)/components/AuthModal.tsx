"use client";
import Image from "next/image";
import logo from "../assets/dclogo.jpeg"
import { useState, useCallback } from "react";

interface AuthModalProps {
  open: boolean;
  tab: "signin" | "signup";
  setTab: (tab: "signin" | "signup") => void;
  onClose: () => void;
}

function PwStrengthBar({ password }: { password: string }) {
  const getStrength = (pw: string) => {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  };
  if (!password) return null;
  const strength = getStrength(password);
  const label = ["Weak", "Fair", "Good", "Strong"][strength - 1] || "Weak";
  const barClass = strength <= 1 ? "weak" : strength === 2 ? "medium" : "strong";
  return (
    <div className="pw-strength">
      <div className="pw-strength-bars">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`pw-bar${i <= strength ? ` ${barClass}` : ""}`} />
        ))}
      </div>
      <div className="pw-strength-label">{label}</div>
    </div>
  );
}

export default function AuthModal({ open, tab, setTab, onClose }: AuthModalProps) {
  const [userType, setUserType] = useState<"individual" | "corporate">("individual");
  const [siPwVisible, setSiPwVisible] = useState(false);
  const [suPwVisible, setSuPwVisible] = useState(false);
  const [suPassword, setSuPassword] = useState("");
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [siLoading, setSiLoading] = useState(false);
  const [suLoading, setSuLoading] = useState(false);

  const handleSignIn = useCallback(() => {
    setSiLoading(true);
    setTimeout(() => setSiLoading(false), 1200);
  }, []);

  const handleSignUp = useCallback(() => {
    setSuLoading(true);
    setTimeout(() => {
      setSuLoading(false);
      setSignupSuccess(true);
    }, 1200);
  }, []);

  return (
    <div
      id="auth-overlay"
      className={open ? "open" : ""}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div id="auth-modal-box">
        <button className="modal-x" onClick={onClose} aria-label="Close">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        {/* ══ LEFT PANEL ══ */}
        <div className="modal-left">
          <div className="modal-left-logo">
            <Image
              src={logo}
              alt="Draft Creator"
              style={{ height: "42px", width: "auto", objectFit: "contain" }}
              onError={(e) => {
                const el = e.currentTarget;
                el.outerHTML = `<span style="font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:500;color:#111117;">draft <em style="font-style:normal;color:#1B2D5B">C</em>reator</span>`;
              }}
            />
          </div>
          <div className="modal-left-mid">
            <div className="modal-left-h">
              Legal contracts,<br />
              <em>done right.</em>
            </div>
            <div className="modal-left-sub">
              Join thousands of individuals, freelancers, and businesses creating legally valid agreements on Draft Creator.
            </div>
            <div className="modal-feat-list">
              {[
                { strong: "AI Drafting", rest: " — contract ready in 5 minutes" },
                { strong: "WhatsApp Review", rest: " — share, comment, approve" },
                { strong: "Aadhaar OTP Signing", rest: " — IT Act 2000 valid" },
                { strong: "e-Stamp & Notarisation", rest: " — all 28 states" },
                { strong: "Encrypted Vault", rest: " — AES-256 secure storage" },
              ].map((item, i) => (
                <div className="modal-feat-item" key={i}>
                  <div className="modal-feat-check">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <div className="modal-feat-text"><strong>{item.strong}</strong>{item.rest}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-left-bottom">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            IT Act 2000 compliant · 256-bit encrypted · Pan-India
          </div>
        </div>

        {/* ══ RIGHT PANEL ══ */}
        <div className="modal-right">
          <div className="modal-form-box">
            {/* Tabs */}
            <div className="auth-tabs">
              <button className={`auth-tab${tab === "signin" ? " active" : ""}`} onClick={() => setTab("signin")}>Sign In</button>
              <button className={`auth-tab${tab === "signup" ? " active" : ""}`} onClick={() => setTab("signup")}>Create Account</button>
            </div>

            {/* ── SIGN IN ── */}
            <div className={`form-panel${tab === "signin" ? " active" : ""}`}>
              <div className="form-title">Welcome back</div>
              <div className="form-sub">Sign in to your Draft Creator account</div>

              <div className="form-field">
                <label htmlFor="si-email">Email Address</label>
                <div className="form-field-wrap">
                  <svg className="form-field-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  <input type="email" id="si-email" placeholder="you@company.com" autoComplete="email" />
                </div>
              </div>

              <div className="form-field">
                <div className="forgot-row">
                  <label htmlFor="si-password" style={{ fontSize: "12px", fontWeight: 600 }}>Password</label>
                  <a href="#" className="forgot-link">Forgot password?</a>
                </div>
                <div className="form-field-wrap">
                  <svg className="form-field-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                  <input type={siPwVisible ? "text" : "password"} id="si-password" placeholder="Enter your password" autoComplete="current-password" />
                  <button
                    className="pw-toggle"
                    type="button"
                    onClick={() => setSiPwVisible((v) => !v)}
                    tabIndex={-1}
                    style={{ position: "absolute", right: "14px", background: "none", border: "none", color: "var(--ink-40)", display: "flex", alignItems: "center" }}
                  >
                    {siPwVisible
                      ? <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" width={16} height={16}><path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
                      : <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" width={16} height={16}><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    }
                  </button>
                </div>
              </div>

              <button className={`btn-submit${siLoading ? " loading" : ""}`} onClick={handleSignIn}>
                <span className="btn-text">Sign In →</span>
                <div className="spinner" />
              </button>

              <div className="divider"><div className="divider-line"/><span className="divider-text">or continue with</span><div className="divider-line"/></div>

              <div style={{ display: "flex", gap: "10px" }}>
                <a href="#" className="btn-google" style={{ flex: 1 }}>
                  <svg viewBox="0 0 24 24" fill="none" width={18} height={18}><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Google
                </a>
                <a href="#" className="btn-google" style={{ flex: 1 }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                  GitHub
                </a>
              </div>

              <div className="switch-link">
                Don&apos;t have an account? <a href="#" onClick={(e) => { e.preventDefault(); setTab("signup"); }}>Create one →</a>
              </div>
            </div>

            {/* ── SIGN UP ── */}
            <div className={`form-panel${tab === "signup" ? " active" : ""}`}>
              <div className="form-title">Create account</div>
              <div className="form-sub">Choose your account type to get started</div>

              {/* User Type Toggle */}
              <div className="type-toggle">
                <button
                  className={`type-btn${userType === "individual" ? " selected" : ""}`}
                  onClick={() => setUserType("individual")}
                >
                  <div className="type-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                  </div>
                  <span className="type-label">Individual</span>
                  <span className="type-desc">Personal use, freelancers &amp; consultants</span>
                </button>
                <button
                  className={`type-btn${userType === "corporate" ? " selected" : ""}`}
                  onClick={() => setUserType("corporate")}
                >
                  <div className="type-icon">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  </div>
                  <span className="type-label">Corporate</span>
                  <span className="type-desc">Business, startup, law firm or CA</span>
                </button>
              </div>

              {signupSuccess ? (
                <div className="success-box show">
                  <div className="success-icon"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                  <div className="success-title">Account created!</div>
                  <div className="success-sub">We&apos;ve sent a verification link to your email. Please verify to activate your account and start drafting contracts.</div>
                </div>
              ) : (
                <>
                  <div className="form-section">
                    {/* Personal Details */}
                    <div className="field-group-label">Personal Details</div>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="su-fname">First Name</label>
                        <div className="input-wrap">
                          <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                          <input type="text" id="su-fname" placeholder="Rahul" autoComplete="given-name" />
                        </div>
                      </div>
                      <div className="field">
                        <label htmlFor="su-lname">Last Name</label>
                        <div className="input-wrap">
                          <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                          <input type="text" id="su-lname" placeholder="Sharma" autoComplete="family-name" />
                        </div>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="su-email">Email Address</label>
                      <div className="input-wrap">
                        <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        <input type="email" id="su-email" placeholder="you@email.com" autoComplete="email" />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="su-mobile">Mobile Number</label>
                      <div className="phone-wrap">
                        <select className="country-code" id="su-country" style={{ padding: "0 10px 0 12px", width: "90px", height: "46px", background: "var(--snow)", border: "1.5px solid var(--border)", borderRadius: "10px", outline: "none", fontSize: "13.5px", fontFamily: "inherit", color: "var(--ink)", appearance: "none" }}>
                          <option value="+91">🇮🇳 +91</option>
                          <option value="+1">🇺🇸 +1</option>
                          <option value="+44">🇬🇧 +44</option>
                          <option value="+971">🇦🇪 +971</option>
                          <option value="+65">🇸🇬 +65</option>
                        </select>
                        <div className="input-wrap" style={{ flex: 1 }}>
                          <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                          <input type="tel" id="su-mobile" placeholder="98765 43210" autoComplete="tel" />
                        </div>
                      </div>
                      <div className="field-hint">Used for OTP verification when signing contracts</div>
                    </div>

                    {/* Corporate Fields */}
                    {userType === "corporate" && (
                      <div className="corporate-fields show">
                        <div className="field-group-label" style={{ marginTop: "6px" }}>Company Details</div>
                        <div className="field">
                          <label htmlFor="su-company">Company / Firm Name</label>
                          <div className="input-wrap">
                            <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                            <input type="text" id="su-company" placeholder="Acme Pvt Ltd" />
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor="su-gst">GST Number <span style={{ color: "var(--ink-40)", fontWeight: 300 }}>(optional)</span></label>
                          <div className="input-wrap">
                            <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/></svg>
                            <input type="text" id="su-gst" placeholder="22AAAAA0000A1Z5" style={{ textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }} />
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor="su-designation">Your Role / Designation</label>
                          <div className="input-wrap">
                            <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                            <input type="text" id="su-designation" placeholder="Founder, Legal Head, CA…" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Password */}
                    <div className="field-group-label" style={{ marginTop: "6px" }}>Security</div>
                    <div className="field">
                      <label htmlFor="su-password">Create Password</label>
                      <div className="input-wrap">
                        <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                        <input
                          type={suPwVisible ? "text" : "password"}
                          id="su-password"
                          placeholder="Min. 8 characters"
                          value={suPassword}
                          onChange={(e) => setSuPassword(e.target.value)}
                        />
                        <button
                          className="pw-toggle"
                          type="button"
                          onClick={() => setSuPwVisible((v) => !v)}
                          tabIndex={-1}
                          style={{ position: "absolute", right: "14px", background: "none", border: "none", color: "var(--ink-40)", display: "flex", alignItems: "center" }}
                        >
                          {suPwVisible
                            ? <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" width={16} height={16}><path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
                            : <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" width={16} height={16}><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                          }
                        </button>
                      </div>
                      <PwStrengthBar password={suPassword} />
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="terms-row">
                    <input type="checkbox" id="su-terms" style={{ width: "16px", height: "16px", borderRadius: "4px", padding: 0, flexShrink: 0, marginTop: "2px", accentColor: "var(--ink)" }} />
                    <label htmlFor="su-terms" className="terms-text">
                      I agree to Draft Creator&apos;s <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>. I understand that my contracts are stored securely and I am responsible for their legal accuracy.
                    </label>
                  </div>

                  <button className={`btn-submit${suLoading ? " loading" : ""}`} onClick={handleSignUp} style={{ marginTop: "8px" }}>
                    <span className="btn-text">Create Account →</span>
                    <div className="spinner" />
                  </button>

                  <div className="divider"><div className="divider-line"/><span className="divider-text">or continue with</span><div className="divider-line"/></div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <a href="#" className="btn-google" style={{ flex: 1 }}>
                      <svg viewBox="0 0 24 24" fill="none" width={18} height={18}><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                      Google
                    </a>
                    <a href="#" className="btn-google" style={{ flex: 1 }}>
                      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                      GitHub
                    </a>
                  </div>

                  <div className="switch-link">
                    Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setTab("signin"); }}>Sign in →</a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
