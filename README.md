# Marco Photo - Consumerism Through Photography

A complete photography website showcasing the contrast between aspirational and authentic consumer experiences through dual-theme design.

## Features

### 🎨 Dual Theme Design
- **Bright Theme**: Instagram-style, vibrant colors with gradients
- **Dark Theme**: Minimalist, dark aesthetic for authentic contrast
- Toggle between themes with the moon/sun button in navigation

### 📱 Complete Navigation
- **Home**: Main landing page with three sub-themes
- **Concept**: Introduction to the photography philosophy
- **About**: Personal introduction and contact information

### 🍽️ Three Sub-Themes
1. **Food**: Instagram-worthy vs everyday meals
2. **Coffee**: Artisanal vs instant convenience  
3. **Travel**: Dream destinations vs authentic experiences

### 🖼️ Photo Comparison System
- Each sub-theme contains two comparison pairs
- Placeholder images ready for your photo uploads
- Click any placeholder to upload images
- Side-by-side comparison layout

### ⚡ Interactive Features
- Smooth theme switching with localStorage persistence
- Animated transitions and hover effects
- Responsive design for all devices
- Keyboard navigation support
- Image upload modal system

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS with dual themes
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## How to Use

### Adding Your Photos
1. Click on any placeholder image
2. Use the upload modal to select your photos
3. Images will automatically replace placeholders
4. Maintains the dual-theme aesthetic

### Customization
- **Colors**: Modify CSS variables in `:root` and `[data-theme="dark"]`
- **Content**: Update text in HTML sections
- **Layout**: Adjust grid systems in CSS
- **Animations**: Modify keyframes and transitions

### Theme Variables
The website uses CSS custom properties for easy theming:

```css
:root {
    --bg-primary: #ffffff;
    --text-primary: #2c3e50;
    --accent-bright: #ff6b6b;
    /* ... more variables */
}
```

## Browser Support
- Modern browsers with CSS Grid and Flexbox support
- ES6+ JavaScript features
- CSS Custom Properties (CSS Variables)

## Performance Features
- Debounced scroll handlers
- Intersection Observer for animations
- Optimized image loading
- Smooth transitions with hardware acceleration

## Mobile Responsive
- Mobile-first design approach
- Collapsible navigation for small screens
- Touch-friendly interface
- Optimized layouts for all screen sizes

## Future Enhancements
The footer includes reserved space for:
- Additional content sections
- Newsletter signup
- Social media integration
- Blog or portfolio expansion

## Getting Started
1. Open `index.html` in your web browser
2. Click through the navigation to explore
3. Toggle between light and dark themes
4. Click on theme cards to see photo comparisons
5. Click placeholders to upload your own images

The website is ready to use immediately and all placeholder content can be easily replaced with your actual photography and personal information.


