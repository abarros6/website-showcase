# Portfolio Showcase Website Spec

## Vision
A single cohesive website that feels like **multiple radically different sites** as the user scrolls. Each section has a distinct aesthetic, color scheme, typography treatment, and scroll interaction. The site demonstrates the breadth of design work you can deliver to clients while maintaining a coherent navigation structure.

---

## Overall Architecture

### Tech Stack
- **HTML5 + CSS3** (vanilla, no frameworks initially)
- **JavaScript (ES6+)** for scroll event listeners and DOM manipulation
- **GSAP** (GreenSock Animation Platform) or vanilla `Intersection Observer` API for scroll triggers
- **Responsive design**: mobile-first, tested at 320px, 768px, 1440px+

### Key Constraints
- Single-page application (smooth scroll, section-based navigation)
- Fast load time: optimize images, lazy load off-screen content
- Accessibility: semantic HTML, ARIA labels, keyboard navigation
- SEO-friendly: proper heading hierarchy, meta tags, schema markup

---

## Section Breakdown

### 1. Landing / Hero Section
**Aesthetic**: Minimal, bold, contemporary  
**Color Scheme**: Dark background (near-black) with one accent color (e.g., electric blue or lime)  
**Vibe**: Startup/tech-forward, spacious, dramatic

#### Content
- Large animated headline (e.g., "I Design Websites That Feel Like Anything")
- Animated subtitle with cursor blinking or word reveal animation
- Scroll prompt (e.g., "↓ Scroll to explore" with fade-in/out pulsing)
- Optional: animated background (e.g., moving gradients, generative shapes, particles)

#### Scroll Effects
- **Parallax text**: Headline moves slower than scroll speed, creating depth
- **Fade-in cascade**: Subtitle fades in after headline settles
- **Scroll-triggered reveal**: CTA button slides up as user scrolls
- **Transition to next section**: Background color shifts subtly as you near the gallery

#### Components
```
[ Hero Container ]
  - Logo / Navigation (fixed or sticky header)
  - H1 Animated Headline (GSAP text scramble or word-by-word reveal)
  - Subtitle (staggered letter animation)
  - Scroll indicator (pulsing arrow)
  - Optional: animated background shape or gradient
```

#### Styling Notes
- Font: Use a modern sans-serif (e.g., Inter, Space Grotesk, or system fonts)
- Hero height: 100vh (full viewport)
- Headline font size: 56px–72px (mobile: 32px–40px)
- Accent color: 1 bright color, used sparingly for visual impact

---

### 2. Portfolio Gallery Section
**Aesthetic**: Modern card-based layout with sophisticated hover effects  
**Color Scheme**: Clean white/light gray background, accent colors per project  
**Vibe**: Professional, gallery-like, showcases variety

#### Content
- Grid of 3–4 project cards (responsive: 1 col mobile, 2 cols tablet, 3–4 cols desktop)
- Each card displays: project thumbnail, project name, category/tags, brief description
- On hover: card expands, description reveals, overlay appears with "View Project" CTA
- Optional: carousel or masonry layout for visual interest

#### Scroll Effects
- **Horizontal slide-in**: Cards enter from left/right as they become visible
- **Staggered animation**: Each card animates with a slight delay (0.1s between cards)
- **Scale + fade**: Cards start at 0.8× opacity and scale to 1 as they enter viewport
- **Hover lift**: Card shadows deepen, slight translate-y on hover (2D shadow effect)

#### Components
```
[ Gallery Container ]
  - Grid wrapper (CSS Grid or Flexbox, `auto-fit` or `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))`)
  - Project Card (repeating) x6–12
    - Project image (background-image or <img>)
    - Overlay (hidden, appears on hover)
    - Title, Category, Description
    - CTA button ("View Case Study")
  - Optional: Filter buttons (all, web design, branding, etc.)
  - Optional: Project count or category selector
```

#### Styling Notes
- Card width: ~280px–360px (responsive)
- Image aspect ratio: 16:9 or 4:3
- Hover state: subtle shadow boost, slight scale, overlay fade-in
- Transition timing: 300–400ms for smooth feel
- Gap between cards: 20px–24px

---

### 3. Services / What I Offer Section
**Aesthetic**: Bold, contrasting (choose: brutalist grid, neon-inspired, glassmorphism, or retro)  
**Color Scheme**: High contrast (dark + neon, or muted + one bright accent)  
**Vibe**: Unconventional, striking, memorable

#### Content
- Service cards or blocks highlighting what you offer (e.g., "Web Design", "UX Strategy", "Brand Design", "Full-Stack Dev")
- Each service has: icon, heading, 2–3 line description, optional skill tags
- Layout: grid (2×2 or 3-column) or horizontal scroll list (on mobile, shifts horizontally)

