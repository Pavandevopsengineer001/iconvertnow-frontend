# iConverNow - UI/UX Wireframes & Layout

## Homepage Layout

### Mobile (360px - 767px)
```
┌─────────────────────────┐
│       HEADER            │  Sticky, hamburger menu
├─────────────────────────┤
│                         │
│    HERO SECTION         │  Animated entry
│  - Headline             │  Centered, vertical stack
│  - Subheading           │  
│  - CTA Buttons (v)      │
│  - Trust Signals (v)    │
│                         │
├─────────────────────────┤
│                         │
│  TOOL CATEGORIES        │  1 column grid
│  ┌───────────────────┐  │
│  │ PDF Tools       │  │
│  │ • PDF to Image  │  │
│  │ • Image to PDF  │  │
│  └───────────────────┘  │
│  ┌───────────────────┐  │
│  │ Image Tools     │  │
│  │ • JPG to PNG    │  │
│  │ • WebP Conv...  │  │
│  └───────────────────┘  │
│  [More Tools...]        │
│                         │
├─────────────────────────┤
│                         │
│  FEATURES               │  1 column, card style
│  ┌───────────────────┐  │
│  │ ⚡ Feature 1    │  │
│  │   Description   │  │
│  └───────────────────┘  │
│  [More Features...]     │
│                         │
├─────────────────────────┤
│       FOOTER            │  Links, social
└─────────────────────────┘
```

### Tablet (768px - 1023px)
```
┌─────────────────────────────┐
│        HEADER               │  Logo + Nav links
├─────────────────────────────┤
│                             │
│    HERO SECTION             │
│  ┌─────────────────────┐   │
│  │ Headline    Graphic │   │
│  │ Subheading          │   │
│  │ [CTA Buttons]       │   │
│  └─────────────────────┘   │
│                             │
├─────────────────────────────┤
│                             │
│  TOOL CATEGORIES (2 cols)   │
│  ┌──────────┐ ┌──────────┐ │
│  │PDF Tools │ │Image Tools
│  └──────────┘ └──────────┘ │
│  ┌──────────┐ ┌──────────┐ │
│  │Video Tool│ │Dev Tools │ │
│  └──────────┘ └──────────┘ │
│                             │
├─────────────────────────────┤
│  FEATURES (2 columns)       │
│                             │
├─────────────────────────────┤
│        FOOTER               │
└─────────────────────────────┘
```

### Desktop (1024px+)
```
┌─────────────────────────────────────────┐
│   HEADER: Logo | Nav Links | CTA Button │
├─────────────────────────────────────────┤
│                                         │
│    HERO SECTION                         │
│  Headline                               │
│  Subheading with bullet points          │
│  [Primary CTA]  [Secondary CTA]         │
│                                         │
│  Trust Signals (3 columns, inline)      │
│  ⚡ Fast  | 🔒 Secure | ☁️  Cloud      │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  TOOL CATEGORIES (3 or 4 columns)       │
│  ┌────────┐ ┌────────┐ ┌────────┐     │
│  │PDF     │ │Image   │ │Video   │     │
│  │Tools   │ │Tools   │ │Tools   │     │
│  └────────┘ └────────┘ └────────┘     │
│  ┌────────┐ ┌────────┐ ┌────────┐     │
│  │Developer│ │Utilities│ │Data    │     │
│  │Tools    │ │        │ │Tools   │     │
│  └────────┘ └────────┘ └────────┘     │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  FEATURES (3 columns)                   │
│  [Feature 1] [Feature 2] [Feature 3]   │
│  [Feature 4] [Feature 5] [Feature 6]   │
│                                         │
├─────────────────────────────────────────┤
│          FOOTER (4 columns)             │
│  Product | Company | Legal | Follow    │
│  Links   | Links   | Links | Social    │
└─────────────────────────────────────────┘
```

---

## Tool Page Layout (PDF to Image Example)

