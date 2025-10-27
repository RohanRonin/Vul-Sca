# WebDefend - Design Guidelines

## Design Approach

**Hybrid Approach**: Design system foundation with reference-based polish, drawing inspiration from Linear (clean technical aesthetic), Stripe (trust and professionalism), and Vercel (developer-focused clarity). This security-focused SaaS requires both functional clarity and visual credibility to establish trust with business users.

## Core Design Principles

1. **Technical Clarity**: Information hierarchy that makes complex security data immediately understandable
2. **Trust Through Polish**: Professional execution that conveys reliability and expertise
3. **Data-First Design**: Visualizations and metrics take center stage without overwhelming users
4. **Efficient Workflows**: Minimize clicks between critical actions (initiate scan, view results, download reports)

---

## Typography System

### Font Families
- **Primary**: Inter (Google Fonts) - Clean, modern sans-serif for UI and body text
- **Monospace**: JetBrains Mono (Google Fonts) - For technical content, URLs, code snippets, vulnerability identifiers

### Type Scale
- **Hero Headings**: text-5xl to text-6xl, font-bold (Landing page hero, major section headers)
- **Page Titles**: text-3xl to text-4xl, font-bold (Dashboard headers, "Scan Results")
- **Section Headers**: text-2xl, font-semibold (Card titles, "Recent Scans")
- **Subsections**: text-xl, font-semibold (Categories within results)
- **Body Large**: text-lg (Emphasis paragraphs, primary descriptions)
- **Body Default**: text-base (Standard UI text, descriptions)
- **Body Small**: text-sm (Secondary info, metadata, timestamps)
- **Labels/Captions**: text-xs, uppercase tracking-wide (Form labels, status badges)

---

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Tight spacing: space-y-2, gap-2 (within components)
- Standard spacing: space-y-4, gap-4, p-4 (between related elements)
- Section spacing: space-y-8, gap-8, p-8 (between major sections)
- Page-level spacing: py-12, py-16, py-20 (section padding)

### Container Strategy
- **Dashboard Layouts**: Full-width with max-w-7xl centered container
- **Content Pages**: max-w-6xl for comfortable reading
- **Forms**: max-w-2xl for focused interaction
- **Landing Sections**: Full-bleed with inner max-w-7xl

### Grid Patterns
- **Dashboard Metrics**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 (stat cards)
- **Feature Display**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 (pricing tiers, features)
- **Scan Results**: Single column with nested grids for vulnerability details
- **Mobile**: Always collapse to single column (grid-cols-1)

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed/sticky header with backdrop-blur
- Logo left, primary nav center, user menu + CTA right
- Height: h-16
- Padding: px-6
- Border bottom: border-b with subtle divider

**Dashboard Sidebar** (if implemented):
- Width: w-64 on desktop, hidden on mobile (drawer menu)
- Fixed position with main content margin
- Navigation items with icons + labels
- Active state: subtle background, border-l-4 accent

### Cards
**Standard Card**:
- Border: border with rounded-lg
- Padding: p-6
- Shadow: shadow-sm with hover:shadow-md transition
- Background: Neutral surface

**Metric/Stat Cards**:
- Compact padding: p-4 to p-6
- Large number display: text-3xl font-bold
- Label: text-sm
- Optional trend indicator (↑↓ icons with percentages)

**Scan Result Cards**:
- Border-l-4 with severity color coding (accent on left edge)
- Structured layout: Title → Severity Badge → Description → Fix Recommendation
- Collapsible details section
- Monospace font for technical identifiers

### Forms
**Input Fields**:
- Height: h-10 to h-12
- Padding: px-4
- Border: border-2 with focus:border-accent
- Rounded: rounded-lg
- Placeholder styling with reduced opacity
- Labels: text-sm font-medium mb-2

**Buttons**:
**Primary**: Solid fill, px-6 py-3, rounded-lg, font-medium, shadow-sm
**Secondary**: Border variant, same sizing
**Tertiary**: Text-only with hover background
**Icon Buttons**: Square (h-10 w-10), rounded-lg, centered icon

**When buttons overlay images** (hero sections): Apply backdrop-blur-sm and semi-transparent background

### Data Visualization
**Charts** (using Recharts):
- Bar charts for vulnerability counts by severity
- Line charts for scan history over time
- Pie/Donut charts for vulnerability distribution
- Maintain consistent sizing: Standard chart height h-64 to h-80
- Legends positioned top-right or bottom
- Grid lines: subtle, minimal

