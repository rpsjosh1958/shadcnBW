# BW.CORE - Strict B&W shadcn/ui Demo

A high-fidelity, monochromatic dashboard system built with **Next.js 15**, **Tailwind CSS 4**, and **shadcn/ui**. This project demonstrates a seamless flow from authentication to data visualization with a focus on minimalist aesthetics and premium user experience.

## 🌑 Design Philosophy
- **Strictly Monochromatic:** No colors are used except for pure black, pure white, and calculated gray scales.
- **Premium Tactility:** Subtle noise textures and multi-layered shadows create a sense of depth.
- **Micro-animations:** Powered by Framer Motion for staggered entry and smooth transitions.
- **Typography-First:** Heavy emphasis on font weights and tracking (letter-spacing) for hierarchy.

## 🛠 Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS 4 + shadcn/ui
- **State Management:** Redux Toolkit
- **Animations:** Framer Motion
- **Charts:** Recharts (monochromatic config)
- **Icons:** Lucide React

## 🚀 Key Features
- **Auth Flow:** Minimalist Login and Sign Up pages with form validation simulations.
- **Dashboard Overview:** "Bento-box" layout featuring:
    - **Performance Graph:** Animated Area Chart showing progress.
    - **Resource Distribution:** Bar charts and animated progress bars.
    - **Live Stats:** Real-time indicator cards for revenue, users, and activity.
    - **System Activity:** Data table with custom status badges.
- **Redux Integration:** Global authentication state with persistence during sessions.
- **Security Guard:** Higher-Order Component (HOC) to protect dashboard routes from unauthenticated access.
- **Custom UI:** Custom scrollbars and noise overlays for a cohesive "analog" digital feel.

## 📦 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Access the Flow:**
   Navigate to `http://localhost:3000`. You will be automatically redirected to the `/login` screen.

## 📂 Project Structure
- `src/app/login`: Authentication entry.
- `src/app/dashboard`: Main application layout and overview.
- `src/lib/features/auth`: Redux slice for authentication logic.
- `src/components/ui`: Customized shadcn components.
- `src/app/globals.css`: Core theme definitions (OKLCH color space).

## 🧪 Credentials
Use any dummy email and password to bypass the login screen. The system will extract your name from the email provided for the profile view.

---
*Built with precision using shadcn/ui and Next.js.*
