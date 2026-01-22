# Liver Workbench Nuxt to React Migration Analysis

## Executive Summary
This document provides a comprehensive analysis of the Nuxt-based Liver Workbench website (`liver-workbench-website`) to inform the React/Vite port (`cfde-liver-workbench-portal`). The Nuxt implementation uses a modern, professional NIH-branded design with Tailwind CSS, featuring a fixed navigation header, comprehensive footer, and multiple specialized pages for displaying liver research data.

---

## Project Structure Overview

```
/liver-workbench-website/
├── app/
│   ├── app.vue                          # Root component with NuxtLayout
│   ├── layouts/
│   │   └── default.vue                  # Main layout wrapper
│   ├── components/
│   │   ├── AppHeader.vue                # Navigation header with dropdown
│   │   ├── AppFooter.vue                # Footer with links and NIH branding
│   │   ├── IconLiver.vue                # Custom SVG icons
│   │   ├── IconAnatomical.vue
│   │   ├── IconCell.vue
│   │   ├── IconMenu.vue
│   │   ├── IconClose.vue
│   │   ├── IconChevronDown.vue
│   │   ├── IconExternalLink.vue
│   │   ├── IconTwitter.vue
│   │   ├── IconGitHub.vue
│   │   └── IconLinkedIn.vue
│   ├── pages/
│   │   ├── index.vue                    # Home page (hero + features)
│   │   ├── about.vue                    # About page with team
│   │   ├── diseases.vue                 # Disease database page
│   │   ├── datasets.vue                 # Datasets listing page
│   │   ├── data-model.vue               # Data model architecture
│   │   ├── use-cases.vue                # Use cases & research applications
│   │   ├── outreach.vue                 # (Referenced but not shown)
│   │   └── liver-map/
│   │       ├── index.vue                # Liver map overview
│   │       ├── anatomical.vue           # Anatomical map detail
│   │       └── cell.vue                 # Cell atlas detail
│   └── assets/
│       └── css/
│           └── main.css                 # Global styles with @tailwind directives
├── nuxt.config.ts                       # Nuxt configuration
├── tailwind.config.js                   # Tailwind customizations
└── package.json
```

---

## UI Layout & Structure

### Global Layout (default.vue)
**Structure:**
- Flexbox column layout with `min-h-screen flex flex-col`
- `AppHeader` (sticky fixed positioning)
- `<main class="flex-1">` for flexible content area
- `AppFooter` (bottom)

**Key Points:**
- Header has 64px height on mobile (`h-16`), 80px on desktop (`lg:h-20`)
- Spacer div (`h-16 lg:h-20`) added after header to prevent content overlap
- Main content area expands to fill available space

---

## Component Architecture

### 1. AppHeader Component

**Positioning & Styling:**
- `fixed top-0 left-0 right-0 z-50` (sticky fixed header)
- `bg-white/95 backdrop-blur-md` (frosted glass effect)
- `border-b border-nih-gray-100 shadow-nav`

**Structure:**
```
<header>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 lg:h-20">
      <!-- Logo with gradient icon -->
      <!-- Desktop Navigation (hidden on mobile, visible on lg) -->
      <!-- Mobile Menu Button (visible on lg:hidden) -->
    </div>
  </div>
  
  <!-- Mobile Menu (Transition component) -->
  <div v-if="mobileMenuOpen">...</div>
  
  <!-- Spacer for fixed header -->
</header>
```

**Navigation Items:**
- Home logo/brand (`/`) with gradient icon container
- Desktop nav items: About, Liver Map (dropdown), Data Model, Diseases, Datasets, Query (external), Use Cases, Outreach
- Mobile responsive menu with dropdown items nested as sub-navigation
- Dropdown menu uses Transition component with fade animations

**Interactive States:**
- `.nav-item` has hover underline animation (width transition)
- Dropdown visibility controlled with opacity/visibility transitions
- Mobile menu toggle with ref state

---

### 2. AppFooter Component

**Styling:**
- `bg-nih-navy text-white` (full-width dark background)
- Multi-column grid layout: 1 col mobile, 2 cols tablet, 4 cols desktop

**Sections:**
1. **Brand Column:** Logo, description, social icons (Twitter, GitHub, LinkedIn)
2. **Quick Links:** About, Anatomical Map, Cell Map, Data Model, Diseases
3. **Resources:** Datasets, Query Portal, Use Cases, Outreach, API Docs
4. **NIH Resources:** NIH Main Site, Common Fund, NLM, NCBI links

**Bottom Bar:**
- NIH logo image with text
- Copyright notice with dynamic year
- Links to Privacy Policy, Accessibility, Contact

---

## Pages & Content Sections

### Page: Home (index.vue)

