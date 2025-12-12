# Kotoba Flashcard - Japanese Vocabulary Learning App

A beautiful, offline-first flashcard web app for learning Japanese vocabulary. Features swipeable cards, flip animations, and progress tracking.

## Features

- 🎴 **Swipeable Card Stack**: Swipe right to mark as known, left to retry later
- 🔄 **Flip Animation**: Tap cards to reveal meaning and example sentences
- 📊 **Progress Tracking**: Local storage persists your progress across sessions
- 🌐 **Offline-First**: Works completely offline after first load via Service Worker
- 🎨 **Beautiful UI**: Smooth animations and modern design with Tailwind CSS
- 📱 **Mobile-Friendly**: Optimized for touch interactions on mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Testing Offline Functionality

1. Open the app in your browser
2. Open DevTools (F12 or Cmd+Option+I)
3. Go to the **Application** tab (Chrome) or **Storage** tab (Firefox)
4. Under **Service Workers**, verify the service worker is registered
5. Check the **Offline** checkbox in the Network tab
6. Refresh the page - the app should still load and function

## Project Structure

```
kotoba-flashcard/
├── src/
│   ├── components/
│   │   ├── Card.tsx          # Individual card component with flip animation
│   │   ├── CardStack.tsx      # Swipeable stack of cards
│   │   └── Onboarding.tsx    # First-time user tips
│   ├── data/
│   │   └── deck.json         # Bundled flashcard data
│   ├── utils/
│   │   └── storage.ts         # localStorage helpers
│   ├── types.ts              # TypeScript type definitions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Tailwind styles
├── public/
│   └── sw.js                 # Service Worker for offline support
└── package.json
```

## Data Format

The flashcard data is stored in `src/data/deck.json` with the following structure:

```json
{
  "id": 1,
  "kanji": "日",
  "kana": "にち",
  "meaning": "day",
  "n_level": 5,
  "jap_sentence": "今日は良い日です。",
  "eng_sentence": "Today is a good day.",
  "image_url": "https://..."
}
```

## How It Works

1. **Card Display**: Cards show Kanji and Kana on the front
2. **Flip Interaction**: Tap a card to flip and see the meaning and example sentences
3. **Swipe Actions**:
   - Swipe right → Mark as known, remove from active deck
   - Swipe left → Add to retry queue, will reappear later
4. **Progress**: Tracks known cards and current position in localStorage
5. **Offline**: Service Worker caches the app shell and data for offline use

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **react-swipeable** - Swipe gesture detection

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

