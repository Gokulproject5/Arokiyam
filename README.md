# Arokiyam — Enterprise Wellness App for Developers

A modern, high-performance React application refactored from a monolithic HTML into a modular, enterprise-grade architecture. Arokiyam is designed to protect developer health through intelligent break reminders, stress monitoring, and eye-protection protocols.

## 🚀 Key Features

- **Component-Driven Architecture**: Fully modularized React components for Hero, Metrics, Features, and Platforms.
- **Enterprise Styling**: Powered by a hybrid of Tailwind CSS and specialized CSS variables for high-performance rendering.
- **Dual-Theme Engine**: Seamless Dark/Light mode support with persistence via `localStorage`.
- **Advanced UX**:
    - Intersection Observer-based Scroll Reveal animations.
    - Optimized routing via `react-router-dom`.
    - Responsive design for all screen sizes.
- **Developer First**: Integrated documentation page and interactive "How to Use" guides.

## 🛠️ Tech Stack

- **Core**: React 18+ & Vite
- **Styling**: Tailwind CSS & Vanilla CSS (Custom Tokens)
- **Routing**: React Router 6
- **Icons**: Lucide React
- **Animations**: CSS Transitions & Intersection Observer

## 📁 Project Structure

```text
/src
  /assets        - Static media assets (logo, favicon)
  /components    - Reusable UI blocks
    /common      - Shared components (CTA, ThemeToggle)
    /layout      - Structural components (Nav, Footer)
    /hero        - Hero section specific logic
    /features    - Product feature highlights
    /metrics     - Statistical display components
  /context       - Global state (Theme Management)
  /pages         - Route-level components (Home, Docs)
  /index.css     - Global style system and theme tokens
```

## ⚙️ How to Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Production Build**:
   ```bash
   npm run build
   ```

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ for the Developer Community.
