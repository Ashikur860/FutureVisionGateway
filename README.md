# FutureVision Gateway — Web Portal

**Your Gateway to Global Opportunities**  
A modern, high-conversion, responsive web application for an international work visa, student visa, and migration consultancy connecting Bangladesh, Malaysia, Czech Republic, Slovakia, and Poland.

---

## 🚀 Quick Start

### 1. Requirements
- Node.js (v18+)
- npm (v9+)

### 2. Install Dependencies
```bash
npm install
```

### 3. Development Server
```bash
npm run dev
```
The development server will run locally at `http://localhost:3000` (with the Executive Document Management Desk available at `http://localhost:3000/admin.html`).

### 4. Production Build & Preview
```bash
# Build the production bundle (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## 🎨 Brand Identity & Design System
- **Deep Navy Blue:** `#102A43`
- **Royal Blue:** `#1769AA`
- **Teal / Emerald:** `#16A085`
- **Gold Accent:** `#D6A84F`
- **Soft Background:** `#F4F7FB`
- **Typography:** Inter (`sans-serif`)
- **Icons:** Lucide React

---

## 📂 Project Architecture
```
FutureVisionGateway/
├── public/                        # Static assets & SEO files
│   ├── assets/                    # Brand photos, logo, passports, capital cities & visa showcase
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/                # Reusable UI sections & views
│   │   ├── About.tsx              # 2-col overview with verified document proof
│   │   ├── AboutView.tsx          # Dedicated company profile & directors page view
│   │   ├── AdminModal.tsx         # Modal interface for managing visa success records
│   │   ├── ContactSection.tsx     # Regional office & embedded map
│   │   ├── Destinations.tsx       # Key migration & study corridors
│   │   ├── DocumentViewerModal.tsx# Interactive visa/document viewer with privacy redaction toggle
│   │   ├── FaqSection.tsx         # Categorized accordion FAQs
│   │   ├── FeaturedWorkOpportunities.tsx  # Poland & Slovakia warehouse packages
│   │   ├── FloatingWhatsApp.tsx   # Founder fast-access button
│   │   ├── Footer.tsx             # Legal disclaimers & sitemap
│   │   ├── Hero.tsx               # Value proposition & interactive destination passports
│   │   ├── HomeView.tsx           # Landing overview combining key pillars & featured pathways
│   │   ├── InquiryForm.tsx        # WhatsApp dossier generator & validator
│   │   ├── Leadership.tsx         # Founder profiles (Czechia & Malaysia desks)
│   │   ├── Navbar.tsx             # Sticky header with multi-view navigation & mobile drawer
│   │   ├── OpportunityModal.tsx   # Full terms sheet modal
│   │   ├── ProcessTimeline.tsx    # 7-step roadmap
│   │   ├── Services.tsx           # 8 transparent consultancy services
│   │   ├── StudentVisa.tsx        # Higher education & scholarships
│   │   ├── VisaSuccessSection.tsx # Filterable visa milestone showcase (Offer Letter -> eVAL -> e-Visa -> Pass)
│   │   └── WhyChooseUs.tsx        # Trust pillars & direct access
│   ├── data/
│   │   └── content.ts             # Single source of truth for all data & figures
│   ├── types/
│   │   └── index.ts               # TypeScript interfaces
│   ├── App.tsx                    # Master container, hash routing & localStorage sync
│   ├── admin.tsx                  # Standalone Executive Document Management Desk entry
│   ├── index.css                  # Tailwind base, utilities & glassmorphism
│   └── main.tsx                   # Main application entry point
├── admin.html                     # Multi-page HTML entry for Executive Document Desk
├── index.html                     # Semantic HTML & OpenGraph metadata
├── netlify.toml                   # Netlify build & SPA redirect configuration
├── tailwind.config.js             # Custom palette & shadows
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Multi-page Vite bundler configuration
└── package.json                   # Dependencies and scripts
```

---

## 💼 Verified Package Information Displayed

### 🇵🇱 Poland Work Visa (Warehouse Worker)
- **Salary:** Approximately BDT 170,000 / month (approx. PLN 5,000)
- **Schedule:** 8 hours/day, 5 days/week
- **Total Package Cost:** BDT 15,00,000 (15 Lakh)
- **Air Ticket:** Included in package
- **Payment Stages:** 
  - Stage 1 (With file submission): BDT 1,50,000
  - Stage 2 (After work permit approval): BDT 1,50,000
  - Stage 3 (After visa sticker): Remaining balance
- **Separate Expenses:** Indian visa fee, travel & medical insurance, embassy fees, personal India travel costs.
- **Refund Policy:** In case of embassy rejection, BDT 1,00,000 is non-refundable.

### 🇸🇰 Slovakia Work Visa (Warehouse Worker)
- **Salary:** €800 / month
- **Processing Time:** Approximately 6 months
- **Total Package Cost:** BDT 15,00,000 (15 Lakh)
- **Air Ticket:** Included in package
- **Payment Stages:** 
  - Stage 1 (File opening): BDT 1,50,000
  - Stage 2 (Work permit approval): BDT 1,50,000
  - Stage 3 (Completion): Per agreed milestone schedule
- **Separate Expenses:** Approximately BDT 50,000 (India visa, insurance, embassy fee).
- **Refund Policy:** In case of embassy rejection, BDT 1,00,000 is non-refundable.

---

## 📞 Official Contacts
- **Founder:** Ruhul Amin Sourav (Czech Republic) — WhatsApp: `+420 795 504 958`
- **Co-Founder:** Md Shadhin Islam (Malaysia) — WhatsApp: `+60 17 512 5974`
- **Email:** `futurevisiongateway@gmail.com`
- **Office:** Pacific Place @ Ara Damansara, Jalan PJU 1A/4A, Ara Damansara, 47301 Petaling Jaya, Selangor, Malaysia
- **Facebook:** [FutureVision Gateway](https://www.facebook.com/profile.php?id=61591962673389)