### Mobile (360px - 767px)
```
┌─────────────────────┐
│     HEADER          │
├─────────────────────┤
│                     │
│  HERO (Title)       │
│  PDF to Image       │
│  Convert PDF pages  │
│  to PNG or JPG...   │
│                     │
├─────────────────────┤
│                     │
│  UPLOAD AREA        │  Animated drag-drop
│  ┌─────────────────┐│
│  │  ⬆️  Upload     ││
│  │  Drop files     ││
│  │  here...        ││
│  └─────────────────┘│
│                     │
│  [No files yet]     │
│                     │
├─────────────────────┤
│                     │
│  SETTINGS (if files)│
│  ○ PNG             │
│  ○ JPG (selected)  │
│  Quality: ═════    │
│                     │
│  [Convert Now]      │
│                     │
├─────────────────────┤
│  PROGRESS (if conv.)│
│  ┌────────────────┐│
│  │ File 1    100% ││
│  │ [Download]     ││
│  └────────────────┘│
│                     │
├─────────────────────┤
│  INFO TABS          │
│  Features|Guide|FAQ │
│  [Content...]       │
│                     │
├─────────────────────┤
│     FOOTER          │
└─────────────────────┘
```

### Desktop (1024px+)
```
┌─────────────────────────────────────────┐
│   HEADER: Logo | Nav | CTA Button       │
├─────────────────────────────────────────┤
│                                         │
│  PDF to Image Converter                 │
│  Convert PDF pages to PNG or JPG        │
│  Perfect for sharing, editing...        │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  UPLOAD AREA (Max width: 800px)         │
│  ┌───────────────────────────────────┐  │
│  │        ⬆️  UPLOAD FILES           │  │
│  │                                   │  │
│  │  Drop PDF files or click to pick  │  │
│  │  Max 500MB per file               │  │
│  └───────────────────────────────────┘  │
│                                         │
│  CONVERSION SETTINGS (Side by side)     │
│  ┌──────────────┐ ┌──────────────────┐ │
│  │ Format:      │ │ Quality:         │ │
│  │ ○ PNG        │ │ [======] 90%     │ │
│  │ ○ JPG        │ │                  │ │
│  └──────────────┘ └──────────────────┘ │
│                                         │
│  [Convert Now Button - Full Width]      │
│                                         │
├─────────────────────────────────────────┤
│                                         │
│  INFO TABS                              │
│  ─────────────────────────────────     │
│  Features | How to Use | FAQ            │
│                                         │
│  Feature content in grid or columns    │
│                                         │
├─────────────────────────────────────────┤
│          FOOTER                         │
└─────────────────────────────────────────┘
```

---

## Header Component

### Closed Menu (Mobile)
```
┌────────────────────┐
│ [☰] logo          │  Sticky, shadow on scroll
│  🔵 iConverNow    │
└────────────────────┘
```

### Open Menu (Mobile)
```
┌────────────────────┐
│ [✕] logo          │
│  🔵 iConverNow    │
├────────────────────┤
│ Tools              │
│ Features           │
│ Pricing            │
│ Blog               │
├────────────────────┤
│ [Start Converting] │
└────────────────────┘
```

### Desktop Navigation
```
┌──────────────────────────────────────────────┐
│ Logo | Tools | Features | Pricing | Blog     │
│ 🔵   |       |          |         |          │  [CTA Button]
└──────────────────────────────────────────────┘
```

---

## File Upload Component

### Empty State
```
┌────────────────────────┐
│                        │
│       ⬆️              │  Icon animated on hover
│   UPLOAD FILES         │
│                        │
│ Drop here or click     │
│ Supported: PDF, JPG... │  
│ Max: 500MB             │
│                        │
└────────────────────────┘
```

### Dragging Over
```
┌════════════════════════┐
│                        │  Border animated
│       ⬆️ (enlarged)    │  Background color change
│   UPLOAD FILES         │
│                        │
│ Drop to upload         │
│                        │
└════════════════════════┘
```

### Files Selected
```
┌────────────────────────┐
│ 3 files selected ✕     │  Clear all link
├────────────────────────┤
│ ✓ document.pdf         │
│   2.5 MB          [✕]  │  Remove button
├────────────────────────┤
│ ✓ image.jpg            │
│   1.2 MB          [✕]  │
├────────────────────────┤
│ ✓ photo.png            │
│   3.1 MB          [✕]  │
├────────────────────────┤
│ [Convert 3 Files]      │  Primary CTA
└────────────────────────┘
```

