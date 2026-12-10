"use client";

import { motion } from "motion/react";
import { lookOf, type Look } from "@/lib/profile";

const INK = "#1f2a3d";
const CREAM = "#fbfaf5";
const BUTTER = "#fbe38a";
const STEEL = "#c0c6cf";

function Cap({ kind, color }: { kind: Exclude<Look["cap"], "none">; color: string }) {
  if (kind === "bouffant")
    return (
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M19 32C12 4 88 4 81 32Q50 24 19 32Z" fill={color} />
        <path d="M21 30Q50 22 79 30" fill="none" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    );
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
      <path d="M23 31C22 8 78 8 77 31Q50 22 23 31Z" fill={color} />
      <path d="M73 24l9 6-9 2z" fill={color} strokeWidth="2.5" />
    </g>
  );
}

/** The 2D drawing of your bean in scrubs, matching the 3D one in the corridor:
    V-neck, lanyard and badge, clipboard in the right hand. `look` adds glasses, cap, stethoscope and badge colour. */
export function Bean({ color, size = 120, wave = false, look }: { color: string; size?: number; wave?: boolean; look?: Partial<Look> | null }) {
  const L = lookOf(look);
  return (
    <motion.svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 100 125"
      fill="none"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      style={{ overflow: "visible" }}
      aria-hidden
    >
      <ellipse cx="50" cy="119" rx="26" ry="5" fill={INK} opacity=".14" />
      {/* legs and shoes */}
      <path d="M40 98v14M60 98v14" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="114" r="6" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <circle cx="60" cy="114" r="6" fill={CREAM} stroke={INK} strokeWidth="2.5" />

      {/* right arm: waves, with the clipboard in hand */}
      <motion.g
        style={{ transformBox: "view-box", originX: "76px", originY: "62px" }}
        animate={wave ? { rotate: [0, -28, 0, -28, 0] } : { rotate: 0 }}
        transition={{ duration: 1.2, repeat: wave ? Infinity : 0, repeatDelay: 1.6 }}
      >
        <path d="M76 62c6 6 8 14 7 22" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <motion.path d="M76 62c6 6 8 14 7 22" strokeWidth="6" strokeLinecap="round" animate={{ stroke: color }} />
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <rect x="76" y="78" width="17" height="23" rx="2.5" fill={BUTTER} />
          <rect x="79" y="83" width="11" height="15" rx="1" fill={CREAM} strokeWidth="1.8" />
          <rect x="80.5" y="75" width="8" height="5" rx="1.5" fill={STEEL} strokeWidth="2" />
        </g>
        <path d="M81.5 88h6M81.5 92h6M81.5 96h4" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      </motion.g>

      {/* left arm */}
      <path d="M24 62c-6 6-7 14-6 21" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <motion.path d="M24 62c-6 6-7 14-6 21" strokeWidth="6" strokeLinecap="round" animate={{ stroke: color }} />

      {/* body: the scrubs */}
      <motion.rect x="22" y="14" width="56" height="88" rx="28" stroke={INK} strokeWidth="3.5" animate={{ fill: color }} transition={{ duration: 0.35 }} />
      {/* V-neck */}
      <path d="M39 57L50 74L61 57Q50 62 39 57Z" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* pocket */}
      <path d="M30 80h12v10H30z" stroke={INK} strokeWidth="2" strokeLinejoin="round" opacity=".55" />

      {/* stethoscope */}
      {L.stethoscope && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M33 56Q50 84 67 56" stroke={INK} strokeWidth="2.8" />
          <path d="M50 77v8" stroke={INK} strokeWidth="2.4" />
          <circle cx="50" cy="88" r="4.2" fill={STEEL} stroke={INK} strokeWidth="2" />
        </g>
      )}

      {/* lanyard and badge */}
      <path d="M42 58L47 80M58 58L53 80" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {!L.stethoscope && (
        <g>
          <rect x="44" y="79" width="12" height="16" rx="2" fill={CREAM} stroke={INK} strokeWidth="2" />
          <rect x="46" y="81.5" width="8" height="3.5" rx="1" fill={L.badge} />
          <path d="M46.5 89h7M46.5 92h5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}
      {L.stethoscope && (
        <g>
          <rect x="60" y="79" width="11" height="15" rx="2" fill={CREAM} stroke={INK} strokeWidth="2" />
          <rect x="62" y="81.5" width="7" height="3.2" rx="1" fill={L.badge} />
          <path d="M62.5 88.5h6M62.5 91.5h4" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}

      {/* face */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 3.6, times: [0, 0.94, 0.97, 1], repeat: Infinity }}
        style={{ transformBox: "view-box", originX: "50px", originY: "36px" }}
      >
        <ellipse cx="41" cy="36" rx="4" ry="5.5" fill={INK} />
        <ellipse cx="59" cy="36" rx="4" ry="5.5" fill={INK} />
        <circle cx="42.3" cy="34" r="1.3" fill="#fff" />
        <circle cx="60.3" cy="34" r="1.3" fill="#fff" />
      </motion.g>
      <path d="M45 46c3 2.5 7 2.5 10 0" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="34" cy="45" rx="4" ry="2.4" fill="#f28b82" opacity=".7" />
      <ellipse cx="66" cy="45" rx="4" ry="2.4" fill="#f28b82" opacity=".7" />

      {L.glasses === "round" && (
        <g stroke={INK} strokeWidth="2.5">
          <circle cx="41" cy="36" r="8" fill="#fff" fillOpacity=".25" />
          <circle cx="59" cy="36" r="8" fill="#fff" fillOpacity=".25" />
          <path d="M49 35h2" strokeLinecap="round" />
        </g>
      )}
      {L.glasses === "square" && (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <rect x="32" y="29" width="17" height="14" rx="3" fill="#fff" fillOpacity=".25" />
          <rect x="51" y="29" width="17" height="14" rx="3" fill="#fff" fillOpacity=".25" />
          <path d="M49 35h2" strokeLinecap="round" />
        </g>
      )}

      {L.cap !== "none" && <Cap kind={L.cap} color={L.capColor} />}
    </motion.svg>
  );
}
