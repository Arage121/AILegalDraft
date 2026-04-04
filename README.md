# ⚖️ Draft Creator

**India's First AI-Powered Execution-First Legal Platform.**

Move from a blank page to a notarized agreement in under 60 minutes. Draft Creator streamlines the entire legal lifecycle—from initial drafting and counterparty review to Aadhaar-linked e-signing, stamp duty procurement, and video-KYC notarization—all within a single, unified workflow.

---

## 🚀 Key Features

- **🤖 AI-Powered Drafting**: Describe your deal in plain language. Get a complete, legally structured contract tailored to Indian law in under 5 minutes.
- **📱 WhatsApp & Email Review**: Share drafts instantly with any party. They can review, comment, and approve without needing to install an app.
- **✍️ OTP-Based e-Signing**: Secure, Aadhaar-linked signatures. Fully compliant with IT Act 2000, Section 5, featuring a complete cryptographic audit trail.
- **📜 Digital e-Stamping**: Automatic stamp duty calculation and SHCIL API integration. Get state-specific digital stamp paper delivered to your dashboard instantly.
- **🎥 Video e-Notarisation**: Remote notarization with empanelled notaries via Video-KYC. Digital seals are valid across all Indian courts.
- **🛡️ Secure Contract Vault**: AES-256 encrypted storage for all signed documents, with expiry alerts and access-controlled sharing.

---

## 🛠️ Tech Stack

Built with a modern, high-performance web stack:

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router Architecture)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## 🛤️ How It Works

1.  **Draft**: Use AI to generate a legally sound agreement based on your specific requirements.
2.  **Review**: Collaborate with counterparties via simple links (WhatsApp/Email).
3.  **Execute**: Pay stamp duty, e-Sign with Aadhaar, and get it notarized—all online.

---

## 📂 Project Structure

```text
ai-legal-draft/
├── app/
│   ├── (marketing)/       # Marketing landing page & components
│   │   ├── components/    # Reusable UI sections (Hero, Features, FAQ, etc.)
│   │   ├── assets/        # Branding assets and images
│   │   ├── layout.tsx     # Marketing-specific layout
│   │   └── page.tsx       # Main landing page (SSR + Client Interactivity)
│   ├── globals.css        # Global styles & Tailwind 4 configurations
│   └── layout.tsx         # Root application layout
├── public/                # Static assets
├── next.config.ts         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
```

---

## 🚦 Getting Started

### Prerequisites

- Node.js (Latest LTS version recommended)
- npm, yarn, or pnpm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/ai-legal-draft.git
    cd ai-legal-draft
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧩 Architecture

The project follows a **Hybrid Rendering Strategy**:

- **Server Components (SSR)**: High-performance delivery of static marketing sections (Trust Strip, How We Work, FAQ) to ensure optimal SEO and initial load speed.
- **Client Components**: Interactive elements like the `AuthModal`, `DraftModal`, and `DCNavbar` utilize React Context and Framer Motion for a premium, app-like experience.
- **Lazy Loading**: Heavy interactive components (like modals) are dynamically loaded to keep the initial JavaScript bundle minimal.

---

## 📜 License

This project is [MIT Licensed](LICENSE). (Adjust if using a different license)

---

## 🤝 Support

For any questions, reach out to **[EMAIL_ADDRESS]** or connect with us on WhatsApp.

---
*Built with ❤️ for the Indian Legal Community.*
