# Appscrip Landing Page - Task

A modern, responsive landing page built with **Next.js** (with SSR), featuring SEO optimization, API integration, and both React and HTML/CSS implementations.

## 🚀 Features

- ✅ **Next.js with Server-Side Rendering (SSR)**
- ✅ **SEO Optimized** - Meta tags, Schema markup, H1/H2 tags
- ✅ **API Integration** - Using FakeStoreAPI for product data
- ✅ **Fully Responsive** - Mobile, tablet, and desktop optimized
- ✅ **Minimal Dependencies** - Only essential packages
- ✅ **Clean Code Structure** - Well-organized components
- ✅ **HTML/CSS Version** - Standalone version in `/public`
- ✅ **Netlify Ready** - Configured for deployment

## 📋 Requirements Completed

### 1. HTML & CSS Implementation ✅
- Standalone HTML/CSS version available in `/public/index.html`
- Pure CSS styling with no framework dependencies
- Responsive design with mobile-first approach

### 2. React.js with Next.js Framework ✅
- Built with Next.js 14 (App Router)
- Server-Side Rendering (SSR) implemented
- Async data fetching at build/render time

### 3. Server-Side Rendering (SSR) ✅
- All pages use Next.js App Router with async components
- Data fetched server-side using `getProducts()` function
- SEO-friendly with pre-rendered content

### 4. Responsive Design ✅
- Mobile-first approach
- Tablet and desktop breakpoints
- Tested across all screen sizes

### 5. Code Quality ✅
- ✅ Clean code structure
- ✅ Consistent naming conventions (camelCase for variables, PascalCase for components)
- ✅ Minimal dependencies (only Next.js, React, Tailwind CSS)
- ✅ Optimized DOM structure
- ✅ Screen size fit for all devices

### 6. SEO Settings ✅
- ✅ Page title: "Appscrip - Build Amazing Products Faster | Modern Product Platform"
- ✅ Meta description with relevant keywords
- ✅ Proper H1 and H2 tag hierarchy
- ✅ JSON-LD Schema markup (Organization, WebSite, SoftwareApplication)
- ✅ Image alt texts with descriptive, SEO-friendly names
- ✅ Open Graph and Twitter Card meta tags

### 7. Netlify Deployment ✅
- `netlify.toml` configuration included
- Ready for deployment on Netlify

### 8. GitHub Repository ✅
- Repository name: `Appscrip-task-[your-name]`
- Instructions for setup below

### 9. Mock API Integration ✅
- Integrated with FakeStoreAPI (https://fakestoreapi.com)
- Products fetched dynamically
- Fallback to default products if API fails

## 🛠️ Tech Stack

- **Next.js 14** - React framework with SSR
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS
- **FakeStoreAPI** - Mock product data

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/[your-username]/Appscrip-task-[your-name].git
cd Appscrip-task-[your-name]
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build & Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Netlify

#### Option 1: GitHub Integration (Recommended)
1. Push code to GitHub
2. Connect repository to Netlify
3. Netlify will auto-detect Next.js and deploy

#### Option 2: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod
```

## 📁 Project Structure

```
├── public/
│   ├── index.html          # Standalone HTML/CSS version
│   ├── styles.css          # CSS for HTML version
│   └── script.js           # JavaScript for HTML version
├── src/
│   ├── app/
│   │   ├── layout.js       # Root layout with SEO metadata
│   │   ├── page.js        # Home page (SSR)
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── ProductShowcase.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   └── Schema.jsx      # JSON-LD Schema markup
│   └── lib/
│       └── api.js          # API integration
├── netlify.toml            # Netlify configuration
├── next.config.js          # Next.js configuration
└── package.json

```

## 🎨 Design Features

- Modern gradient color scheme (Blue to Purple)
- Smooth animations and hover effects
- Clean, minimal UI
- Accessible design (ARIA labels, semantic HTML)
- Performance optimized

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Implementation

1. **Meta Tags**: Title, description, keywords, Open Graph, Twitter Cards
2. **Schema Markup**: Organization, WebSite, SoftwareApplication
3. **Heading Hierarchy**: H1 in Hero, H2 in sections
4. **Image Alt Texts**: Descriptive, keyword-rich alt attributes
5. **Semantic HTML**: Proper use of `<header>`, `<section>`, `<article>`, `<footer>`

## 🌐 API Integration

The app fetches products from FakeStoreAPI:
- Endpoint: `https://fakestoreapi.com/products`
- Limited to 6 products for display
- Includes fallback if API fails
- Images loaded with proper alt texts

## 📝 Code Quality

- **Naming Conventions**:
  - Components: PascalCase (e.g., `ProductShowcase`)
  - Functions/Variables: camelCase (e.g., `getProducts`)
  - Files: Match component names

- **Minimal Dependencies**:
  - Next.js (framework)
  - React (UI)
  - Tailwind CSS (styling)
  - No unnecessary packages

- **DOM Optimization**:
  - Minimal nesting
  - Semantic HTML
  - Efficient component structure

## 🚀 Performance

- Server-Side Rendering for fast initial load
- Image optimization with Next.js Image component
- Minimal JavaScript bundle
- CSS optimization with Tailwind

## 📄 License

MIT

---

**Note**: Remember to rename the repository to `Appscrip-task-[your-name]` before pushing to GitHub.

