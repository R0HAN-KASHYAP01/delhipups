// A dog face with eyes, nose, muzzle and mouth.
// Colours are soft so it works as a background mark behind the name.
export default function DogMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Floppy ears (darker than the head) */}
      <path
        d="M14 14C6 14 3 28 6 40c2 6 9 6 12-2l2-18z"
        fill="#e3946f"
      />
      <path
        d="M50 14c8 0 11 14 8 26-2 6-9 6-12-2l-2-18z"
        fill="#e3946f"
      />

      {/* Head */}
      <path
        d="M32 10C20 10 15 19 15 30c0 6 2 10 5 13 2 5 6 11 12 11s10-6 12-11c3-3 5-7 5-13 0-11-5-20-17-20z"
        fill="#f6c3a8"
      />

      {/* Muzzle */}
      <ellipse cx="32" cy="42" rx="11" ry="9" fill="#fff6ee" />

      {/* Eyes with a small highlight */}
      <circle cx="24" cy="29" r="3.2" fill="#1f2933" />
      <circle cx="40" cy="29" r="3.2" fill="#1f2933" />
      <circle cx="25" cy="27.8" r="1" fill="#ffffff" />
      <circle cx="41" cy="27.8" r="1" fill="#ffffff" />

      {/* Nose */}
      <ellipse cx="32" cy="38.5" rx="4.4" ry="3.2" fill="#1f2933" />

      {/* Mouth and tongue */}
      <path
        d="M32 41.5v3.5m0 0c-1.8 2.2-4.6 2.2-5.8 0m5.8 0c1.8 2.2 4.6 2.2 5.8 0"
        fill="none"
        stroke="#1f2933"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M30 47.2c0 3.2 4 3.2 4 0z" fill="#e0693a" />
    </svg>
  );
}