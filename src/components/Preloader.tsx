"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709] px-6 cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.45em] text-[#d4af37]/80 mb-3">
              Mens Ethnic Couture
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-medium tracking-[0.14em] text-gold-gradient">
              JANTA GARMENTS
            </h1>
            <div className="mt-6 h-[1px] w-48 mx-auto bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.05, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-[#d4af37] to-[#f3e3b8]"
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-[#9e978b]">
              Kurta • Koti Suit • Indo-Western
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
