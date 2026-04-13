# PopX React Mobile App

A pixel-perfect, fully responsive React JS web app built from an Adobe XD design.

## Features
- **Pixel-Perfect Implementation**: Every screen (Landing, Login, Signup, Profile) has been replicated accurately from the design.
- **Mobile Centered Layout**: The app is restricted to a 375px width on desktop screens to mimic a real mobile device environment.
- **Floating Labels**: Custom inputs with animated floating labels and focus states.
- **Responsive Navigation**: Seamless transitions using React Router DOM.
- **Rubik Font Intergration**: Modern typography as specified in the design.

## Tech Stack
- **React JS** (Vite)
- **React Router DOM v6** (Navigation)
- **CSS Modules/Vanilla CSS** (Variables for design tokens)
- **React Icons** (SVG icons)

## Getting Started

### 1. Prerequisites
Ensure you have Node.js installed on your machine.

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Run Locally
Start the development server:
```bash
npm run dev
```

## Deployment Instructions

### a) Push to GitHub
1. Create a new public repository on GitHub.
2. Run the following commands:
```bash
git init
git add .
git commit -m "Initial commit: PopX Mobile App"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

### b) Deploy to Vercel
1. Go to [vercel.com](https://vercel.com).
2. Click **Add New** > **Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect Vite. Click **Deploy**.

## Design Details
- **Primary Color**: `#6C25FF` (Purple)
- **Font**: Rubik
- **Layout Width**: 375px (Centered)
