# 🎰 Slot Machine for Vela OS

A classic slot machine game designed for Vela OS smartwatches and wearable devices.

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Platform](https://img.shields.io/badge/platform-Vela%20OS-orange)

<p align="center"> <img width="316" height="590" alt="Screenshot 2025-12-27 233833" src="https://github.com/user-attachments/assets/f7c7009c-1da5-4972-a0f0-d32adf02f1f8" /></p>

## 📖 Description

Slot Machine is a fun gambling-style game built for Vela OS wearable devices. Spin the reels, place your bets, and try to win big! The game features smooth animations, haptic feedback, and an intuitive interface optimized for small screens.

## ✨ Features

- **Classic Slot Machine Gameplay** - Spin 3 reels with 5 different symbols
- **Betting System** - Adjustable bet amounts from 1$ to your current balance
- **Multiple Winning Combinations** - Different symbols offer different multipliers
- **Jackpot** - Hit three 7s for the maximum payout (100x multiplier)
- **Haptic Feedback** - Vibration patterns for wins and spins
- **Adaptive UI** - Supports multiple screen shapes:
  - Circle displays
  - Rectangle displays
  - Pill-shaped displays
- **Animated Spin** - 3-second countdown animation with rolling symbols
- **Game Over & Restart** - Track your progress and restart when needed

## 🎲 Symbols & Payouts

| Symbol | Color | Multiplier | Special |
|--------|-------|------------|---------|
| @ | Red | 5x | - |
| # | Teal | 10x | - |
| $ | Green | 50x | - |
| 7 | Gold | 100x | Jackpot! |
| + | Pink | 5x | - |

## 🚀 Getting Started

### Prerequisites

- Node.js >= 8.10
- Vela OS development toolkit (`aiot-toolkit`)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/vela-slotmachine.git
cd vela-slotmachine
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot reload:
```bash
npm start
```

### Building

Build the project for production:
```bash
npm run build
```

Create a release package:
```bash
npm run release
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## 📁 Project Structure

```
vela-slotmachine/
├── src/
│   ├── app.ux              # Main application entry
│   ├── manifest.json       # App configuration & permissions
│   ├── i18n/               # Internationalization
│   │   └── defaults.json
│   ├── pages/
│   │   └── index/
│   │       ├── index.ux    # Main game page
│   │       ├── types.d.ts  # TypeScript definitions
│   │       └── styles/
│   │           ├── base.css
│   │           ├── circle.css
│   │           ├── pillShaped.css
│   │           └── rect.css
│   └── resources/
│       └── base/
│           └── media/
│               └── logo.png
├── build/                  # Build output
├── dist/                   # Release packages (.rpk)
├── sign/                   # Signing certificates
├── package.json
└── jsconfig.json
```

## 🎮 How to Play

1. **Start the game** - You begin with 100$
2. **Place your bet** - Use +/- buttons to adjust your bet amount
3. **Spin!** - Press the ROLL button to spin the reels
4. **Wait** - Watch the 3-second countdown as reels spin
5. **Win or Lose** - Match 3 symbols to win your bet × multiplier
6. **Keep playing** - Continue until you run out of money or exit

## ⚙️ Permissions

The app requires the following system features:
- `system.app` - Application lifecycle management
- `system.device` - Device information (screen shape detection)
- `system.vibrator` - Haptic feedback

## 📱 Supported Devices

Any Vela OS compatible device with:
- Minimum platform version: 1000
- Device type: Watch
- Design width: 466px

## 🛠️ Technical Details

- **Framework**: Vela OS UX Framework
- **Build Tool**: aiot-toolkit v2.0.5
- **Language**: JavaScript with JSDoc type annotations
- **Styling**: CSS with media queries for screen shape adaptation

## 📄 License

This project is provided as-is for educational and entertainment purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

---

*Made with ❤️ for Vela OS*