---

## Conversion Progress Component

### In Progress
```
┌──────────────────────────────┐
│ Conversion Progress          │  3 of 5
│ ████████░░░░░░░░░░░░░░░░░░░░│  60%
├──────────────────────────────┤
│ Processing: 2 | Done: 1     │
├──────────────────────────────┤
│ ⟳ file1.pdf           35%    │
│   [████░░░░░░░░░░] ▶ 35%    │
├──────────────────────────────┤
│ ✓ file2.pdf           100%   │
│   [Download]                 │
├──────────────────────────────┤
│ ⟳ file3.pdf           75%    │
│   [████████░░░░░░░░░░░░░░] ▶ │
└──────────────────────────────┘
```

### Completed
```
┌──────────────────────────────┐
│ ✓ All conversions complete   │
├──────────────────────────────┤
│ ✓ file1.png                  │
│   [Download]                 │
├──────────────────────────────┤
│ ✓ file2.jpg                  │
│   [Download]                 │
├──────────────────────────────┤
│ ✓ file3.png                  │
│   [Download]                 │
├──────────────────────────────┤
│ [Convert More] [Close]       │
└──────────────────────────────┘
```

---

## Color Usage Examples

### Buttons
- **Primary**: Blue background, white text (main CTAs)
- **Secondary**: Border outline, text color (alternative actions)
- **Success**: Green indicator (completed state)
- **Error**: Red indicator (error states)
- **Warning**: Orange for alerts

### States
- **Hover**: Slight background shift, shadow lift (+4px y-axis)
- **Active**: Color intensity +20%, scale 0.98
- **Disabled**: Opacity 50%, no cursor change
- **Focus**: Ring with 2px accent color border

### Cards
- **Border**: #E5E7EB (light), #2A2A2A (dark)
- **Background**: White (light), #1A1A1A (dark)
- **Hover**: Shadow with 0 10px 25px rgba(30, 136, 229, 0.15)

---

## Animation Timeline

### Page Load
1. Header fade-in (0s - 0.3s)
2. Hero stagger (0.1s - 0.8s)
3. Tool categories stagger (0.2s - 1.2s)
4. Features stagger (0.3s - 1.5s)

### Card Hover
1. Scale 1.02 (0s - 0.3s)
2. Shadow elevation (0s - 0.3s)
3. Y-axis up 4px (0s - 0.3s)

### File Upload
1. Icon animate on drag (0s - 0.2s)
2. Border glow (0s - 0.2s)
3. Files fade-in (0s - 0.4s)
4. Progress bar fill (continuous)

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|-----------|-------|-----------------|
| xs | 360px | 1-column, hamburger menu |
| sm | 640px | 1-column, larger touch targets |
| md | 768px | 2-column grids, nav visible |
| lg | 1024px | 3-column grids, full layout |
| xl | 1280px | 4-column grids, max width |
| 2xl | 1536px | Spacing adjustments |

---

## Spacing & Sizing Scale

```
xs:  4px   (0.25rem)
sm:  8px   (0.5rem)
md:  16px  (1rem)  ← Base unit
lg:  24px  (1.5rem)
xl:  32px  (2rem)
2xl: 48px  (3rem)
3xl: 64px  (4rem)
4xl: 96px  (6rem)
```

---

## Typography Scale

```
Heading 1: 48px (lg: 56px, mobile: 32px)
Heading 2: 36px (lg: 42px, mobile: 24px)
Heading 3: 28px (lg: 32px, mobile: 20px)
Body:      16px (lg: 18px, mobile: 14px)
Small:     14px (lg: 14px, mobile: 12px)
Tiny:      12px (lg: 12px, mobile: 10px)
```

---

## Z-Index Hierarchy

```
1000  Modals, Dialogs
900   Dropdown menus, Tooltips
800   Mobile menu overlay
700   Fixed headers, Sticky elements
600   Popovers
500   Elevated cards (hover)
400   Default cards
300   Input fields
200   Backgrounds
100   Base layer
0     Body background
```

This comprehensive wireframe guide ensures consistent implementation across all pages and components.
