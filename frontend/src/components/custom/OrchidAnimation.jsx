export const OrchidAnimation = ({ className = '' }) => (
    <div className={`relative ${className}`}>
        <svg viewBox="0 0 300 300" className="w-full h-full orchid-bloom" xmlns="http://www.w3.org/2000/svg">
        {/* Center circle */}
        <circle cx="150" cy="150" r="15" fill="#F1C40F" className="petal-1" />

        {/* Petal 1 - Top */}
        <path
            d="M150 135 Q130 80 150 40 Q170 80 150 135"
        fill="#1B4F72"
        opacity="0.9"
        className="petal-1"
      />
        <path
            d="M150 135 Q135 85 150 50 Q165 85 150 135"
        fill="#2E86C1"
        opacity="0.5"
        className="petal-1"
      />

        {/* Petal 2 - Bottom Left */}
        <path
            d="M140 160 Q80 180 55 230 Q110 200 140 160"
        fill="#1B4F72"
        opacity="0.9"
        className="petal-2"
      />
        <path
            d="M140 160 Q90 175 65 220 Q105 195 140 160"
        fill="#2E86C1"
        opacity="0.5"
        className="petal-2"
      />

        {/* Petal 3 - Bottom Right */}
        <path
            d="M160 160 Q220 180 245 230 Q190 200 160 160"
        fill="#1B4F72"
        opacity="0.9"
        className="petal-3"
      />
        <path
            d="M160 160 Q210 175 235 220 Q195 195 160 160"
        fill="#2E86C1"
        opacity="0.5"
        className="petal-3"
      />

        {/* Small accent dots */}
        <circle cx="150" cy="45" r="4" fill="#F1C40F" className="petal-1" opacity="0.7" />
        <circle cx="60" cy="225" r="4" fill="#F1C40F" className="petal-2" opacity="0.7" />
        <circle cx="240" cy="225" r="4" fill="#F1C40F" className="petal-3" opacity="0.7" />

        {/* Stem */}
        <path
            d="M150 165 Q148 200 145 260"
        stroke="#27AE60"
        strokeWidth="3"
        fill="none"
        className="petal-3"
      />
        <ellipse cx="135" cy="220" rx="12" ry="6" fill="#27AE60" opacity="0.6" transform="rotate(-30 135 220)" className="petal-3" />
        <ellipse cx="155" cy="240" rx="10" ry="5" fill="#27AE60" opacity="0.5" transform="rotate(20 155 240)" className="petal-3" />
    </svg>
  </div >
);

export const FloatingOrchidPetals = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
{
    [
        { x: '10%', y: '20%', size: 30, delay: 0, rotate: 15 },
        { x: '80%', y: '15%', size: 25, delay: 0.5, rotate: -20 },
        { x: '60%', y: '70%', size: 20, delay: 1, rotate: 45 },
        { x: '25%', y: '60%', size: 22, delay: 1.5, rotate: -30 },
    ].map((p, i) => (
        <div
            key={i}
            className="absolute rice-sway"
        style = {{ left: p.x, top: p.y, animationDelay: `${p.delay}s` }}
      >
    <svg width={p.size} height={p.size * 1.5} viewBox="0 0 20 30" style={{ transform: `rotate(${p.rotate}deg)` }}>
        <path d ="M10 0 Q0 15 10 30 Q20 15 10 0" fill="#1B4F72" opacity="0.08" />
        </svg >
      </div >
    ))}
  </div >
);

