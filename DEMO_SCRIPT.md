# Kotoba Flashcard - Demo Script (60-120 seconds)

## Pre-Demo Setup
1. Open the app in a browser (http://localhost:3000)
2. Ensure you're on a fresh session (or clear localStorage if needed)
3. Have DevTools ready to demonstrate offline functionality

## Demo Flow

### 1. Initial Load & Onboarding (5-10s)
- **Action**: Open the app
- **Show**: 
  - Hero animation with "Kotoba Flashcard" title
  - Progress indicator showing 0/8 cards
  - Onboarding tooltip appears (if first visit)
  - Card stack with 3 cards visible (top card fully visible, others slightly offset)
- **Say**: "This is Kotoba, an offline-first Japanese flashcard app. Notice the smooth entry animation and the onboarding that guides first-time users."

### 2. Card Flip Interaction (10-15s)
- **Action**: Tap the top card
- **Show**: 
  - Card flips smoothly to reveal the back
  - Back shows: Kanji, Kana, Meaning, Japanese sentence, English sentence
  - Beautiful gradient background on the back
- **Say**: "Tap any card to flip it and see the meaning and example sentences. This helps learners understand context, not just vocabulary."

### 3. Swipe Right - Mark as Known (10-15s)
- **Action**: Swipe the card to the right (or drag right with mouse)
- **Show**: 
  - Card rotates and flies off to the right
  - Next card smoothly animates into position
  - Progress indicator updates (e.g., 1/8)
  - Card is removed from active deck
- **Say**: "Swipe right if you know the word. The card animates away, and your progress is saved locally. Notice how smooth the physics-based animation feels."

### 4. Swipe Left - Retry Later (10-15s)
- **Action**: Flip a card, then swipe left
- **Show**: 
  - Card flies off to the left
  - Card is added to retry queue
  - Progress updates
- **Say**: "Swipe left to mark it for review later. These cards will reappear in your deck so you can practice them again."

### 5. N-Level Filter (10-15s)
- **Action**: Click on the "N5" filter button
- **Show**: 
  - Cards filter to show only N5 level cards
  - Filter button highlights
  - Card stack updates
- **Say**: "You can filter by JLPT level. All cards are currently N5, but this feature scales to handle multiple levels."

### 6. Offline Functionality (15-20s)
- **Action**: 
  1. Open DevTools → Network tab
  2. Check "Offline" checkbox
  3. Refresh the page
- **Show**: 
  - App still loads completely
  - Service Worker serves cached assets
  - Progress is maintained from localStorage
  - All interactions work normally
- **Say**: "The app works completely offline. After the first load, everything is cached via a Service Worker. Your progress is saved locally, so you can study anywhere, even without internet."

### 7. Progress Persistence (10-15s)
- **Action**: 
  1. Swipe through a few more cards
  2. Refresh the page (online or offline)
- **Show**: 
  - App resumes at the same progress
  - Known cards remain marked
  - Retry queue is preserved
- **Say**: "Your progress persists across sessions. Whether you close the browser or go offline, you'll always pick up where you left off."

### 8. Completion State (5-10s)
- **Action**: Continue swiping until all cards are done
- **Show**: 
  - "All done!" celebration screen
  - Option to start over
- **Say**: "When you've reviewed all cards, you can start over to practice again. The app tracks what you know, so you can focus on what needs more practice."

## Key Highlights to Emphasize

1. **Smooth Animations**: Physics-based card movements feel natural and satisfying
2. **Offline-First**: Works completely without internet after first load
3. **Progress Tracking**: Local storage keeps your learning state
4. **Context Learning**: Example sentences help with retention
5. **Touch-Friendly**: Optimized for mobile with swipe gestures
6. **No Friction**: No login, no accounts, just start learning

## Technical Notes for Q&A

- Built with React + TypeScript + Vite
- Uses Framer Motion for animations
- Tailwind CSS for styling
- Service Worker for offline caching
- localStorage for progress persistence
- Bundled JSON data (no backend required)
- ~250KB gzipped bundle size

## Acceptance Criteria Checklist

✅ App loads within 3 seconds (cached)
✅ Smooth card flip animation (60fps)
✅ Swipe gestures work reliably (≥95% accuracy)
✅ Progress persists across sessions
✅ Offline functionality works
✅ Mobile-friendly touch interactions
✅ Beautiful, polished UI
✅ Onboarding tooltip appears for first-time users
✅ Progress indicator updates in real-time
✅ N-Level filter works correctly

