# Azaan Ul Haq - Professional Portfolio

A modern, recruiter-focused portfolio website built with React and Tailwind CSS. Designed to showcase professional experience, projects, and skills in the enterprise tech sector.

## 🎯 Features

- **Modern Dark Theme** - Professional, minimal design optimized for recruiting
- **Recruiter-Friendly** - Product delivery positioning with a clearly stated current designation
- **Fully Responsive** - Perfect on mobile, tablet, and desktop
- **Performance Optimized** - Fast load times with modern tooling
- **Component-Based** - Reusable React components with clean architecture

## 📋 Sections Included

1. **Navbar** - Sticky header with navigation and CTA buttons
2. **Hero Section** - Professional introduction, current designation, social links, and resume download
3. **Experience** - Detailed work history with key accomplishments
4. **Case Studies** - Four detailed product and project delivery pages with clean URLs
5. **Technical Projects** - A separate section for four technical projects
6. **Skills** - Six capability categories
7. **Education** - Academic background and certifications
8. **Contact** - Email, phone, social links, resume, and an email-draft form

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool for fast development
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library for social links and visual elements

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Vite prints the local URL when the development server starts. Each case study is also available directly under `/case-studies/`.

## 📝 Customization

### Update Personal Information
Edit the following files to add your information:

- **Navbar.jsx** - Email, phone, and contact links
- **Hero.jsx** - Name, headline, and profile image
- **Experience.jsx** - Add/edit work history
- **src/data/caseStudies.js** - Update case-study narratives and tools
- **Projects.jsx** - Update case-study cards
- **TechnicalProjects.jsx** - Update technical-project summaries and stacks
- **Skills.jsx** - Add/remove skills
- **Education.jsx** - Academic credentials
- **Contact.jsx** - Contact methods and social links

### Styling
All colors and spacing are defined in `tailwind.config.js`. Modify the `theme` section to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#0f172a',      // Main bg
      secondary: '#1e293b',    // Card bg
      accent: '#3b82f6',       // Accent color
    }
  }
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Color Palette

- **Primary (Dark)**: `#0f172a` - Main background
- **Secondary (Darker)**: `#1e293b` - Cards and sections
- **Accent (Blue)**: `#3b82f6` - CTAs and highlights
- **Text**: `#f1f5f9` (white), `#94a3b8` (gray)

## 📦 Project Structure

```
case-studies/
├── ubl-rozgar-referral-program/index.html
├── jira-project-delivery-management/index.html
├── facial-liveness-biometric-verification/index.html
└── data-analytics-reporting/index.html
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── CaseStudyPage.jsx
│   ├── TechnicalProjects.jsx
│   ├── Skills.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── caseStudies.js
├── App.jsx
├── main.jsx
└── index.css
```

## Contact Form

The contact form opens a prefilled email draft in the visitor's configured email application. It does not claim that a message was sent; a server-side form service can be added later if one is configured.

## 📄 License

This portfolio template is free to use and modify. Feel free to customize it for your own professional use.

## Portfolio Assets

The profile image and resume PDF are served from `public/`. Set `VITE_BASE_PATH` when building for a repository subpath; local asset and case-study links use Vite's configured base URL.

---

Built with 💙 for modern professionals.
