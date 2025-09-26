# Design Guidelines for SMART Business Ecosystem Presentation App

## Design Approach
**Reference-Based Approach**: Drawing inspiration from professional presentation platforms like Notion, Linear, and enterprise dashboards to create a sophisticated, tech-forward presentation experience that reflects the innovative nature of blockchain business operations.

## Core Design Elements

### A. Color Palette
**Primary Colors (Dark Mode Focus):**
- Background: 15 10% 8% (Deep charcoal)
- Surface: 210 15% 12% (Elevated dark surface)
- Primary Brand: 210 100% 65% (Blockchain blue)
- Success/Growth: 155 85% 55% (Ecosystem green)

**Accent Colors:**
- Security: 45 85% 65% (Amber for security elements)
- Innovation: 270 75% 70% (Purple for AI/tech features)

**Gradients:**
- Hero sections: Subtle gradients from primary blue to deep purple
- Module cards: Gentle gradients matching category colors
- Background overlays: Dark gradient overlays for text readability

### B. Typography
**Font Families:**
- Primary: Inter (Google Fonts) - Clean, modern, highly readable
- Accent: JetBrains Mono (Google Fonts) - For technical elements and code references
- Display: Inter with increased letter-spacing for headlines

**Hierarchy:**
- H1: 3xl weight-bold for main slide titles
- H2: 2xl weight-semibold for section headers  
- H3: xl weight-medium for framework names
- Body: base weight-normal for descriptions
- Technical: sm font-mono for blockchain elements

### C. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2 for tight elements
- Standard spacing: p-4, gap-4 for component spacing
- Section spacing: p-8, mb-8 for major divisions
- Hero spacing: py-16, px-12 for presentation impact

### D. Component Library

**Navigation:**
- Sidebar navigation with slide thumbnails
- Progress indicator showing presentation completion
- Slide counter and navigation arrows
- Full-screen presentation toggle

**Content Cards:**
- Framework cards with category color-coding
- Architecture diagram containers with hover states
- Statistics cards highlighting key numbers (31 frameworks, 5 hubs)
- Innovation callout boxes with subtle borders

**Data Displays:**
- Interactive architecture diagrams
- Framework comparison tables
- Hub-based organizational charts
- Icon-driven feature lists using Heroicons

**Presentation Controls:**
- Slide transition buttons with subtle animations
- Auto-advance toggle for presentation mode
- Speaker notes toggle
- Export/print functionality

### E. Visual Treatment

**Professional Enterprise Aesthetic:**
- Clean, minimalist design emphasizing content hierarchy
- Consistent use of whitespace for breathing room
- Subtle shadows and borders for depth without distraction
- Strategic use of blockchain-themed iconography

**Interactive Elements:**
- Smooth slide transitions (fade/slide combinations)
- Hover states on framework cards revealing additional details
- Progressive disclosure for complex architecture information
- Subtle parallax effects on hero sections

**Module Color Coding:**
- Business Hub: Primary blue gradient
- Floor Hub: Success green tones
- Vault Hub: Security amber highlights  
- Node Modules: Innovation purple accents
- Universal Modules: Neutral gray-blue

## Images Section
**Architecture Diagrams:** Clean, technical diagrams showing the hub-centric framework design with connecting lines and clear module groupings. Place these as full-width elements between content sections.

**Framework Icons:** Use Heroicons for consistent iconography representing different business functions (shield for security, cpu for AI, users for people ops).

**No Large Hero Image:** Instead, use a text-focused hero with gradient background and strategic use of the SMART logo/branding elements.

**Background Elements:** Subtle geometric patterns or blockchain-inspired connection lines as background textures, keeping them at very low opacity to maintain text readability.