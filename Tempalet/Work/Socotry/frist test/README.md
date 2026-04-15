# Socotry - Company Profile Website

A modern, responsive company profile website built with HTML5, CSS3, and Vanilla JavaScript. Features a comprehensive product catalog, shopping cart functionality, and professional design optimized for industrial B2B customers.

## 🚀 Features

### Core Functionality
- **4 Complete Pages**: Home, Products, Contact, About
- **500 Product Catalog**: 50 machines + 450 spare parts
- **Shopping Cart**: Persistent cart with localStorage
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG compliant with keyboard navigation
- **Progressive Enhancement**: Works without JavaScript

### Product Management
- **Advanced Filtering**: By category (Machines/Spare Parts)
- **Search Functionality**: Real-time product search
- **Sorting Options**: By name (A-Z, Z-A) and price (Low-High, High-Low)
- **Pagination**: Configurable items per page (10, 20, 50)
- **Product Details**: Individual product pages with specifications
- **Related Products**: Machine-specific spare parts recommendations

### Shopping Cart Features
- **Add to Cart**: From product cards and detail pages
- **Quantity Management**: Increase/decrease quantities
- **Remove Items**: Individual item removal
- **Cart Persistence**: Survives browser sessions
- **Tax Calculation**: 5% tax on all orders
- **Toast Notifications**: User feedback for cart actions

## 📁 Project Structure

```
/
├── index.html              # Homepage
├── products.html           # Product catalog
├── product-detail.html     # Individual product pages
├── contact.html            # Contact form and information
├── about.html              # Company information
├── assets/
│   ├── css/
│   │   └── styles.css      # Main stylesheet
│   ├── js/
│   │   └── app.js          # Main JavaScript application
│   ├── data/
│   │   └── products.json   # Product data (sample)
│   └── img/
│       └── logo.png        # Company logo (placeholder)
└── README.md               # This file
```

## 🛠️ Setup & Installation

### Option 1: Direct File Opening
1. Clone or download the project files
2. Open `index.html` directly in your web browser
3. Navigate through the site using the menu

### Option 2: Local Development Server (Recommended)
```bash
# Install a simple HTTP server
npm install -g http-server

# Navigate to project directory
cd /path/to/techcorp-industries

# Start local server
http-server -p 8080

# Open browser to http://localhost:8080
```

### Option 3: Python Simple Server
```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

## 🎨 Customization

### Changing the Logo
1. Replace `assets/img/Socotry-logo.jpg` with your company logo
2. Recommended size: 40x40px minimum
3. Supported formats: PNG, JPG, SVG

### Updating Brand Colors
Edit CSS variables in `assets/css/styles.css`:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --primary-dark: #1d4ed8;     /* Darker variant */
    --primary-light: #3b82f6;    /* Lighter variant */
    --secondary-color: #64748b;  /* Secondary color */
    --accent-color: #f59e0b;     /* Accent color */
}
```

### Modifying Product Data
The product catalog is generated programmatically in JavaScript. To modify:

1. **Edit Product Templates** in `assets/js/app.js`:
   - `machineTemplates` array (lines ~85-95)
   - `sparePartTemplates` array (lines ~97-107)

2. **Update Product Counts**:
   - Change the loop iterations to adjust total products
   - Current: 50 machines, 450 spare parts

3. **Customize Product Fields**:
   - Modify the product object structure
   - Update the rendering functions accordingly

### Company Information Updates
Update the following files with your company details:

- **Company Name**: Search and replace "Socotry"
- **Contact Information**: Update in all HTML files
- **Address**: Modify in `contact.html`
- **Team Members**: Update in `about.html`

## 📱 Responsive Design

The website is built with a mobile-first approach:

- **Mobile**: 1 column layout, simplified navigation
- **Tablet**: 2-3 column grids, expanded navigation
- **Desktop**: Full multi-column layouts, complete features

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility Features

- **Semantic HTML5**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **High Contrast**: Support for high contrast mode
- **Reduced Motion**: Respects user motion preferences

## 🧪 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Progressive Enhancement**: Basic functionality in older browsers
- **No JavaScript**: Core navigation and content accessible without JS

## 📊 Performance Optimizations

- **Lazy Loading**: Product images load on demand
- **Efficient Rendering**: Virtual scrolling for large product lists
- **Minimal DOM**: Optimized for first paint
- **CSS Variables**: Efficient theme switching
- **Debounced Search**: Reduced API calls

## 🔧 Technical Details

### CSS Architecture
- **CSS Custom Properties**: Easy theming and maintenance
- **Mobile-First**: Responsive design principles
- **BEM Methodology**: Consistent class naming
- **Modern Layout**: Flexbox and CSS Grid

### JavaScript Features
- **ES6+ Syntax**: Modern JavaScript features
- **Modular Design**: Organized code structure
- **Error Handling**: Graceful degradation
- **Local Storage**: Persistent cart data

### Form Validation
- **Client-Side**: Real-time validation feedback
- **Accessibility**: ARIA labels and error messages
- **User Experience**: Clear error states and success feedback

## 🚀 Deployment

### Static Hosting (Recommended)
Deploy to any static hosting service:

- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **GitHub Pages**: Free hosting for public repos
- **AWS S3**: Scalable static hosting

### Server Requirements
- **Static Files Only**: No server-side processing required
- **HTTPS Recommended**: For production deployment
- **GZIP Compression**: Improve loading times

## 🐛 Troubleshooting

### Common Issues

**Products not loading:**
- Check browser console for JavaScript errors
- Ensure all files are in correct directory structure
- Verify file permissions

**Cart not persisting:**
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Verify JavaScript is enabled

**Styling issues:**
- Check CSS file path in HTML head
- Verify CSS syntax is valid
- Clear browser cache

**Mobile navigation not working:**
- Ensure JavaScript is enabled
- Check for console errors
- Verify touch events are supported

### Browser Console
Open browser developer tools (F12) to check for:
- JavaScript errors
- Network request failures
- CSS loading issues

## 📈 Future Enhancements

### Potential Features
- **User Accounts**: Customer login and order history
- **Payment Integration**: Stripe/PayPal checkout
- **Inventory Management**: Real-time stock levels
- **Multi-language**: Internationalization support
- **Advanced Search**: Filters by specifications
- **Wishlist**: Save products for later
- **Reviews**: Customer product reviews
- **Analytics**: Google Analytics integration

### Technical Improvements
- **PWA Support**: Progressive Web App features
- **Offline Mode**: Service worker implementation
- **Image Optimization**: WebP format support
- **CDN Integration**: Content delivery network
- **SEO Optimization**: Meta tags and structured data

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify for your own projects.

## 🤝 Support

For questions or issues:
1. Check this README for common solutions
2. Review browser console for error messages
3. Verify all files are properly uploaded
4. Test in different browsers and devices

---

**Socotry** - Industrial Solutions & Manufacturing Excellence
