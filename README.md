# Muhammad Suhail Shaikh - Portfolio

## 🌐 Live Website
[muhammadsuhail.cv](https://muhammadsuhail.cv)

## 👨‍💻 About
Full-stack developer, AI & agentic systems builder, BSN nursing student, and Reporting Officer at Combine Foundation (YLP 2.0). Bridging healthcare, agentic AI, and community impact through technology.

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14.2.3
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js (Optional)

### Backend
- **API Routes:** Next.js API Routes
- **Data Management:** TypeScript interfaces

### Tools & Services
- **Deployment:** Vercel
- **Version Control:** Git & GitHub
- **IDE:** Kiro IDE
- **Package Manager:** npm

## 📋 Features

✅ **Professional Portfolio**
- Responsive design (Mobile, Tablet, Desktop)
- Dark/Light mode toggle
- Smooth scroll navigation
- 3D animated hero section
- Magnetic button effects

✅ **Sections**
- Hero with profile photo and CTAs
- About Me with detailed bio
- Projects showcase with live links
- Technical skills with proficiency levels
- Experience & Education timeline
- Certificates & Letters gallery with full-page view
- Contact form with validation

✅ **SEO Optimized**
- Complete meta tags
- Structured data (JSON-LD)
- Sitemap generation
- Robots.txt configuration
- 50+ targeted keywords
- OG image configured

✅ **Professional CV Download**
- 2-page PDF format
- Colorful professional design
- QR code verification link
- Direct download (no intermediate pages)
- All content included

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── images/
│   │   ├── certificates/     # Certificate images
│   │   ├── profile/          # Profile photos
│   │   └── projects/         # Project screenshots (optional)
│   ├── og-image.jpg          # OG meta image
│   └── icon-192.png          # PWA icon
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   │   ├── contact/      # Contact form handler
│   │   │   └── download-cv/  # CV PDF generator
│   │   ├── verify/           # CV verification page
│   │   ├── layout.tsx        # Root layout with SEO
│   │   ├── page.tsx          # Home page
│   │   ├── sitemap.ts        # Dynamic sitemap
│   │   └── robots.ts         # Robots.txt config
│   ├── components/
│   │   ├── layout/           # Navigation, Footer
│   │   ├── sections/         # Page sections
│   │   ├── seo/              # SEO components
│   │   ├── three/            # 3D components
│   │   └── ui/               # Reusable UI components
│   ├── data/
│   │   └── content.ts        # Portfolio content data
│   ├── styles/               # Global styles
│   └── utils/                # Utility functions
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Suhailshaikh218/Muhammad-Suhail-Portfolio-.git
cd Muhammad-Suhail-Portfolio-
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Content Management

All portfolio content is centralized in `src/data/content.ts`:

- Personal information
- Bio and tagline
- Skills and proficiency levels
- Projects with links
- Work experience
- Education history
- Certificates and awards
- Social links

Simply edit this file to update your portfolio content!

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change:
- Primary colors (purple gradient)
- Accent colors (green)
- Dark mode colors

### Profile Photo
Replace images in `public/images/profile/`

### Certificates
Add certificate images to `public/images/certificates/`

### Projects
Update project details and links in `src/data/content.ts`

## 📧 Contact Form

The contact form logs messages to Vercel Function logs by default.

**Optional: Email Integration**
- Uncomment Resend API code in `/api/contact/route.ts`
- Add `RESEND_API_KEY` to environment variables
- Get free API key from [resend.com](https://resend.com) (100 emails/day free)

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
- Visit [vercel.com](https://vercel.com)
- Import your GitHub repository
- Deploy automatically

3. **Configure Domain**
- Add custom domain in Vercel settings
- Point DNS to Vercel servers

### Environment Variables
No environment variables required for basic functionality.

Optional:
- `RESEND_API_KEY` - For contact form email notifications

## 📊 Key Features

### Certificates Gallery
- 6 professional certificates displayed
- Category filtering (Leadership, Technical/AI, Healthcare, Letters)
- Full-page lightbox view for detailed viewing
- Modal with certificate details

### CV Generator
- Client-side PDF generation using jsPDF
- Professional 2-page layout
- QR code linking to verification page
- All content dynamically included
- Direct download without intermediate pages

### SEO Optimization
- Comprehensive meta tags
- Structured data with 4 JSON-LD schemas:
  - Person (Primary entity)
  - WebSite
  - ProfilePage
  - BreadcrumbList
- Optimized sitemap with proper priorities
- Robots.txt configuration

## 🏆 Achievements

- **Shell Tameer Awards 2026** - Technology Innovation (E-Shifa AI)
- **6+ Professional Certificates**
- **4+ Projects Deployed**
- **2+ Years Development Experience**

## 📱 Responsive Design

- **Mobile First:** Optimized for small screens
- **Tablet Compatible:** Perfect layout on medium devices
- **Desktop Enhanced:** Full feature set on large screens
- **Performance:** Fast loading on all devices

## 🔧 Technologies Used

| Category | Technologies |
|----------|-------------|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Animation | Framer Motion |
| 3D Graphics | Three.js (Optional) |
| PDF Generation | jsPDF |
| QR Codes | qrcode-generator |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 👤 Author

**Muhammad Suhail Shaikh**
- Portfolio: [muhammadsuhail.cv](https://muhammadsuhail.cv)
- GitHub: [@Suhailshaikh218](https://github.com/Suhailshaikh218)
- LinkedIn: [muhammad-suhail-shaikh-1866ab275](https://www.linkedin.com/in/muhammad-suhail-shaikh-1866ab275)
- Email: mmuhammadsuhail234@gmail.com

## 📄 License

This project is open source and available for personal use.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

*Last Updated: December 2026*
