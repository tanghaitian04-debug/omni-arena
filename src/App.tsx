import React from 'react';
import { motion } from 'framer-motion';

// Last Shelter: Quiz Defense — React shell.
// The full game engine lives in public/standalone.html (Canvas battlefield +
// quiz tower-defense), embedded full-viewport so it works identically on
// desktop, iOS/Android and foldables.
export default function App() {
  return (
    <div className="relative w-full h-[100dvh] bg-[#060708] overflow-hidden">
      <motion.iframe
        key="last-shelter-frame"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        src="./standalone.html"
        title="末日防线 · 百科尸潮 (Last Shelter: Quiz Defense)"
        className="w-full h-full border-0 block"
      />
    </div>
  );
}