**Sections:**
1. **Hero Section** (`hero-gradient bg-mesh`)
   - Large heading with gradient text
   - Badge: "NIH Common Fund Data Ecosystem"
   - 2-column layout (text + illustration)
   - Illustration: Gradient blob with animated liver icon
   - Stats: 50K+ Data Points, 200+ Cell Types, 15+ Datasets
   - CTA buttons: "Explore Liver Map" (primary), "Learn More" (secondary)

2. **Features Section** (6 feature cards in 3-column grid)
   - Anatomical Maps
   - Cell Atlas
   - Disease Database
   - Data Integration
   - Query Portal
   - Research Resources
   - Each card: icon, title, description, link

3. **CTA Section** (gradient background navy to teal)
   - Dark background with pattern overlay
   - Heading + subheading
   - Buttons: "Explore Datasets", "Get Involved"

4. **Partners Section** (light gray background)
   - Logo boxes for NIH, Common Fund, CFDE
   - Simple presentation of institutional affiliations

---

### Page: About (about.vue)

**Sections:**
1. **Hero Section** (text only, no 2-column layout)
   - Large heading "About Liver Workbench"
   - Descriptive subtitle

2. **Mission Section** (2-column)
   - Left: Text about mission and FAIR principles
   - Right: Card with 3 points (Open Science, Collaboration, Innovation)
   - Each point: icon + title + description

3. **Team Section**
   - 4-column grid of team member cards
   - Each card: avatar (initials in circle), name, role, institution
   - Static team data from script setup

4. **Funding Section** (gradient background)
   - Text about NIH funding
   - Grant number and program badges
   - NIH branding box

---

### Page: Diseases (diseases.vue)

**Sections:**
1. **Hero Section** (simple heading + description)

2. **Sticky Search/Filter Bar**
   - Search input with icon
   - Category filter buttons (All, Inflammatory, Metabolic, Genetic, Infectious, Neoplastic)
   - Buttons toggle active state

3. **Disease Cards Grid** (3-column responsive)
   - Each card contains:
     - Category badge (colored by type)
     - Disease ID
     - Disease name
     - Description (line-clamped to 3 lines)
     - Datasets & samples counters
     - Genetic marker tags (first 3 shown)
     - "View Details" button
   - Cards have hover effects (shadow lift, color change)

4. **Empty State**
   - Icon + message when no results
   - Suggests adjusting search/filters

**Disease Data:** 9 diseases with MONDO IDs, category, description, datasets count, samples count, genetic markers

---

### Page: Datasets (datasets.vue)

**Sections:**
1. **Hero Section**

2. **Stats Bar** (4-column metrics)
   - Total Datasets
   - Total Samples
   - Data Sources
   - Data Types

3. **Dataset List** (vertical stack, not grid)
   - Each dataset item (card) has:
     - Color-coded icon box (left)
     - Content area:
       - Name + Access badge (Open/Controlled)
       - Source and ID
       - Description
       - Tags (multiple technology/type tags)
       - Metrics: Samples, Size, Updated date
     - Action buttons: "Access Data", "View Details"

4. **CTA Section**
   - "Can't Find What You Need?"
   - Links to Query Portal and Contact

**Dataset Data:** 6 datasets with rich metadata (ID, name, source, description, samples, size, updated, access type, color, tags, external link)

---

### Page: Data Model (data-model.vue)

**Sections:**
1. **Hero Section** (simple heading)

2. **Data Model Overview** (2-column)
   - Left: Explanation text with section label
   - Right: Schema diagram (simplified boxes with hierarchy)
     - Subject → Biosample → (Assay + File)
     - Color-coded entity boxes

3. **Core Entities** (3-column grid)
   - 6 entity cards (Subject, Biosample, Assay, File, Anatomy, Disease)
   - Each card: colored badge with abbreviation, name, description, attributes list

4. **Standards Section** (4-column boxes)
   - FAIR (Findable, Accessible, Interoperable, Reusable)
   - C2M2 (Crosscut Metadata Model)
   - JSON-LD
   - OBO (Open Biomedical Ontologies)

---

### Page: Use Cases (use-cases.vue - partial)

**Sections (visible portion):**
1. **Hero Section**

2. **Featured Use Case** (dark gradient background card)
   - Badge: "Featured Research"
   - Large title + description
   - Author info (avatar + name + institution)
   - Stats grid: New Biomarkers, Accuracy, Cells Analyzed, Published journal

3. **Use Case Categories** (3-column grid)
   - Each card has icon, title, description
   - Examples list with checkmarks
   - "Learn more" link

---

### Page: Liver Map (liver-map/index.vue - partial)

**Sections (visible portion):**
1. **Hero Section**

2. **Map Options** (2-column card layout)
   - Anatomical Map card
     - Large icon (scales on hover)
     - Title + description
     - Feature list with checkmarks
     - Link text with arrow
   - Cell Map card (similar structure)

---