#### Scroll Effects
- **Horizontal parallax**: Content shifts horizontally as you scroll vertically (creating a visual "tilt" effect)
- **Scale on scroll**: Cards grow as they enter viewport
- **Rotation + opacity**: Cards rotate slightly and fade in sequentially
- **Text animation**: Service descriptions animate in letter-by-letter or word-by-word on scroll

#### Components
```
[ Services Container ]
  - Section background (distinct from gallery)
  - Service Card (repeating) x4–6
    - Icon (SVG or Tabler icon)
    - Service Name (H3)
    - Description (2–3 lines)
    - Skill tags (optional, e.g., "React", "Figma", "Framer")
  - Optional: background pattern or accent shape
```

#### Styling Notes
- Choose one cohesive aesthetic (brutalism, neon, glassmorphism, retro, minimalist)
- Font treatment: consider a display font for service names (e.g., IBM Plex Serif, Playfair Display)
- Icon size: 32px–48px
- Card gap: 16px–24px
- Consider a background texture or pattern (but keep it subtle)

#### Aesthetic Suggestions
**Option A – Brutalist**: Raw borders, monospace headings, high contrast, bold lines
**Option B – Neon**: Dark background, glowing text/borders (CSS `text-shadow` or `box-shadow`), electric accent colors
**Option C – Glassmorphism**: Semi-transparent cards, `backdrop-filter: blur()`, subtle gradients
**Option D – Retro**: Warm colors, serif fonts, rounded corners, vintage gradients (80s/90s vibe)

---

### 4. About / Approach Section
**Aesthetic**: Warm, organic, design-forward (asymmetrical layout, varied typography)  
**Color Scheme**: Earthy tones, warm neutrals, 1–2 accent colors  
**Vibe**: Personal, thoughtful, approachable

#### Content
- Brief "About" statement (1–2 paragraphs)
- Visual element: photo, illustration, or abstract shape
- "My Approach" subsection: 3–4 key principles or pillars
- Optional: timeline, stats, or testimonials

#### Scroll Effects
- **Text reveal**: Paragraphs fade in as they scroll into view (using clip-path or opacity)
- **Sticky sidebar**: A visual accent (e.g., a quote, stat, or illustration) stays "stuck" while text scrolls past
- **Parallax text + image**: Text and accompanying image move at different speeds
- **Counter animation**: Numbers or stats "count up" as they enter viewport

#### Components
```
[ About Container ]
  - Two-column layout (image + text, desktop; stacked mobile)
  - Left column: image or illustration (fixed or parallax)
  - Right column:
    - "About" H2 + body text
    - "My Approach" section with cards/pills (3–4 items)
    - Each pillar: icon, title, description
  - Optional: floating accent shape (decorative SVG)
```

#### Styling Notes
- Use an asymmetrical grid: e.g., 40% image + 60% text
- Typography: mix serif (body) with sans-serif (headings) for sophistication
- Colors: limit to 2–3 warm accent colors
- Whitespace: generous spacing around text blocks
- Image: can be a photo, illustration, or abstract shape (SVG gradient, mesh, etc.)

---

### 5. CTA / Get In Touch Section
**Aesthetic**: High-contrast, interactive, modern (can be opposite of hero: light bg if hero is dark)  
**Color Scheme**: Primary accent + contrasting secondary  
**Vibe**: Action-oriented, friendly, conversational

#### Content
- Headline: "Let's Work Together" or similar
- Optional: social proof (testimonial, badge, stats)
- Contact form or direct CTA buttons (email, LinkedIn, calendar link)
- Optional: animated background or interactive element

#### Scroll Effects
- **Slide-up entrance**: Form/CTA slides up as you scroll down
- **Stagger form fields**: Input fields animate in one at a time
- **Interactive hover states**: Buttons pulse, inputs focus with color transitions
- **Success animation**: On form submission, confirm message animates in (confetti, check mark, etc.)

#### Components
```
[ CTA Container ]
  - Section background (distinct, high-contrast)
  - H2 Headline
  - Optional: testimonial or social proof
  - Contact Form
    - Name input
    - Email input
    - Message textarea
    - Submit button (with loading state)
  - Alternative CTAs: Email link, LinkedIn, Calendar link (Calendly/Cal.com embed)
  - Optional: animated success state post-submission
```

#### Styling Notes
- Form inputs: 44px height, clear labels, proper spacing
- Submit button: large, obvious, with hover/active states
- Success message: full-page overlay or inline confirmation (your choice)
- Optional: background animation or particle effect during form interaction

