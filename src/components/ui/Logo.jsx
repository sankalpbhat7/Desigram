export function Logo({ className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Circle Background (Optional - currently transparent) */}

      {/* D Shape */}
      <path
        d="M 20 20 H 50 C 70 20 80 40 50 80 H 20 V 20 Z"
        fill="#7c3aed" /* Violet 600 */
        stroke="#7c3aed"
        strokeWidth="10"
        strokeLinejoin="round"
      />

      {/* G Shape - Interlocking */}
      <path
        d="M 60 40 H 80 V 80 H 50 C 40 80 35 70 40 55"
        stroke="#a78bfa" /* Violet 400 */
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Inner D cut to make it look like a monogram */}
      <path
        d="M 35 35 V 65 H 45 C 55 65 55 35 45 35 H 35 Z"
        fill="currentColor" /* Uses text color (background essentially) to "cut" */
        className="text-background"
      />
    </svg>
  );
}

export function LogoIcon({ className }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-indigo-500 rounded-lg opacity-90 rotate-3"></div>
      <div className="relative bg-background text-foreground font-black text-xl tracking-tighter flex items-center justify-center w-full h-full rounded-lg border-2 border-violet-500 z-10">
        <span className="text-violet-600 mr-[-2px]">D</span>
        <span className="text-violet-400">G</span>
      </div>
    </div>
  )
}
