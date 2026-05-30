# 🌈 BMI Calculator — RGB Edition

A fully functional, animated BMI Calculator built with **Next.js 14 + TypeScript**, featuring an RGB-themed glassmorphism UI.

## ✨ Features

- 📏 **Metric & Imperial** unit support (cm/kg ↔ ft·in/lbs)
- 🎨 **Animated RGB** gradient background with floating glow orbs
- 💎 **Glassmorphism** card with rainbow animated border
- 📊 **Live BMI gauge** with color-coded pointer
- 🏷️ **5 BMI categories** with personalized health advice
- ✅ Full input validation with shake-error feedback
- 📱 Fully responsive design

---

## 🚀 Getting Started

Open a terminal **in this folder** (`e:\react-js\BMI`) and run:

```cmd
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

### If `localhost:3000` shows `ERR_CONNECTION_REFUSED`:

1. Make sure the terminal running `npm run dev` is **still open** and shows:
   ```
   ▲ Next.js 14.2.5
   - Local:   http://localhost:3000
   ✓ Ready in 1.4s
   ```
2. If port 3000 is busy, Next will use **3001** — check the terminal.
3. Try **http://127.0.0.1:3000** instead.
4. Allow Node.js through your Windows Firewall when prompted.

---

## 📁 Project structure

```
BMI/
├── app/
│   ├── components/
│   │   ├── BMICalculator.tsx
│   │   └── BMICalculator.module.css
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── package.json
├── tsconfig.json
├── next.config.js
├── next-env.d.ts
├── .gitignore
└── README.md
```

## 🧮 BMI Formula

- **Metric:** `BMI = weight(kg) / height(m)²`
- **Imperial:** `BMI = (weight(lb) / height(in)²) × 703`

## 🎯 Categories

| BMI Range | Category | Color |
|-----------|----------|-------|
| < 18.5 | Underweight | 🔵 Blue |
| 18.5 – 24.9 | Normal | 🟢 Green |
| 25 – 29.9 | Overweight | 🟡 Gold |
| 30 – 34.9 | Obese I | 🟠 Orange |
| ≥ 35 | Obese II+ | 🔴 Pink |