---

## Navigation & Header

### Header (Sticky or Fixed)
- Logo/Name (left)
- Navigation links (right): Home, Portfolio, Services, About, Contact
- Optional: dark/light mode toggle
- Mobile: hamburger menu collapsing nav items

### Scroll Behavior
- Smooth scroll (CSS `scroll-behavior: smooth` or JS library)
- Active link indicator (highlight current section in nav as user scrolls)

---

## Animation & Scroll Effects Library

### Tools
Use **Intersection Observer API** (vanilla JS) or **GSAP** for scroll-triggered animations.

### Common Patterns to Implement

1. **Fade-in on scroll**: Element opacity goes from 0 to 1 as it enters viewport
2. **Slide-in**: Element translates from off-screen to final position (left, right, up, down)
3. **Scale pop**: Element starts at 0.8 or 0.9 scale, animates to 1
4. **Stagger animation**: Multiple elements animate in sequence (0.1s–0.2s delay between each)
5. **Parallax**: Element moves at different speed than scroll (e.g., 0.5× scroll speed)
6. **Horizontal shift on vertical scroll**: Content tilts/shifts horizontally while scrolling vertically
7. **Clip-path reveal**: Text or image reveals via animated clip-path (e.g., rectangle grows from 0 to 100%)
8. **Text scramble / letter reveal**: Text animates in letter-by-letter or scrambles before settling
9. **Counter / number animation**: Numbers count up from 0 to final value (e.g., 0 → 500 over 1s)
10. **Hover lift**: Card or button elevates slightly on hover (subtle translateY or shadow change)

### Performance Optimization
- Use `will-change: transform, opacity` sparingly (on animated elements)
- Prefer CSS animations + transforms over JS for heavy animations
- Debounce scroll listeners (or use Intersection Observer, which is built for this)
- Lazy-load images: use `loading="lazy"` attribute on <img> tags
- Minify & bundle CSS/JS

---

## Color Palettes (Recommendations)

### Section 1: Hero (Landing)
- Background: `#0a0a0a` (near-black)
- Accent: `#00ffff` or `#00ff88` (electric cyan or lime)
- Text: `#ffffff`

### Section 2: Gallery
- Background: `#f5f5f5` or `#ffffff`
- Accent: Varies per project (showcase versatility)
- Text: `#1a1a1a`

### Section 3: Services
Choose one cohesive palette:
- **Brutalist**: `#1a1a1a` bg, `#ffffff` borders, gray text
- **Neon**: `#0d0d0d` bg, `#ff00ff` / `#00ffff` glows, white text
- **Glassmorphism**: `#1a1a2e` bg, transparent cards, blue/purple accents
- **Retro**: `#fff5e1` bg, `#ff6b35` / `#f7931e`, warm browns

### Section 4: About
- Background: `#fffbf5` (warm off-white)
- Accent colors: `#d4a574` (tan), `#8b6f47` (brown)
- Text: `#2c2c2c`

### Section 5: CTA
- Background: `#001a33` (dark blue)
- Accent: `#ffcc00` (bright yellow) or primary brand color
- Text: `#ffffff`

---

## Typography

### Font Pairing Examples
1. **Modern tech**: Inter (headers) + Inter (body) ← single font family, clean
2. **Sophisticated**: IBM Plex Serif (headers) + Inter (body)
3. **Bold**: Space Grotesk (headers) + DM Sans (body)
4. **Warm**: Playfair Display (headers) + Outfit (body)
5. **Retro**: Courier Prime (headers + body, monospace feel) or Futura + Garamond

### Sizing Scale
- Hero H1: 56px–72px (mobile: 32px–40px)
- Section H2: 36px–48px (mobile: 24px–32px)
- Card H3: 18px–24px
- Body text: 16px–18px
- Small text: 12px–14px

### Line Heights
- Headlines: 1.1–1.2
- Body: 1.6–1.7
- Small text: 1.5

---

## Responsive Design Breakpoints

```css
/* Mobile First */
/* 320px–767px: Mobile */
/* 768px–1023px: Tablet */
/* 1024px+: Desktop */
```

### Key Adjustments
- **Hero height**: 100vh on desktop, 90vh on mobile (account for header)
- **Grid columns**: 1 col mobile, 2 cols tablet, 3–4 cols desktop
- **Font sizes**: Scale down proportionally on mobile (use `clamp()` for fluid scaling)
- **Spacing**: Reduce padding/margins on mobile (e.g., 1rem instead of 2rem)
- **Animations**: Consider `prefers-reduced-motion` for accessibility
- **Parallax**: Disable on mobile (can cause jank; use media query)

