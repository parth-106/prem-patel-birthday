import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Gift,
  Heart,
  Sparkles,
  X,
  PartyPopper,
  Star,
} from "lucide-react";
import "./styles/app.css";

const notes = [
  "May this new year bring you bigger dreams, unexpected adventures, and a hundred reasons to smile.",
  "Keep being the person who brings good energy wherever he goes. The world needs more of that.",
  "Here's to good health, great people, unforgettable memories, and everything you've been working towards.",
  "Never stop laughing loudly, exploring freely, and making ordinary days feel special.",
];

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <i key={i} style={{ "--i": i }} />
      ))}
    </div>
  );
}

function GreetingCard({ onClose }) {
  const [page, setPage] = useState(0);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div
      className="card-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.section
        className="greeting-card"
        role="dialog"
        aria-modal="true"
        aria-label="Birthday greeting card"
        initial={{ y: 40, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.97 }}
        transition={{ type: "spring", damping: 22, stiffness: 180 }}
      >
        <button
          className="close-card"
          onClick={onClose}
          aria-label="Close greeting card"
        >
          <X />
        </button>
        <div className="card-photo-side">
          <img
            src={
              [
                "/images/prem-portrait.webp",
                "/images/prem-casual.webp",
                "/images/prem3.webp",
                "/images/prem4.webp",
              ][page]
            }
            alt={`Prem Patel - Birthday Photo ${page + 1}`}
          />

          <div className="photo-sticker">
            THE
            <br />
            BIRTHDAY
            <br />
            LEGEND <Star size={15} fill="currentColor" />
          </div>

          <span className="photo-index">PREM PATEL · 0{page + 1}/04</span>
        </div>
        <div className="card-message-side">
          <div className="card-topline">
            <span>MADE WITH GOOD VIBES</span>
            <Gift size={18} />
          </div>
          <div className="card-content">
            <span className="card-small">HEY PREM, IT'S YOUR DAY!!</span>
            <h2>
              Happy
              <br />
              <em>Birthday!</em>
            </h2>
            <div className="tiny-rule">
              <i />
              <i />
              <i />
            </div>
            <p className="card-wish">
              Wishing you a year that's as awesome, genuine, and full of life as
              you are.
            </p>
            <p className="card-note">{notes[page]}</p>
            <div className="card-signoff">
              Keep shining, always. <span>✳</span>
            </div>
          </div>
          <div className="card-bottom">
            <span>17 DECEMBER</span>
            <div className="page-controls">
              <button
                onClick={() =>
                  setPage((page + notes.length - 1) % notes.length)
                }
                aria-label="Previous birthday note"
              >
                ←
              </button>
              <span>
                0{page + 1} / 0{notes.length}
              </span>
              <button
                onClick={() => setPage((page + 1) % notes.length)}
                aria-label="Next birthday note"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

export default function App() {
  const [cardOpen, setCardOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const openCard = () => setCardOpen(true);
  return (
    <main className="birthday-site">
      <div className="topbar">
        <a className="wordmark" href="#top">
          P<span>✳</span>P
        </a>
        <span className="top-label">A VERY SPECIAL DAY / VOL. 17</span>
        <span className="date-chip">
          17 DEC <span>♥</span>
        </span>
      </div>
      <section className="hero" id="top">
        <div className="hero-grid-bg" />
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="eyebrow-dot" /> IT'S NOT JUST A DATE. IT'S PREM
            DAY.
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            HAPPY
            <br />
            <span className="hbd">BIRTH</span>
            <span className="day-line">
              DAY<span className="period">.</span>
            </span>
          </motion.h1>
          <motion.div
            className="name-lockup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span className="name-rule" /> <span>PREM PATEL</span>{" "}
            <span className="name-rule" />
          </motion.div>
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Another trip around the sun. Another chapter to make legendary.
            Today, the spotlight is all yours.
          </motion.p>
          <motion.button
            className="open-button"
            onClick={openCard}
            whileHover={{ scale: 1.035 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            OPEN YOUR SURPRISE <ArrowUpRight size={18} />
          </motion.button>
          <div className="hero-footnote">
            <span>SCROLL LESS. CELEBRATE MORE.</span>
            <span>EST. 17 DECEMBER</span>
          </div>
        </div>
        <div className="photo-collage">
          <motion.div
            className="photo-main"
            initial={{ opacity: 0, rotate: 7, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 3, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src="/images/prem-portrait.webp"
              alt="Prem smiling in the city"
            />
            <div className="photo-label">
              <span>THE MAIN CHARACTER</span>
              <b>01 / 02</b>
            </div>
          </motion.div>
          <motion.div
            className="photo-small"
            initial={{ opacity: 0, rotate: -9, x: 25 }}
            animate={{ opacity: 1, rotate: -7, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img
              src="/images/prem-casual.webp"
              alt="Prem smiling in front of a colorful wall"
            />
            <span>GOOD TIMES ONLY ↗</span>
          </motion.div>
          <div className="sunburst">
            <Sparkles />
            <span>
              MAKE A<br />
              WISH!
            </span>
            <Heart />
          </div>
          <div className="scribble">one of a kind</div>
        </div>
        <Confetti />
        <div className="scroll-cue">
          <span>THE CELEBRATION STARTS HERE</span>
          <ArrowDownRight size={17} />
        </div>
      </section>
      <section className="wish-strip">
        <span>MORE LAUGHTER</span>
        <i>✳</i>
        <span>MORE ADVENTURES</span>
        <i>✳</i>
        <span>MORE CAKE</span>
        <i>✳</i>
        <span>MORE MAGIC</span>
      </section>
      <section className="bottom-section">
        <div className="bottom-left">
          <span className="mini-kicker">A LITTLE REMINDER</span>
          <h2>
            Make this
            <br />
            <em>year yours.</em>
          </h2>
        </div>
        <div className="bottom-right">
          <p>
            Dream bigger. Laugh harder. Take the trip. Eat the cake. Celebrate
            every little win. Wishing you nothing but good things today and all
            year long.
          </p>
          <button className="text-link" onClick={openCard}>
            THERE'S A CARD WITH YOUR NAME ON IT <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="big-17">17</div>
      </section>
      <footer>
        <span>DESIGNED FOR PREM PATEL</span>
        <span>WITH ♥ AND A LITTLE EXTRA CONFETTI</span>
        <span>17 / 12</span>
      </footer>
      <AnimatePresence>
        {cardOpen && <GreetingCard onClose={() => setCardOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