**Tables**:
- Zebra striping for scan history
- Compact row height: h-12 to h-14
- Headers: font-semibold with background differentiation
- Responsive: collapse to card layout on mobile

### Status & Badges
**Severity Badges**:
- Pill shape: rounded-full px-3 py-1
- Text: text-xs font-semibold uppercase
- Variants: Critical (urgent), High, Medium, Low, Info
- Icon prefix for quick scanning

**Status Indicators**:
- Scanning: Animated pulse
- Complete: Checkmark icon
- Failed: Alert icon
- Inline with text or standalone

### Overlays
**Modals**:
- Max-width: max-w-2xl for detailed views, max-w-md for confirmations
- Padding: p-6 to p-8
- Backdrop: Semi-transparent overlay with backdrop-blur
- Rounded: rounded-xl
- Header: Close button top-right

**Tooltips**:
- Small: max-w-xs, p-2, text-sm
- Positioned contextually
- Arrow pointer
- Brief, actionable help text

---

## Page-Specific Layouts

### Landing Page
**Hero Section** (Full viewport):
- Large hero image: High-quality security/technology visual (network visualization, shield imagery, or abstract tech pattern)
- Overlay gradient for text legibility
- Centered content: Headline (text-5xl md:text-6xl font-bold) + Subheading (text-xl) + CTA buttons
- Buttons with backdrop-blur-sm on image background
- Height: min-h-screen with flex centering

**Features Section** (Multi-column):
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Icon + Title + Description cards
- Icons from Heroicons (shield, chart-bar, lightning-bolt, bell)
- Padding: py-20

**How It Works** (Timeline/Steps):
- Vertical flow on mobile, horizontal on desktop
- Numbered steps (1-4): Input URL → Scan → AI Analysis → Get Report
- Illustrations or iconography for each step
- Connector lines between steps

**Pricing Section**:
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Card-based tiers with featured tier highlighted (Pro plan)
- Clear feature lists with checkmarks
- Pricing: Large numbers (text-4xl) with currency
- CTA per plan

**Trust/Social Proof**:
- Security badges (GDPR, ISO)
- Testimonials: 2-column grid on desktop
- Optional: Client logos if available

### Dashboard
**Layout Structure**:
- Top: Welcome header + Quick actions (New Scan button prominent)
- Metrics row: 4-column grid (Total Scans, Critical Issues, Sites Protected, Last Scan)
- Main content: 2-column layout (Recent Scans list + Vulnerability Chart)
- Charts: Recharts bar/line visualizations

**Scan Results Page**:
- Header: Site URL (monospace), scan date, overall status
- Summary Cards: Vulnerability counts by severity (4-column grid)
- Detailed Results: Single column list
- Each vulnerability: Expandable card with Fix Recommendation section
- Action buttons: Download Report (primary), Re-scan (secondary)

### Scan Interface
- Centered form: max-w-2xl
- Large input field for URL entry
- Scan button: Large, prominent (primary style)
- Scan configuration options (frequency, notifications) in collapsible section
- Real-time feedback during scan with progress indicator

---

## Images

**Hero Section**: Large, full-width background image depicting digital security concepts - network visualization, abstract shield/lock imagery, or cybersecurity dashboard mockup. Should convey technical sophistication and protection. Apply gradient overlay (dark to transparent) for text legibility.

**Features Section**: Optional icon-based illustrations or small supporting images for each feature card - consider abstract iconography over photos.

**How It Works**: Diagram-style illustrations or simple iconography showing the scanning workflow.

---

## Animations & Interactions
Use sparingly for purpose, not decoration:
- Scan progress: Smooth loading states with progress bar
- Chart reveals: Gentle fade-in on scroll (intersection observer)
- Card hover: Subtle shadow elevation (shadow-sm → shadow-md)
- Button states: Quick scale or brightness shifts
- **No** parallax, **no** complex scroll-triggered animations

---

## Accessibility
- All interactive elements: Minimum 44x44px touch targets
- Form inputs: Proper labels and error messaging
- Chart data: Alternative text descriptions for screen readers
- Keyboard navigation: Focus states visible and logical tab order
- Color contrast: Ensure all text meets WCAG AA standards