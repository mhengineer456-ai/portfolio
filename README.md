# 🚀 High-Converting Software Developer Portfolio

A modern, high-performance portfolio website built specifically for **Software Developers** targeting **Full-Time Job Roles (International & Domestic)** and **High-Value Freelance / Contract Clients (US, Europe, India)**.

Built with **React 19**, **Next-gen Tailwind CSS**, **Vite**, and **Lucide Icons**.

---

## 🌟 Key Features Built for You

1. **Dual Audience Targeting (Jobs + Clients):**
   - **For Recruiters & Hiring Managers:** Explicit Job Specification section (target roles: Full-Stack Developer, Frontend Engineer, Node.js Backend Engineer), immediate joiner badge (0 days notice), education & training, and GitHub source code links.
   - **For International & Indian Clients:** Dual Currency Switcher (**$ USD** & **₹ INR**), transparent project milestones, time zone overlap indicator (US EST/PST, UK GMT, India IST), and WhatsApp direct chat.

2. **Personal Photo & Branding:**
   - Prominent profile photo in Hero & About sections with glowing tech border and live availability indicator.
   - Interactive modal case studies showcasing architecture, problems solved, and measurable impact metrics.

3. **High Conversion & Trust Features:**
   - **Interactive Currency Switcher ($ USD / ₹ INR):** Dynamic pricing for international founders and Indian clients.
   - **Live Timezone Tracker:** Shows current Indian Standard Time (IST) and active daily overlap with US & European business hours.
   - **Direct Channels:** 1-click WhatsApp chat button, Cal.com/Calendly meeting booking link, and 1-click email copy with animated toast.
   - **Peer & Mentor Endorsements:** High-trust recommendations focused on clean code, fast learning, and velocity.

---

## ⚡ How to Personalize Your Portfolio in 3 Steps

### 1. Add Your Photo
Place your photo in the `public/` directory:
- Name your photo `profile.jpg` and put it at `public/profile.jpg`.
- In `src/data/portfolioData.js`, set:
  ```javascript
  avatar: "/profile.jpg",
  ```

### 2. Add Your Resume / CV PDF
Place your resume PDF inside `public/`:
- Name it `resume.pdf` (`public/resume.pdf`).
- In `src/data/portfolioData.js`, set:
  ```javascript
  resumeUrl: "/resume.pdf",
  ```

### 3. Update Your Information
Open `src/data/portfolioData.js` — **all your content is organized in this single file**:
- **Personal Details:** Your name, email, WhatsApp phone number, LinkedIn, GitHub, X (Twitter) handles.
- **Job Specifications:** Target roles, education details, notice period.
- **Projects:** Add or update your project titles, descriptions, live demo links, and GitHub repositories.
- **Services & Skills:** Update your technical stack proficiency (React, Node.js, TypeScript, PostgreSQL, etc.).

---

## 🛠️ Local Development & Build

### Run Locally (Development Server)
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```
The optimized production build will be generated in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 🚀 Free 1-Click Deployment

### Deploy on Vercel (Recommended)
1. Push this folder to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Vercel will automatically detect Vite and deploy your site with a free custom SSL domain!

### Deploy on Netlify
1. Drag and drop the `dist/` folder into [app.netlify.com/drop](https://app.netlify.com/drop).
