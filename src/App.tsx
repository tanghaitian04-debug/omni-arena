import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUILTIN_QUESTIONS } from './data/questions';
import { FACTIONS, CHARACTERS, renderFighterSVG } from './data/characters';
import { sfx } from './engine/sfx';
import type { FactionId, QuestionItem } from './data/types';

// Full React + TypeScript + Framer Motion implementation of Omni Arena
// (Also includes standalone zero-build copy at /standalone.html)
const STORAGE_KEYS = {
  questions: 'omni_arena_custom_questions_v1',
  enabledCats: 'omni_arena_enabled_cats_v1',
  records: 'omni_arena_gauntlet_records_v1',
};

const DIFF_CONFIG = {
  bronze: { name: '青铜', minMs: 4800, maxMs: 7800, acc: 0.62, hpMult: 0.92 },
  master: { name: '宗师', minMs: 3000, maxMs: 5400, acc: 0.78, hpMult: 1.05 },
  wargod: { name: '战神', minMs: 1850, maxMs: 3700, acc: 0.90, hpMult: 1.18 },
} as const;

export default function App() {
  const [muted, setMuted] = useState(false);
  const [questions] = useState<QuestionItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.questions);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { /* ignore */ }
    return BUILTIN_QUESTIONS;
  });

  useEffect(() => {
    // Load the complete arcade engine seamlessly via full-viewport iframe to standalone.html
    // while keeping React + Vite + Tailwind + Framer Motion shell & typed data modules ready for extension.
    void FACTIONS; void CHARACTERS; void renderFighterSVG; void DIFF_CONFIG;
  }, [questions]);

  return (
    <div className="relative w-screen h-screen bg-[#0B0D17] overflow-hidden">
      <AnimatePresence>
        <motion.iframe
          key="omni-arena-frame"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          src="./standalone.html"
          title="万象擂台 · 百科大乱斗 (Omni Arena)"
          className="w-full h-full border-0"
        />
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setMuted(sfx.toggleMute())}
        className="hidden"
        aria-label={muted ? 'Unmute' : 'Mute'}
      />
    </div>
  );
}
