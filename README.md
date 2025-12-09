# Bhavana Designs - Fashion Website

An elegant, professional website for a Mumbai-based ladies fashion business specializing in Indo-Western wear, Designer Blouses, and Wedding Gowns.

## Features

### Design & Aesthetics
- **Dark Elegant Theme**: Sophisticated dark background with rose gold, cream, and maroon accents
- **Professional Typography**: Playfair Display for headings, Lato for body text
- **Smooth Animations**: Fade-in effects, hover transitions, and scroll animations
- **Mobile Responsive**: Fully responsive design for all devices
- **Modern Layout**: Clean, organized sections with professional styling

### Pages Included
1. **Homepage** - Hero section, collections preview, services, process, testimonials
2. **Ladies Collection** - Indo-Western wear, designer blouses, wedding gowns, party wear with filtering
3. **Services** - Custom design, bridal trousseau, blouse customization, pricing, process timeline
4. **Gallery** - Lookbook and portfolio showcase with category filtering
5. **About Us** - Brand story, mission, values, design philosophy, team
6. **Contact** - Contact form, location map, service areas
7. **Policies** - Privacy policy, terms & conditions, return & alteration policy

### Key Features
- ✨ Filter functionality for collections (by occasion, fabric, color, age)
- 📱 WhatsApp integration (floating button)
- 📞 Click-to-call buttons
- 🗺️ Google Maps integration
- 📧 Contact form with validation
- ⬆️ Scroll to top button
- 🎨 Smooth scroll navigation
- 💫 Animated statistics counters
- 🖼️ Image lazy loading
- 📱 Mobile menu toggle

## Installation & Setup

### 1. File Structure
```
Bhavana Designs/
├── index.html
├── ladies-collection.html
├── services.html
├── gallery.html
├── about.html
├── contact.html
├── policies.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── filter.js
└── README.md
```

**Note:** All images are now loaded from Unsplash CDN - no local image files needed!

### 2. Images Setup

**All images are now using Unsplash CDN links** - you don't need to download or manage any image files! The website uses high-quality fashion images from Unsplash.

#### Image Sources Used:
- **Homepage Collection**: Indo-Western fashion imagery
- **Ladies Collection Products**: Wedding gowns, designer blouses, party wear, Indo-Western outfits
- **Testimonials**: Professional portrait photos
- **All images load directly from Unsplash CDN**

#### To Customize Images:
If you want to use your own photos instead:
1. Replace the Unsplash URLs in the HTML files
2. Use format: `<img src="your-image-path.jpg" alt="description">`
3. Recommended sizes:
   - Product images: 600x750px
   - Hero images: 1920x1080px
   - Testimonial avatars: 200x200px (circular crop)

### 3. Customization

#### Update Contact Information
In all HTML files, replace:
```html
<a href="tel:+919876543210">+91 98765 43210</a>
<a href="mailto:info@bhavanadesigns.com">info@bhavanadesigns.com</a>
<a href="https://wa.me/919876543210">WhatsApp</a>
```

#### Update Google Maps
In `contact.html`, replace the iframe src with your actual location:
```html
<iframe src="YOUR_GOOGLE_MAPS_EMBED_URL"></iframe>
```

#### Update Service Areas
Edit the areas list in `contact.html` to match your actual service locations.

#### Customize Colors
In `css/style.css`, update the CSS variables:
```css
:root {
    --primary-dark: #1a1a1a;
    --accent-rose-gold: #b76e79;
    --accent-gold: #c9a063;
    --maroon: #800020;
    --cream: #f5f1ed;
}
```

### 4. Testing

1. **Open index.html** in a web browser
2. **Test all navigation links** - ensure they work
3. **Test contact form** - check validation
4. **Test on mobile** - use browser dev tools
5. **Test filters** - on collection pages
6. **Test WhatsApp button** - update phone number

### 5. Deployment

#### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch
5. Your site will be live at `username.github.io/repo-name`

#### Option 2: Netlify (Free)
1. Create account at netlify.com
2. Drag and drop your folder
3. Site will be live instantly
4. Custom domain available

#### Option 3: Traditional Hosting
1. Upload all files via FTP
2. Maintain folder structure
3. Set index.html as homepage

### 7. SEO Optimization

- Update meta descriptions in each HTML file
- Add alt text to all images
- Create sitemap.xml
- Submit to Google Search Console
- Add Google Analytics (optional)

### 8. Missing Pages to Create

You may want to create these additional pages:
- `services.html` - Detailed services page
- `gallery.html` - Full gallery/lookbook
- `about.html` - About us and team
- `policies.html` - Terms, privacy, return policy
- `blog.html` - Fashion tips and trends (optional)

### 9. Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

### 10. Performance Tips

- Optimize images (use WebP format, compress)
- Use image lazy loading
- Minify CSS and JavaScript
- Enable caching on server
- Use CDN for Font Awesome and Google Fonts

## Features Breakdown

### Homepage
- Elegant hero with tagline
- Brand introduction
- Statistics showcase
- Featured collections
- Services overview
- Design process timeline
- Customer testimonials
- Trust indicators

### Collection Pages
- Advanced filtering system
- Category organization
- Product cards with hover effects
- Quick view functionality
- Customization options display
- Size guides

### Contact Page
- Multi-channel contact info
- Contact form with validation
- Service area coverage
- Google Maps integration
- WhatsApp quick contact

## Support

For customization help or questions:
- Email: info@bhavanadesigns.com
- Phone: +91 98765 43210

## License

All rights reserved © 2025 Bhavana Designs

---

**Note**: Remember to replace all placeholder images with actual fashion photographs and update contact information with real business details.
