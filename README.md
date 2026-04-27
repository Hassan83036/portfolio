# Shafi Ul Hassan — Portfolio Website

A premium dark-themed Next.js portfolio website for **Shafi Ul Hassan**, Full Stack Developer (PHP Laravel | React.js), based in Islamabad, Pakistan.

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **React Icons**
- **EmailJS** (contact form)

## 📦 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your profile photo

Replace the file at:
```
public/images/profile.jpg
```
with your actual profile photo (already included from your CV).

### 3. Add your CV PDF

Place your CV file at:
```
public/Shafi_Ul_Hassan_CV.pdf
```

### 4. Set up EmailJS (for contact form)

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create a service, template, and get your public key
3. Open `app/contact/page.tsx` and replace:
   - `YOUR_EMAILJS_SERVICE_ID`
   - `YOUR_EMAILJS_TEMPLATE_ID`
   - `YOUR_EMAILJS_PUBLIC_KEY`

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── about/page.tsx        # About Me page
│   ├── contact/page.tsx      # Contact page with form
│   ├── projects/page.tsx     # All projects with filter
│   ├── globals.css           # Global styles & theme
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page (Hero)
├── components/
│   ├── CustomCursor.tsx      # Animated custom cursor
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── ProjectCard.tsx       # Reusable project card
├── lib/
│   └── projects.ts           # All 10 project data
└── public/
    ├── images/
    │   └── profile.jpg
    └── Shafi_Ul_Hassan_CV.pdf
```

## 🎨 Features

- **Premium dark theme** with cyan/blue accent palette
- **Custom animated cursor** with ring follow effect
- **Smooth scroll** and hover animations
- **Filterable projects grid** (by category)
- **Animated skill progress bars**
- **Scrolling tech badge marquee**
- **Contact form** with EmailJS integration
- **CV download** button
- **GitHub & LinkedIn** links
- **Fully responsive** (mobile/tablet/desktop)
- **SEO metadata** configured

## 🔗 Live Projects Included

| Project | Category | URL |
|---------|----------|-----|
| MEFTii | Healthcare SaaS | https://meftii.com/landing/ |
| Travolyo | Travel & Booking | https://travolyo.com/ |
| Nautic Secure | Maritime Marketplace | https://www.nauticsecure.nl/nl |
| Schepen-Kring CRM | CRM / Dashboard | https://www.schepen-kring.nl/ |
| Ogylo Viz | AI / Analytics | https://ogyloviz.ai/ |
| Ogylo | AI / Enterprise | https://ogylo.ai/ |
| KosmoMoney | Fintech | https://kosmomoney.com/ |
| NetContacts Nigeria | Social Media | http://netcontacts.com.ng/ |
| Car Dealers #1 (Liverpool) | Automotive | https://1.cardealerswebsites.co.uk/ |
| Car Dealers #2 (Leeds) | Automotive | https://2.cardealerswebsites.co.uk/ |

## 📬 Contact

- Email: shafiulhassan2030@gmail.com
- GitHub: https://github.com/Hassan83036
- LinkedIn: https://www.linkedin.com/in/shafi-ul-hassan-khan/
