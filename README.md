# Dawn Brew — Coming Soon Landing Page

A minimalist, editorial-style landing page for **Dawn Brew**, a hand-roasted coffee shop based in Karnal, opening Summer 2026. This static site features a dark theme with warm amber accents, an email signup form (UI-only), and social media links — all built with clean HTML, CSS, and minimal JavaScript.

## 🌟 Features

- **Hero Section**: Branded headline with tagline and subtext
- **Email Signup Form**: Client-side validation and success message (no backend)
- **Content Sections**:
  - Origin story
  - Brewing philosophy
  - Karnal location preview
- **Footer**: Instagram and Twitter links (open in new tabs)
- **Design**:
  - Dark theme (`#0F1E3A` background) with amber (`#D97706`) accents
  - Responsive layout (mobile-first, supports 320px+)
  - Semantic HTML and accessible interactions
- **Fonts**: 
  - Headings: *Playfair Display* (serif, elegant)
  - Body: *Inter* (sans-serif, readable)

## 🛠 Tech Stack

- **Framework**: `static-html` — No build step, no dependencies
- **Styling**: Vanilla CSS with custom properties and responsive design
- **Interactivity**: Minimal vanilla JavaScript for form behavior
- **No Backend**: Email form is UI-only; no data is collected or stored

## 📁 Folder Structure

```
dawn-brew-coming-soon/
├── index.html          # Main page with semantic sections
├── styles.css          # Global styles, dark theme, responsive rules
├── script.js           # Form validation and success feedback
└── README.md           # This file
```

## 🚀 Setup & Usage

This is a static site — no installation or build process required.

### Local Development

1. Clone or download the repository:
   ```bash
   git clone https://github.com/your-username/dawn-brew-coming-soon.git
   cd dawn-brew-coming-soon
   ```

2. Open `index.html` in your browser:
   ```bash
   open index.html
   ```
   Or use a local server for testing:
   ```bash
   npx serve
   ```

### Deploying

You can deploy this site to any static hosting service:

- **Netlify**: Drag and drop the folder
- **Vercel**: Import the repo or use CLI
- **GitHub Pages**: Enable in repo settings
- **Supabase Storage**: Upload as static site

No configuration needed — just serve the files.

## 🧪 User Flow

1. User lands on the page and sees the **Dawn Brew** brand and tagline
2. They scroll through storytelling sections:
   - Our Origin
   - The Art of Brewing
   - Coming to Karnal
3. At the bottom, they can:
   - Enter their email to "join the waitlist"
   - Click social links to follow on Instagram and Twitter

> ✅ **Note**: The email form shows a success message but does **not** submit data anywhere. This is intentional for a "coming soon" page.

## 🔐 Accessibility & Security

- **WCAG AA Compliant**: High contrast between text (`#F5F1E6`) and background (`#0F1E3A`), with amber accents meeting readability standards
- **ARIA Labels**: Form and social links include proper `aria-*` attributes
- **Keyboard Navigation**: Fully navigable via keyboard
- **Secure Links**: Social media links use `rel="noopener noreferrer"` to prevent tab hijacking

## 🎨 Design System

Based on designer specifications:

| Property       | Value             |
|----------------|-------------------|
| Background     | `#0F1E3A`         |
| Surface        | `#1A2B4A`         |
| Text           | `#F5F1E6`         |
| Dim Text       | `#A39BA9`         |
| Accent (CTA)   | `#D97706` (amber) |
| Error          | `#DC2626`         |
| Success        | `#16A34A`         |
| Border         | `#334155`         |
| Font (Display) | Playfair Display  |
| Font (Body)    | Inter             |

## 📈 SEO & Metadata

- Page title: `Dawn Brew`
- Meta description: *"Dawn Brew — A Karnal-based hand-roasted coffee shop opening Summer 2026. Join the waitlist for artisanal coffee crafted with care."*
- Preloaded Google Fonts for performance
- Semantic HTML (`<main>`, `<section>`, `<footer>`, proper heading hierarchy)

## 📱 Responsive Behavior

- Mobile: Single-column layout, smaller headings, stacked footer
- Desktop: Wider container (max 800px), consistent spacing

Tested on:
- iPhone SE (320px)
- iPad (768px)
- Desktop (1024px+)

## 📄 License

MIT — Feel free to use, modify, and redistribute this code.