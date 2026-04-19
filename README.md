# LinkCard Pro — Premium Link in Bio Template

A stunning, premium link in bio page built with Next.js. Dark editorial design with smooth animations, 3 themes, analytics dashboard, social icons, and a live accent color picker.

## Pro Features
- 3 built-in themes: Dark, Light, Aurora
- Live accent color picker
- Bio/description text
- Social media icons row (Twitter, Instagram, YouTube, TikTok, GitHub)
- Analytics dashboard (views, clicks, CTR)
- Smooth entrance animations
- Glowing status dot
- Fully mobile responsive
- Single config file — no code knowledge needed

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Customize in `config.js`
```js
const config = {
  name: "Your Name",
  handle: "@yourhandle",
  initials: "YN",
  bio: "Your short bio here",
  theme: "dark", // "dark" | "light" | "aurora"
  socials: [
    { platform: "twitter",   url: "https://twitter.com/you" },
    { platform: "instagram", url: "https://instagram.com/you" },
  ],
  links: [
    { label: "My Website", url: "https://yoursite.com", emoji: "🌐" },
  ],
};
```

### 3. Run locally
```bash
npm run dev
```

### 4. Deploy on Vercel (free)
- Push to GitHub
- Import repo on vercel.com
- Live in 60 seconds

## Support
Email: your@email.com