## Styling & Design System

### Color Palette (Custom Tailwind Theme)

**NIH Brand Colors:**
- **Primary Blue** (`nih-blue-500`): `#20558a` (NIH blue)
- **Navy** (`nih-navy`): `#003366` (dark blue-gray)
- **Teal** (`nih-teal`): `#007c91` (accent color)
- **Gold** (`nih-gold`): `#ffcc00` (not heavily used)

**Gray Palette** (standard Tailwind grays):
- `nih-gray-50` through `nih-gray-900` (for text, backgrounds, borders)

**Accent Colors:**
- Purple, Green, Orange, Red, Blue variants for category/status badges

### Typography

**Font Family:**
- `font-sans`: Inter, Source Sans 3, system-ui
- `font-heading`: Inter (serif not used)

**Font Sizes & Weights:**
- Headings: Bold (`font-bold`), semibold (`font-semibold`)
- h1: `text-4xl md:text-5xl lg:text-6xl`
- h2: `text-3xl md:text-4xl`
- h3: `text-xl font-semibold`
- Body: Default `text-base`, sections use `text-lg md:text-xl`

### Reusable CSS Classes

**Components:**
- `.nav-item` - Navigation links with underline animation
- `.dropdown-menu`, `.dropdown-content`, `.dropdown-item` - Dropdown styling
- `.btn-primary` - Gradient blue button with shadow and scale effects
- `.btn-secondary` - Outlined button
- `.card` - Rounded white card with shadow and hover lift effect
- `.card-body` - Padding wrapper for card content
- `.section` - Vertical padding (py-16 md:py-24)
- `.section-title` - Large centered heading
- `.section-subtitle` - Gray descriptive text
- `.feature-icon` - Circular gradient icon container
- `.hero-gradient` - Multi-color gradient background for hero sections
- `.bg-mesh` - Complex radial gradient mesh background
- `.text-gradient` - Gradient text effect
- `.footer-link` - Light gray text with hover to white
- `.animated-underline` - Link underline on hover

### Shadows

**Custom box-shadows:**
```javascript
'nav': '0 4px 6px -1px rgba(0, 51, 102, 0.1), 0 2px 4px -2px rgba(0, 51, 102, 0.1)'
'nav-hover': '0 10px 25px -5px rgba(0, 51, 102, 0.15), 0 8px 10px -6px rgba(0, 51, 102, 0.1)'
'card': '0 1px 3px rgba(0, 51, 102, 0.08), 0 1px 2px rgba(0, 51, 102, 0.06)'
'card-hover': '0 10px 40px -10px rgba(0, 51, 102, 0.15)'
```

### Animations

**Keyframes:**
- `fadeIn`: Opacity 0 → 1
- `slideDown`: translateY -10px → 0
- `slideUp`: translateY 0 → -10px
- `scaleIn`: Scale 0.95 → 1

**Transition classes:** Used extensively with `transition-all duration-200`, `duration-300`, etc.

---

## Icon Components

All icons are custom Vue components with inline SVG (viewBox="0 0 24 24"):

1. **IconLiver** - Custom liver organ shape
2. **IconAnatomical** - Anatomical map representation
3. **IconCell** - Cell/microscope representation
4. **IconChevronDown** - Dropdown arrow
5. **IconClose** - X symbol
6. **IconExternalLink** - Arrow pointing out
7. **IconMenu** - Hamburger menu
8. **IconTwitter** - Twitter logo
9. **IconGitHub** - GitHub logo
10. **IconLinkedIn** - LinkedIn logo

---

## Responsive Design

**Breakpoints Used:**
- `sm`: 640px (small adjustments)
- `md`: 768px (tablet layout changes)
- `lg`: 1024px (desktop, hidden mobile menu)

