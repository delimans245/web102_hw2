import { useState } from "react";
import { cardSet } from "./cards.js";

export default function App() {
  const { title, description, cards } = cardSet;

  // Index of the card currently on screen, and whether it's flipped.
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];

  // Clicking the card toggles between the front (question) and back (answer).
  const handleFlip = () => setIsFlipped((flipped) => !flipped);

  // The next button selects a NEW card at random (never sequential, and
  // never the same card twice in a row when more than one card exists).
  const handleNext = () => {
    let nextIndex = currentIndex;
    if (cards.length > 1) {
      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * cards.length);
      }
    }
    setCurrentIndex(nextIndex);
    setIsFlipped(false); // always show the question side on a fresh card
  };

  return (
    <main className="app">
      <header className="header">
        <h1>{title}</h1>
        <p className="description">{description}</p>
        <p className="count">Total cards: {cards.length}</p>
      </header>

      <div
        className={`card ${isFlipped ? "flipped" : ""}`}
        onClick={handleFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleFlip();
          }
        }}
      >
        <div className="card-inner">
          <div className="card-face card-front">
            <span className="card-label">Question</span>
            <p className="card-text">{currentCard.question}</p>
          </div>
          <div className="card-face card-back">
            <span className="card-label">Answer</span>
            <p className="card-text">{currentCard.answer}</p>
          </div>
        </div>
      </div>

      <p className="hint">Click the card to flip it</p>

      <button className="next-button" onClick={handleNext}>
        Next card →
      </button>
    </main>
  );
}