---

## Recommended Implementation Order

1. **HTML structure**: Build semantic skeleton (sections, headings, classes)
2. **Base CSS**: Colors, typography, spacing, responsive grid
3. **Section styling**: Style each section independently (hero, gallery, services, about, cta)
4. **Navigation & header**: Sticky header, smooth scroll, active link indicator
5. **Scroll animations**: Add Intersection Observer listeners
   - Hero: parallax + fade-in
   - Gallery: slide-in + stagger
   - Services: horizontal shift + scale
   - About: text reveal + sticky sidebar
   - CTA: slide-up + form field stagger
6. **Hover effects**: Card lifts, button states, text interactions
7. **Micro-interactions**: Button feedback, form validation, success states
8. **Optimization**: Image lazy-loading, minification, performance audit
9. **Testing**: Responsive design, accessibility (keyboard nav, screen reader), cross-browser

---

## Deliverables

- `index.html` — main structure
- `styles.css` — all styling (consider splitting into separate files per section for clarity)
- `scripts.js` — scroll listeners, animations, form handling
- `assets/` folder:
  - `images/` — project thumbnails, profile photo, icons
  - `icons/` — SVG icons (or use Tabler Icons CDN)
  - `fonts/` — custom fonts (or use system fonts / Google Fonts)

---

## Nice-to-Have Enhancements

- **Dark mode toggle**: JavaScript to swap color schemes
- **Form backend integration**: Formspree, EmailJS, or serverless function
- **Analytics**: Google Analytics or Plausible
- **SEO**: Meta tags, Open Graph, schema markup
- **Performance**: Service Worker for offline support, PWA manifest
- **CMS integration**: Optional: Contentful, Notion, or similar for portfolio projects
- **3D elements**: Spline or Three.js for interactive 3D models in hero or services section
- **Video background**: Muted autoplay video in hero (with fallback image)
- **Lottie animations**: Lightweight JSON animations for micro-interactions

---

## Accessibility Checklist

- [ ] Semantic HTML (use `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`)
- [ ] Proper heading hierarchy (H1 once, H2s for major sections)
- [ ] Alt text on all images
- [ ] ARIA labels on interactive elements (buttons, forms, icons)
- [ ] Keyboard navigation: Tab through all links and buttons
- [ ] Focus indicators: visible outline on focused elements
- [ ] Color contrast: WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] Animations: respect `prefers-reduced-motion` media query
- [ ] Form labels: associated `<label>` elements for inputs
- [ ] Skip link: optional "Skip to main content" link at top

---

## Performance Targets

- **Lighthouse**: 90+ (Performance, Accessibility, Best Practices, SEO)
- **Page load**: <3s on 4G
- **First Contentful Paint (FCP)**: <1.5s
- **Cumulative Layout Shift (CLS)**: <0.1
- **Time to Interactive (TTI)**: <3.5s

---

## Example Project Cards (Content Placeholder)

Each project card should include:
1. **Project name** (e.g., "E-Commerce Platform Redesign")
2. **Category** (Web Design, Branding, Full-Stack, etc.)
3. **Thumbnail image** (1200×900px or 16:9 ratio)
4. **Brief description** (2–3 sentences)
5. **Link to case study or live site** (optional on hover/click)
6. **Technologies used** (tags: React, Figma, Tailwind, etc.)

Example:
```
Project: "SaaS Dashboard UI Overhaul"
Category: UX/UI Design
Image: [dashboard.jpg]
Description: "Redesigned a complex analytics dashboard for a B2B SaaS platform, 
improving data clarity and user engagement by 40%."
Technologies: React, D3.js, Figma
Link: [case-study.html]
```

---

## Notes for Claude Code

- Start with a minimal, clean codebase
- Keep CSS organized (consider BEM naming convention: `.section__title`, `.card__image`, etc.)
- Use CSS custom properties for colors: `--color-hero-bg`, `--color-accent`, etc.
- Keep JS modular: separate functions for each scroll animation
- Test animations on actual devices (mobile, tablet, desktop)
- Use DevTools Performance tab to check for jank (aim for 60 FPS)
- Consider using a build tool later (Vite, Parcel) if adding complexity

---

## Timeline & Scope

**Phase 1** (v1.0): Core structure, basic animations, all 5 sections  
**Phase 2** (v1.1): Refinement, form integration, performance optimization  
**Phase 3** (v2.0): Enhanced interactions, 3D elements, CMS backend  

---

**Good luck! This site will be an excellent portfolio piece itself.** 🚀
