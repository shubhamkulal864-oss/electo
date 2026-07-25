# IndustroHub - Industrial B2B eCommerce Platform
A professional, modern, and responsive Industrial B2B eCommerce website built for a college competition project.
## 🛠️ Technology Stack
- **HTML5** — Semantic markup
- **CSS3** — Flexbox, Grid, Animations, Glassmorphism
- **Vanilla JavaScript (ES6)** — Modular, no frameworks
- **JSON** — Product data storage
## 📁 Project Structure
Industrial-Ecommerce/
├── index.html (Main HTML entry point)
├── css/
│ └── style.css (Complete stylesheet ~1000 lines)
├── js/
│ └── app.js (Application logic ~550 lines)
├── data/
│ └── products.json (30 industrial products)
├── assets/
│ ├── images/
│ │ ├── hero/
│ │ ├── products/
│ │ ├── brands/
│ │ └── testimonials/
│ └── logo/
│ ├── logo.png
│ └── favicon.png
├── README.md
└── .gitignore

## ✨ Features
- 🌙 **Dark/Light Mode** — Theme toggle with localStorage persistence
- 🔍 **Product Search** — Real-time search with debounce and suggestions
- 🏷️ **Category Filtering** — Filter products by 8 industrial categories
- 🛒 **Shopping Cart** — Slide-out cart sidebar with add/remove functionality
- ❤️ **Wishlist** — Save favorite products with localStorage
- 🔄 **Hero Slider** — Auto-rotating hero section with navigation
- 📊 **Live Counters** — Animated statistics on scroll
- 💬 **Testimonials** — Auto-sliding customer reviews
- 📱 **Fully Responsive** — Desktop, Tablet, and Mobile layouts
- 🎨 **Modern Design** — Glassmorphism, smooth animations, professional shadows
- ⚡ **Toast Notifications** — User feedback for all actions
- 🔎 **Quick View Modal** — Detailed product preview
- 📋 **Sort Products** — Sort by price, rating, or name
- ♿ **Accessibility** — Keyboard navigation and ARIA labels
- 📜 **Scroll Animations** — Elements animate into view on scroll
- 📤 **Back to Top** — Floating scroll-to-top button
## 🚀 How to Run
1. Clone or download the repository:
   ```bash
   git clone https://github.com/yourusername/industrohub.git
Navigate to the project directory:
cd Industrial-Ecommerce
Open index.html in your browser:
# Simply open the file
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
For a local server (recommended):
# Using Python 3
python -m http.server 8000
# Using Node.js
npx live-server
Then visit http://localhost:8000

📝 Data Source
Product data is stored in data/products.json
Contains 30 realistic industrial products across 8 categories
Products are loaded via a <script> tag in index.html
🎨 Color Palette
Color	Hex	Usage
Primary	#0F172A	Background, Text
Secondary	#2563EB	Buttons, Links
Accent	#F97316	Highlights
Success	#10B981	Confirmations
Background	#F8FAFC	Page Background
Text	#111827	Primary Text
Cards	#FFFFFF	Card Background
📚 Reference Inspiration
Anstech Technocrafts
Moglix
RS Components
IndiaMART
Note: This project is built from scratch for educational purposes. No code has been copied from existing websites.

