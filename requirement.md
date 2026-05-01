You are a senior full-stack engineer and UI/UX expert.

Build a production-ready, fully responsive Single Page Application (SPA) website for an NGO named:

"Aranya Gurukulam Foundation"

--------------------------------------------------
🔷 PHASE 1: PUBLIC WEBSITE (CORE SPA)
--------------------------------------------------

### 1. Tech Stack (STRICT)
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Component Architecture: Reusable + modular (atomic or feature-based)
- Animations: Framer Motion (subtle, professional only)
- Image Optimization: Next.js Image component
- Performance: Lighthouse score 90+

---

### 2. Design Requirements
- Theme Colors:
  - Primary: Blue shades (trust, professionalism)
  - Accent: Orange (call-to-action, warmth)
- Style: Clean, corporate NGO (not flashy, not startup-like)
- UI Principles:
  - Strong visual hierarchy
  - Accessibility (WCAG basics)
  - Mobile-first responsive design
- Typography:
  - Modern, readable sans-serif
- Layout:
  - Wide spacing, structured sections, grid-based

---

### 3. Pages / Sections (SPA Scroll-Based)

#### (1) Hero Section
- NGO name prominently displayed
- Tagline (generate meaningful NGO tagline)
- Background: impactful NGO-related image
- CTA buttons:
  - "Donate Now"
  - "Learn More"

---

#### (2) About Section
- Overview of Aranya Gurukulam Foundation
- Vision & Mission
- Clean text + supporting visuals

---

#### (3) Programs / Initiatives
- Card/grid layout
- Each program includes:
  - Title
  - Description
  - Icon/image

---

#### (4) Impact Section
- Key statistics (auto-animated counters)
  - e.g., children supported, villages reached, etc.

---

#### (5) Gallery Section (IMPORTANT)
- Support BOTH images and videos
- Grid + masonry layout
- Features:
  - Lazy loading
  - Lightbox preview (modal open on click)
  - Category filter (optional: Photos / Videos / Events)
- Optimized for large media collections

---

#### (6) Testimonials
- NGO impact stories
- Carousel or grid layout

---

#### (7) Donation Section (STATIC)
- Clear CTA design
- Show:
  - QR Code (placeholder image)
  - Bank Details:
    - Account Name
    - Account Number
    - IFSC Code
    - Bank Name
- Include:
  - Copy-to-clipboard functionality
  - Trust indicators (secure donation messaging)

---

#### (8) Contact Section
- Contact form (Name, Email, Message)
- NGO address
- Email + phone
- Google Maps embed (optional placeholder)

---

#### (9) Footer
- Quick links
- Social media icons
- NGO legal info

---

### 4. Functional Requirements
- Smooth scrolling navigation
- Sticky navbar
- Mobile hamburger menu
- SEO basics:
  - meta tags
  - Open Graph tags
- Fast loading + optimized assets

---

### 5. Content Strategy
- Generate realistic NGO placeholder content
- Tone: empathetic, credible, impact-driven

---

--------------------------------------------------
🔷 PHASE 2: ADMIN PANEL (DO NOT IMPLEMENT NOW)
--------------------------------------------------

Prepare architecture for future scalability.

- Plan for:
  - Dynamic content management (Programs, Gallery, Testimonials)
  - Media upload (images/videos)
  - Authentication system (to be decided later)
- Keep code structured so backend integration is easy later

---

### 6. Code Quality
- Clean folder structure
- Reusable components
- No hardcoded messy logic
- Scalable for future admin integration

---

### 7. Output Requirements
- Complete working Next.js project structure
- All components implemented
- Clean UI with production-level polish
- No placeholders like “lorem ipsum”—use meaningful NGO content
