import { motion, useReducedMotion } from 'motion/react';

interface DruvaStarProps {
  className?: string;
  size?: number;
}

/**
 * Geometric four-point Pole Star mark — the fixed point of Druva Resto.
 */
export function DruvaStar({ className = '', size = 20 }: DruvaStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1.5C12.65 7.45 16.55 11.35 22.5 12C16.55 12.65 12.65 16.55 12 22.5C11.35 16.55 7.45 12.65 1.5 12C7.45 11.35 11.35 7.45 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Saptarishi (Big Dipper) constellation whose two pointer stars (Kratu & Pulaha)
 * sight directly onto the Druva Pole Star anchored to the Hero thali plate.
 */
export function HeroConstellation() {
  const prefersReduced = useReducedMotion();

  // Saptarishi 7 stars (coordinates mapped around the top-left arc of the thali)
  const stars = [
    { id: 'marichi', cx: 28, cy: 138, r: 2.3 },
    { id: 'vasishtha', cx: 64, cy: 102, r: 2.6 },
    { id: 'angiras', cx: 112, cy: 86, r: 2.4 },
    { id: 'atri', cx: 158, cy: 96, r: 2.5 },
    { id: 'pulastya', cx: 176, cy: 144, r: 2.3 },
    { id: 'pulaha', cx: 234, cy: 132, r: 2.6 },
    { id: 'kratu', cx: 222, cy: 80, r: 2.8 },
  ];

  // Pole star sits on the rim/axis of the thali plate
  const druvaPos = { cx: 342, cy: 196 };

  return (
    <svg
      viewBox="0 0 540 540"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      {/* Subtle orbital ring around the brass thali */}
      <motion.circle
        cx="270"
        cy="270"
        r="226"
        stroke="#E8A838"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeDasharray="3 7"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Saptarishi main asterism path */}
      <motion.path
        d="M28 138 L64 102 L112 86 L158 96 L176 144 L234 132 L222 80 L158 96"
        stroke="#E8A838"
        strokeOpacity="0.62"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.35, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Pointer sightline from Kratu & Pulaha linking Saptarishi to the Druva Pole Star on the plate */}
      <motion.path
        d={`M222 80 L${druvaPos.cx} ${druvaPos.cy}`}
        stroke="#E8A838"
        strokeOpacity="0.82"
        strokeWidth="1.15"
        strokeDasharray="4 5"
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Saptarishi seven star nodes popping in */}
      {stars.map((star, index) => (
        <motion.g
          key={star.id}
          initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.35,
            delay: prefersReduced ? 0 : 0.45 + index * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: `${star.cx}px ${star.cy}px` }}
        >
          <circle cx={star.cx} cy={star.cy} r={star.r + 3} fill="#E8A838" fillOpacity="0.14" />
          <circle cx={star.cx} cy={star.cy} r={star.r} fill="#EFEAE0" />
        </motion.g>
      ))}

      {/* Druva Pole Star anchor linking to the thali */}
      <motion.g
        initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.55,
          delay: prefersReduced ? 0 : 1.55,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformOrigin: `${druvaPos.cx}px ${druvaPos.cy}px` }}
      >
        <circle
          cx={druvaPos.cx}
          cy={druvaPos.cy}
          r="15"
          stroke="#E8A838"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <path
          d={`M${druvaPos.cx} ${druvaPos.cy - 10} C${druvaPos.cx + 0.6} ${druvaPos.cy - 4.2} ${druvaPos.cx + 4.2} ${druvaPos.cy - 0.6} ${druvaPos.cx + 10} ${druvaPos.cy} C${druvaPos.cx + 4.2} ${druvaPos.cy + 0.6} ${druvaPos.cx + 0.6} ${druvaPos.cy + 4.2} ${druvaPos.cx} ${druvaPos.cy + 10} C${druvaPos.cx - 0.6} ${druvaPos.cy + 4.2} ${druvaPos.cx - 4.2} ${druvaPos.cy + 0.6} ${druvaPos.cx - 10} ${druvaPos.cy} C${druvaPos.cx - 4.2} ${druvaPos.cy - 0.6} ${druvaPos.cx - 0.6} ${druvaPos.cy - 4.2} ${druvaPos.cx} ${druvaPos.cy - 10} Z`}
          fill="#E8A838"
        />
      </motion.g>
    </svg>
  );
}

/**
 * Quiet static Saptarishi motif used as a brand echo in the Reservation section.
 */
export function QuietConstellation({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 66 L44 46 L82 40 L116 48 L126 76 L168 70 L162 36 L116 48"
        stroke="#E8A838"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M162 36 L238 22"
        stroke="#E8A838"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      {[
        [14, 66],
        [44, 46],
        [82, 40],
        [116, 48],
        [126, 76],
        [168, 70],
        [162, 36],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2" fill="#EFEAE0" fillOpacity="0.85" />
      ))}
      <path
        d="M238 13 C238.5 18.2 241.8 21.5 247 22 C241.8 22.5 238.5 25.8 238 31 C237.5 25.8 234.2 22.5 229 22 C234.2 21.5 237.5 18.2 238 13 Z"
        fill="#E8A838"
      />
    </svg>
  );
}
