# NoirByte Portfolio - Static HTML Pages

## 📄 Complete Website with Real Logo

All pages use your **Logo Full Version RAW.png** instead of text logo.

### 🌐 Pages Included (4 Pages)

1. **index.html** - Home page with hero, stats, projects, and CTA
2. **about.html** - Complete about page with mission, vision, journey, values, experience, education, and certifications
3. **projects.html** - Full project portfolio showcase
4. **contact.html** - Contact form and information

### 📁 Files

```
html-pages/
├── index.html         # Home page
├── about.html         # About page (includes Experience & Education)
├── projects.html      # Projects page
├── contact.html       # Contact page
├── style.css          # All styles
├── script.js          # JavaScript functionality
└── README.md          # This file
```

### 🎨 Features

- ✅ **Real NoirByte Logo** - Uses your actual logo image
- ✅ **Matrix Code Rain** - Blue-themed animated background
- ✅ **Glassmorphism Design** - Modern glass-effect cards
- ✅ **Fully Responsive** - Works on all devices
- ✅ **Smooth Animations** - Scroll reveal effects
- ✅ **Contact Form** - Working form with validation
- ✅ **All-in-One About** - Experience & Education merged into About page

### 📋 About Page Sections

The About page now includes:
1. **Mission & Vision** - Company goals and aspirations
2. **Our Journey** - Company timeline
3. **Our Values** - Core principles
4. **Professional Experience** - Work history with timeline
5. **Education & Learning** - Academic background
6. **Certifications** - Professional certifications
7. **Founder** - About Ahmed Diaa

### 🚀 How to Use

**Open in Browser:**
Just double-click any HTML file or:
```bash
open index.html
```

**Or use a local server:**
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

### 🎨 Customization

**Logo:**
- Your logo is at: `../images/Logo Full Version RAW.png`
- Already integrated in navbar and footer
- Appears on all pages

**Colors:**
Edit `style.css` at the top:
```css
:root {
    --primary: #0072FF;
    --primary-light: #00CFFF;
    --dark: #0B0B0B;
}
```

**Content:**
- Edit HTML files directly
- Update text in each section
- Add/remove projects in `projects.html`

**Contact Form:**
- Currently shows alert on submit
- To connect to backend, edit `script.js`:
```javascript
// Add your form endpoint
fetch('YOUR_ENDPOINT', {
    method: 'POST',
    body: JSON.stringify(data)
})
```

### 🧭 Navigation Structure

```
Home (index.html)
├── About (about.html)
│   ├── Mission & Vision
│   ├── Journey
│   ├── Values
│   ├── Experience
│   ├── Education
│   └── Certifications
├── Projects (projects.html)
└── Contact (contact.html)
```

### 📱 Mobile Responsive

All pages are fully responsive with:
- Mobile menu (hamburger icon)
- Adaptive grid layouts
- Touch-friendly buttons
- Optimized images

### ✨ Effects Included

- **Code Rain Animation** - Matrix-style background
- **Scroll Reveal** - Elements animate on scroll
- **Hover Effects** - Cards lift and glow
- **Smooth Scroll** - Navigation anchor links
- **Glass Morphism** - Backdrop blur effects

### 🔗 Navigation

All pages link to each other through:
- Top navigation bar (4 links)
- Footer links
- Call-to-action buttons

### 📝 Notes

- No build process required
- No dependencies needed
- Pure HTML/CSS/JavaScript
- Works offline
- Easy to host anywhere
- **Experience & Education merged into About page**

### 🌟 Quick Start

1. Open `index.html` in browser
2. Navigate to About page to see all content
3. Customize content as needed
4. Upload to any web host

### 📤 Deployment

**Upload to:**
- GitHub Pages
- Netlify (drag & drop)
- Vercel
- Any web hosting service

Just upload the entire `html-pages` folder!

---

**Built with ❤️ for NoirByte**
*Code in shadows, brilliance in light.*
