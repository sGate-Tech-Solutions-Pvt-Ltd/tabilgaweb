import { useEffect, useState } from "react";
import "./OrderConfetti.css";

const PIECES = 200;
const SHOW_MS = 2000;
const COLORS = ["#f2abe7", "#9fa3ec", "#86d2e1", "#fec31e"];

const random = (min, max) => Math.random() * (max - min) + min;

function createPiece(_, id) {
  const size = Math.floor(random(5, 15));
  const fall = random(3, 6);

  // Negative delays start every piece mid-animation, so the screen is already
  // full of confetti on the first frame.
  return {
    id,
    outer: {
      left: `${random(-20, 100)}%`,
      width: size,
      height: size,
      "--confetti-opacity": random(0.1, 1),
      animationDuration: `${fall}s`,
      animationDelay: `${-random(0, fall)}s`,
    },
    rotate: {
      animationDuration: `${random(1, 2)}s`,
      animationDelay: `${-random(0, 2)}s`,
    },
    askew: {
      backgroundColor: COLORS[Math.floor(random(0, COLORS.length))],
      animationDuration: `${random(1, 2)}s`,
      animationDelay: `${-random(0, 2)}s`,
    },
  };
}

// Full-screen confetti shown once on mount; removes itself after SHOW_MS.
function OrderConfetti() {
  const [visible, setVisible] = useState(true);
  const [pieces] = useState(() => Array.from({ length: PIECES }, createPiece));

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), SHOW_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="orderConfetti"
      style={{ animationDuration: `${SHOW_MS}ms` }}
      aria-hidden="true"
    >
      {pieces.map((piece) => (
        <div key={piece.id} className="orderConfetti-piece" style={piece.outer}>
          <div className="orderConfetti-rotate" style={piece.rotate}>
            <div className="orderConfetti-askew" style={piece.askew} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderConfetti;
