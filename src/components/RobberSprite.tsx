interface RobberSpriteProps {
  currentLoot: number;
  houseCount: number;
  activeHouseIndex: number | null;
}

export function RobberSprite({ currentLoot, houseCount, activeHouseIndex }: RobberSpriteProps) {
  // Calculate horizontal percentage along the street sidewalk
  const clampedIdx = activeHouseIndex !== null ? activeHouseIndex : 0;
  const percent =
    houseCount <= 1 ? 50 : ((clampedIdx + 0.5) / houseCount) * 100;

  const bagScale = currentLoot === 0 ? 0.85 : currentLoot >= 25 ? 1.18 : 1.02;

  return (
    <div
      className="pointer-events-none relative h-14 w-full overflow-visible"
      aria-hidden="true"
    >
      <div
        className="absolute bottom-0 -translate-x-1/2 transition-all duration-300 ease-out"
        style={{ left: `${percent}%` }}
      >
        <div className="animate-robber-bob flex flex-col items-center">
          <svg viewBox="0 0 68 58" className="h-14 w-16 drop-shadow-md">
            {/* Loot Sack behind/beside robber */}
            <g transform={`translate(42, 22) scale(${bagScale})`}>
              <path
                d="M0 10 C-4 18, -3 28, 8 28 C19 28, 20 18, 15 10 L11 4 L4 4 Z"
                fill={currentLoot > 0 ? '#D97706' : '#64748B'}
                stroke="#0F172A"
                strokeWidth="1.6"
              />
              <path d="M4 4 L11 4" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
              {currentLoot > 0 && (
                <text
                  x="7.5"
                  y="21"
                  textAnchor="middle"
                  fill="#FEF3C7"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  $
                </text>
              )}
            </g>

            {/* Robber Legs */}
            <rect x="23" y="42" width="6" height="11" rx="2" fill="#0F172A" />
            <rect x="33" y="42" width="6" height="11" rx="2" fill="#0F172A" />
            {/* Sneakers */}
            <rect x="21" y="51" width="9" height="4" rx="2" fill="#F8FAFC" />
            <rect x="33" y="51" width="9" height="4" rx="2" fill="#F8FAFC" />

            {/* Striped Sweater Torso */}
            <rect x="20" y="25" width="22" height="19" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <line x1="21" y1="30" x2="41" y2="30" stroke="#F8FAFC" strokeWidth="2.5" />
            <line x1="21" y1="36" x2="41" y2="36" stroke="#F8FAFC" strokeWidth="2.5" />

            {/* Head */}
            <circle cx="31" cy="17" r="10.5" fill="#FDBA74" stroke="#0F172A" strokeWidth="1.5" />
            {/* Beanie */}
            <path d="M20.5 15 C20.5 7, 41.5 7, 41.5 15 Z" fill="#0F172A" />
            <rect x="19.5" y="12.5" width="23" height="3.5" rx="1.5" fill="#334155" />
            {/* Domino Mask */}
            <rect x="22" y="14.5" width="18" height="5.5" rx="2.7" fill="#0F172A" />
            {/* Eyes */}
            <circle cx="27" cy="17.2" r="1.5" fill="#FFFFFF" />
            <circle cx="35" cy="17.2" r="1.5" fill="#FFFFFF" />
          </svg>
        </div>
      </div>
    </div>
  );
}
