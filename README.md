# Yazdani Nizami - UI/UX Portfolio

A modern, clean portfolio website built with **Next.js**, **Tailwind CSS**, **Shadcn UI**, and **Magic UI** to showcase Yazdani Nizami's UI/UX design work.

## 🚀 Features

- **Animated Shiny Text** effect from Magic UI on the home page
- **Responsive Design** optimized for mobile, tablet, and desktop
- **4 Core Pages**: Home, Projects, About, Contact
- **Soft & Minimal Aesthetic** with professional typography
- **Type-safe** with TypeScript
- **Modern Stack**: Next.js 14, React 18, Tailwind CSS

## 📦 Getting Started

### Prerequisites

Make sure you have Node.js installed (version 18 or higher recommended).

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and global styles
│   ├── page.tsx            # Home page with Animated Shiny Text
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── projects/
│   │   └── page.tsx        # Projects showcase
│   ├── contact/
│   │   └── page.tsx        # Contact form
│   └── globals.css         # Global CSS with Tailwind directives
├── components/
│   ├── site-header.tsx     # Navigation header
│   └── magicui/
│       └── animated-shiny-text.tsx  # Magic UI component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Customization

### Update Projects

Edit `app/projects/page.tsx` to add, remove, or modify project cards.

### Change Colors/Theme

Modify the color scheme in:
- `app/globals.css` (CSS variables)
- `tailwind.config.ts` (Tailwind theme)

### Update Personal Information

- **Bio**: Edit `app/about/page.tsx`
- **Contact Info**: Edit `app/contact/page.tsx`
- **Name/Title**: Update metadata in `app/layout.tsx`

### Add More Magic UI Components

Visit [Magic UI](https://magicui.design) to explore more animated components.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI, Magic UI
- **Icons**: Lucide React
- **Font**: Inter & Outfit (Google Fonts)
- **Language**: TypeScript

## 📄 License

This project is for portfolio purposes.

---

**Built with ❤️ by Yazdani Nizami**
