export default function DCFooter() {
  return (
    <footer>
      <div className="foot-top">
        {/* Logo + desc + socials */}
        <div>
          <a href="/" className="foot-logo">
            draft <span style={{ color: "#3B5BA5" }}>C</span>reator
          </a>
          <p className="foot-desc">India&apos;s first end-to-end AI contract platform. From blank page to notarised agreement — in under 60 minutes. IT Act 2000 compliant.</p>
          <div className="foot-socials">
            <a href="#" className="foot-social" aria-label="Twitter">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
            </a>
            <a href="#" className="foot-social" aria-label="LinkedIn">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="foot-social" aria-label="Instagram">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Product */}
        <div>
          <div className="foot-col-title">Product</div>
          <ul className="foot-links">
            <li><a href="#features">AI Drafting</a></li>
            <li><a href="#">WhatsApp Review</a></li>
            <li><a href="#">OTP e-Signing</a></li>
            <li><a href="#">e-Stamp Procurement</a></li>
            <li><a href="#">e-Notarisation</a></li>
            <li><a href="#">Contract Vault</a></li>
            <li><a href="#">Developer API</a></li>
          </ul>
        </div>

        {/* Templates */}
        <div>
          <div className="foot-col-title">Templates</div>
          <ul className="foot-links">
            <li><a href="#">Rental & Property</a></li>
            <li><a href="#">Employment & HR</a></li>
            <li><a href="#">Freelance & Services</a></li>
            <li><a href="#">Business & Startups</a></li>
            <li><a href="#">Legal & Personal</a></li>
            <li><a href="#">View All 100+</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <div className="foot-col-title">Resources</div>
          <ul className="foot-links">
            <li><a href="#">Help Centre</a></li>
            <li><a href="#">Legal Guides</a></li>
            <li><a href="#">API Documentation</a></li>
            <li><a href="#">Video Walkthroughs</a></li>
            <li><a href="#">WhatsApp Support</a></li>
            <li><a href="#">State-wise Stamp Duty</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <div className="foot-col-title">Company</div>
          <ul className="foot-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press & Media</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
      </div>

      <div className="foot-bottom">
        <div className="foot-copy">© 2025 Draft Creator Technologies Pvt. Ltd. · All rights reserved.</div>
        <div className="foot-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
