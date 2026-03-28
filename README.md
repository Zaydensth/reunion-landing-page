# 🎓 Class Reunion Landing Page

A modern, elegant, and conversion-focused one-page landing site for class reunions. Built with vanilla HTML, CSS, and JavaScript — no frameworks needed.

![Hero Preview](https://img.shields.io/badge/Live_Demo-Click_Here-E2B04A?style=for-the-badge&logo=github)

**🔗 [Live Demo](https://zaydensth.github.io/reunion-landing-page/)**

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **RSVP Form** | Captures name, email, phone, graduating class — sends directly to Google Sheets |
| ⏳ **Countdown Timer** | Live countdown with smooth animations, auto-switches on event day |
| 🎥 **Video Section** | Responsive YouTube/Vimeo embed with clean layout |
| 📜 **Memory Timeline** | Scroll-animated timeline with nostalgic quotes and milestones |
| 📱 **Fully Responsive** | Desktop, tablet, and mobile optimized |
| ✨ **Micro-Animations** | Floating particles, scroll reveals, hover effects |

## 🎨 Design Highlights

- **Dark navy + gold** color palette — premium and nostalgic
- **Playfair Display** serif headings + **Inter** sans-serif body
- **Glassmorphism** cards with subtle borders
- **Scroll-triggered animations** for engagement
- **Sticky navigation** with smooth scroll

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** — Countdown, form handling, IntersectionObserver
- **Google Apps Script** — Form → Google Sheets integration (ready to connect)

## 📋 Sections

1. **Hero** — Event title, CTA buttons, floating particles
2. **Countdown** — Days, hours, minutes, seconds to event
3. **Event Details** — Venue, date, dress code, highlights
4. **Class Memories** — Vertical timeline with milestone cards
5. **Video** — Embedded welcome message
6. **RSVP Form** — Clean form with validation and success state
7. **Footer** — Navigation links and branding

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Zaydensth/reunion-landing-page.git

# Open in browser
open index.html

# Or serve locally
python3 -m http.server 8090
```

## 📸 Screenshots

### Hero Section
Dark, elegant hero with floating particle effects and dual CTA buttons.

### Memory Timeline
Scroll-animated vertical timeline with alternating cards and nostalgic quotes.

### RSVP Form
Clean, accessible form with Google Sheets integration ready.

## 🔗 Google Sheets Integration

To connect the RSVP form to Google Sheets:

1. Create a Google Sheet with columns: `First Name`, `Last Name`, `Email`, `Phone`, `Graduating Class`, `Timestamp`
2. Go to **Extensions → Apps Script**
3. Deploy as Web App
4. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` in `script.js`

## 📄 License

MIT License — free to use and modify.

---

**Built with ❤️ by [Andika Zulistiono](https://github.com/Zaydensth)**