**Common Patterns:**
- Grid transitions: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3/4`
- Text sizing: `text-3xl md:text-4xl` or `text-sm md:text-base lg:text-lg`
- Display toggles: `hidden lg:block`, `hidden sm:block`, `lg:hidden`
- Padding adjustments: `px-4 sm:px-6 lg:px-8`, `py-16 md:py-24`

---

## Interactive Features

### Mobile Menu (AppHeader)
- State: `mobileMenuOpen` (ref)
- Toggle button with icon swap (menu ↔ close)
- Transition component with opacity/translate animations
- Auto-closes on route change (watcher)
- Nested navigation items collapse under "Liver Map" label

### Search & Filter (Diseases page)
- `searchQuery` ref binding to input
- `activeCategory` ref for filter state
- Computed `filteredDiseases` filters by search + category
- Buttons toggle active state visually
- Real-time filtering as user types

### Dropdown Menu (AppHeader - Desktop)
- Hover-based visibility (no click required)
- Positioned absolutely below trigger
- Smooth opacity/transform transitions
- Features icon + title + description for each item

### Hover Effects (Throughout)
- Cards: Scale on hover (`hover:scale-[1.02]`), shadow lift
- Links: Color change, underline animation, gap increase
- Buttons: Scale, shadow, color transitions
- Icons: Rotation, scale within containers

---

## Data Structures

### Disease Object
```javascript
{
  id: 'MONDO:0005154',
  name: 'Non-alcoholic Fatty Liver Disease (NAFLD)',
  category: 'Metabolic',
  description: '...',
  datasets: 12,
  samples: 2450,
  markers: ['PNPLA3', 'TM6SF2', ...]
}
```

### Dataset Object
```javascript
{
  id: 'LW-DS-001',
  name: 'Human Liver Cell Atlas',
  source: 'Human Cell Atlas',
  description: '...',
  samples: 12500,
  size: '45 GB',
  updated: 'Jan 2025',
  access: 'Open',
  color: '#20558a',
  tags: ['scRNA-seq', 'Cell Atlas', ...],
  link: 'https://...'
}
```

### Team Member Object
```javascript
{
  name: 'Dr. Jane Smith',
  initials: 'JS',
  role: 'Principal Investigator',
  institution: 'University Medical Center'
}
```

---

## Key Dependencies

**From package.json:**
- `nuxt: ^4.2.2`
- `vue: ^3.5.27`
- `vue-router: ^4.6.4` (implicit via Nuxt)
- `@nuxtjs/tailwindcss: ^6.14.0`

**Fonts (via CDN in nuxt.config):**
- Google Fonts: Inter (300-700), Source Sans 3 (300-700)

---

## Routing Structure

**Auto-generated by Nuxt file-based routing:**
- `/` → `pages/index.vue`
- `/about` → `pages/about.vue`
- `/diseases` → `pages/diseases.vue`
- `/datasets` → `pages/datasets.vue`
- `/data-model` → `pages/data-model.vue`
- `/use-cases` → `pages/use-cases.vue`
- `/outreach` → `pages/outreach.vue` (referenced but content not shown)
- `/liver-map` → `pages/liver-map/index.vue`
- `/liver-map/anatomical` → `pages/liver-map/anatomical.vue`
- `/liver-map/cell` → `pages/liver-map/cell.vue`

**External Links:**
- Query Portal: `https://data.cfde.cloud`
- NIH resources, GitHub, Twitter, LinkedIn (various URLs)

---

## Configuration Details

### Nuxt Config (nuxt.config.ts)
```typescript
- compatibilityDate: '2025-07-15'
- devtools: enabled
- modules: ['@nuxtjs/tailwindcss']
- ssr: false (static site generation)
- baseURL: '/liver-workbench-website/' (production), '/' (dev)
- Meta tags: Title, description, keywords, fonts, viewport
```

### Tailwind Config (tailwind.config.js)
- Content paths: app components, layouts, pages, plugins, app.vue
- Custom color palette (NIH brand colors)
- Custom fonts, shadows, animations, keyframes
- No plugins

---

## Design Principles & Best Practices

1. **Consistent Spacing:** Max-width container (max-w-7xl) with side padding
2. **Card Pattern:** Reusable `.card` class with hover effects
3. **Gradient Usage:** Both text and background gradients for visual hierarchy
4. **Accessibility:** 
   - Alt text for images
   - Semantic HTML (header, footer, section, main)
   - Button aria-labels
   - Color contrast (dark text on light, light on dark)
5. **Performance:**
   - SVG icons (no image files)
   - CSS-based animations (GPU accelerated)
   - Minimal JavaScript (mostly state management)
6. **Mobile-First:** Breakpoint strategy with hidden/shown elements
7. **Branding:** NIH colors consistently applied throughout
8. **Dark Mode Potential:** Footer shows dark theme capability

---

## Summary for React Port

### What to Replicate:
1. ✅ Fixed header with mobile hamburger menu
2. ✅ Dropdown navigation (Liver Map has sub-items)
3. ✅ NIH color palette and typography
4. ✅ Hero sections with gradient backgrounds
5. ✅ Feature card grids (3-column responsive)
6. ✅ Footer with 4-column layout
7. ✅ Search/filter UI patterns (Diseases page)
8. ✅ Data listing patterns (Datasets page)
9. ✅ Team member display (About page)
10. ✅ Custom SVG icons
11. ✅ Tailwind styling and animations

### Architecture Recommendations for React:
- Use React Router for page navigation
- State management: useState for mobile menu, search filters, etc.
- Component structure: Layout wrapper → Header/Footer → Pages
- Tailwind CSS for styling (already included in React project)
- Extract reusable components: Card, Button, Badge, SectionTitle, etc.
- Keep data objects and arrays in dedicated files or context
- Use custom hooks for repeated logic (useIsMobile, useMobileMenu, etc.)

