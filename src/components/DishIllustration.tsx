import type { DishIllustrationKey } from '../data/menuData';

interface DishIllustrationProps {
  kind: DishIllustrationKey;
  title: string;
}

/**
 * Hand-crafted editorial brass-plate and botanical line artwork in the Druva
 * palette (Chalk parchment, Kokum Wine, Neem Green, Turmeric Gold, Kokum Pink).
 * Keeps every dish card visually distinct and cohesive across all 4 categories.
 */
export function DishIllustration({ kind, title }: DishIllustrationProps) {
  return (
    <div
      role="img"
      aria-label={title}
      className="relative flex h-full w-full items-center justify-center bg-[#1C1416]/[0.05] text-[#3A0E1C]"
    >
      <svg
        viewBox="0 0 400 300"
        fill="none"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      >
        {/* Subtle aged linen grid framing */}
        <rect x="14" y="14" width="372" height="272" rx="4" stroke="#3A0E1C" strokeOpacity="0.1" strokeWidth="1" />

        {/* Subtle corner pole-star tick */}
        <path
          d="M368 26 C368.3 29 370 30.7 373 31 C370 31.3 368.3 33 368 36 C367.7 33 366 31.3 363 31 C366 30.7 367.7 29 368 26 Z"
          fill="#E8A838"
          fillOpacity="0.75"
        />

        {kind === 'kothimbir-vadi' && (
          <g>
            {/* Brass plate */}
            <circle cx="200" cy="152" r="98" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.22" strokeWidth="1.25" />
            <circle cx="200" cy="152" r="88" stroke="#E8A838" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 5" />
            {/* Diamond-cut coriander vadis */}
            <g transform="translate(132 104) rotate(-14)">
              <polygon points="34,0 68,28 34,56 0,28" fill="#1D382C" fillOpacity="0.88" stroke="#E8A838" strokeWidth="1.2" />
              <circle cx="26" cy="24" r="1.6" fill="#EFEAE0" />
              <circle cx="38" cy="20" r="1.4" fill="#EFEAE0" />
              <circle cx="44" cy="31" r="1.6" fill="#EFEAE0" />
              <circle cx="30" cy="35" r="1.4" fill="#EFEAE0" />
            </g>
            <g transform="translate(184 96) rotate(12)">
              <polygon points="34,0 68,28 34,56 0,28" fill="#1D382C" fillOpacity="0.95" stroke="#E8A838" strokeWidth="1.2" />
              <circle cx="24" cy="26" r="1.6" fill="#EFEAE0" />
              <circle cx="36" cy="18" r="1.5" fill="#EFEAE0" />
              <circle cx="44" cy="29" r="1.5" fill="#EFEAE0" />
              <circle cx="32" cy="37" r="1.5" fill="#EFEAE0" />
            </g>
            <g transform="translate(160 148) rotate(-4)">
              <polygon points="36,0 72,30 36,60 0,30" fill="#1D382C" stroke="#E8A838" strokeWidth="1.2" />
              <circle cx="28" cy="27" r="1.7" fill="#EFEAE0" />
              <circle cx="40" cy="22" r="1.5" fill="#EFEAE0" />
              <circle cx="47" cy="34" r="1.5" fill="#EFEAE0" />
              <circle cx="33" cy="39" r="1.6" fill="#EFEAE0" />
            </g>
            {/* Fresh coriander sprig */}
            <path d="M242 182 C254 166 268 158 278 148" stroke="#1D382C" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="262" cy="154" rx="8" ry="5" transform="rotate(-28 262 154)" fill="#1D382C" fillOpacity="0.45" />
            <ellipse cx="272" cy="166" rx="7" ry="4.5" transform="rotate(18 272 166)" fill="#1D382C" fillOpacity="0.45" />
          </g>
        )}

        {kind === 'sabudana-vada' && (
          <g>
            <circle cx="182" cy="154" r="92" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.22" strokeWidth="1.25" />
            {/* Three golden crisp vadas with sago pearl texture */}
            {[
              { cx: 152, cy: 136, r: 30 },
              { cx: 210, cy: 134, r: 29 },
              { cx: 180, cy: 182, r: 31 },
            ].map((v, i) => (
              <g key={i}>
                <circle cx={v.cx} cy={v.cy} r={v.r} fill="#E8A838" fillOpacity="0.86" stroke="#3A0E1C" strokeOpacity="0.45" strokeWidth="1.2" />
                <circle cx={v.cx - 9} cy={v.cy - 6} r="3" fill="#EFEAE0" fillOpacity="0.6" />
                <circle cx={v.cx + 8} cy={v.cy - 9} r="2.6" fill="#EFEAE0" fillOpacity="0.55" />
                <circle cx={v.cx + 4} cy={v.cy + 7} r="3.2" fill="#EFEAE0" fillOpacity="0.6" />
                <circle cx={v.cx - 8} cy={v.cy + 8} r="2.2" fill="#3A0E1C" fillOpacity="0.25" />
              </g>
            ))}
            {/* Dahi katori on side */}
            <circle cx="294" cy="192" r="34" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.35" strokeWidth="1.4" />
            <circle cx="294" cy="192" r="26" fill="#EFEAE0" stroke="#E8A838" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="294" cy="192" r="6" fill="#C4405A" fillOpacity="0.4" />
          </g>
        )}

        {kind === 'kolhapuri-tikka' && (
          <g>
            {/* Oblong stone platter */}
            <rect x="78" y="92" width="244" height="120" rx="60" fill="#3A0E1C" fillOpacity="0.92" />
            <rect x="86" y="100" width="228" height="104" rx="52" stroke="#E8A838" strokeOpacity="0.45" strokeWidth="1" />
            {/* Skewer line */}
            <line x1="108" y1="152" x2="292" y2="152" stroke="#E8A838" strokeOpacity="0.65" strokeWidth="1.5" />
            {/* Charred spiced morsels */}
            {[140, 180, 220, 258].map((x, idx) => (
              <g key={x}>
                <rect
                  x={x - 16}
                  y={132 + (idx % 2 === 0 ? -3 : 3)}
                  width="32"
                  height="38"
                  rx="11"
                  fill="#C4405A"
                  stroke="#E8A838"
                  strokeOpacity="0.55"
                  strokeWidth="1.1"
                />
                <path
                  d={`M${x - 7} ${145 + (idx % 2 === 0 ? -3 : 3)} L${x + 8} ${151 + (idx % 2 === 0 ? -3 : 3)}`}
                  stroke="#1C1416"
                  strokeOpacity="0.5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            ))}
            {/* Lime half */}
            <circle cx="296" cy="218" r="18" fill="#EFEAE0" stroke="#1D382C" strokeWidth="2" />
            <path d="M296 202 V234 M280 218 H312" stroke="#1D382C" strokeOpacity="0.4" strokeWidth="1" />
          </g>
        )}

        {kind === 'bharli-vangi' && (
          <g>
            {/* Copper handi top view */}
            <circle cx="200" cy="152" r="92" fill="#511629" fillOpacity="0.92" stroke="#E8A838" strokeWidth="1.6" />
            <circle cx="200" cy="152" r="78" fill="#3A0E1C" stroke="#E8A838" strokeOpacity="0.35" strokeWidth="1" />
            {/* Four stuffed baby brinjals radiating */}
            {[0, 90, 180, 270].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 200 152)`}>
                <ellipse cx="200" cy="112" rx="20" ry="26" fill="#C4405A" fillOpacity="0.72" stroke="#EFEAE0" strokeOpacity="0.45" strokeWidth="1" />
                <path d="M200 84 L194 96 L200 93 L206 96 Z" fill="#1D382C" />
                <line x1="200" y1="100" x2="200" y2="128" stroke="#E8A838" strokeWidth="1.3" />
              </g>
            ))}
            <circle cx="200" cy="152" r="10" fill="#E8A838" fillOpacity="0.75" />
          </g>
        )}

        {kind === 'rassa-duet' && (
          <g>
            {/* Twin hammered brass bowls: Tambada (red) & Pandhra (white) */}
            <circle cx="144" cy="152" r="68" fill="#EFEAE0" stroke="#E8A838" strokeWidth="2.5" />
            <circle cx="144" cy="152" r="56" fill="#C4405A" />
            <circle cx="144" cy="152" r="40" stroke="#E8A838" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="5 6" />
            <circle cx="134" cy="144" r="4" fill="#3A0E1C" fillOpacity="0.4" />
            <circle cx="156" cy="160" r="3" fill="#3A0E1C" fillOpacity="0.4" />

            <circle cx="262" cy="152" r="68" fill="#EFEAE0" stroke="#E8A838" strokeWidth="2.5" />
            <circle cx="262" cy="152" r="56" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.18" strokeWidth="1" />
            <circle cx="262" cy="152" r="38" stroke="#1D382C" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 5" />
            <ellipse cx="256" cy="148" rx="6" ry="3" transform="rotate(-24 256 148)" fill="#1D382C" fillOpacity="0.7" />
            <ellipse cx="269" cy="155" rx="6" ry="3" transform="rotate(20 269 155)" fill="#1D382C" fillOpacity="0.7" />
          </g>
        )}

        {kind === 'zunka' && (
          <g>
            {/* Seasoned iron kadhai with handles */}
            <path d="M92 146 C80 146 78 164 92 164" stroke="#1C1416" strokeWidth="4" strokeLinecap="round" />
            <path d="M308 146 C320 146 322 164 308 164" stroke="#1C1416" strokeWidth="4" strokeLinecap="round" />
            <circle cx="200" cy="155" r="92" fill="#1C1416" />
            <circle cx="200" cy="155" r="78" fill="#E8A838" fillOpacity="0.9" />
            {/* Mustard & curry leaf tempering */}
            <circle cx="176" cy="136" r="2.2" fill="#1C1416" />
            <circle cx="218" cy="142" r="2" fill="#1C1416" />
            <circle cx="192" cy="176" r="2.3" fill="#1C1416" />
            <circle cx="224" cy="170" r="1.9" fill="#1C1416" />
            <circle cx="166" cy="166" r="2" fill="#1C1416" />
            <ellipse cx="198" cy="150" rx="12" ry="6" transform="rotate(-25 198 150)" fill="#1D382C" />
            <ellipse cx="212" cy="162" rx="10" ry="5" transform="rotate(30 212 162)" fill="#1D382C" />
          </g>
        )}

        {kind === 'jowar-bhakri' && (
          <g>
            {/* Blistered hand-patted bhakri on brass thali */}
            <circle cx="200" cy="152" r="102" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.2" strokeWidth="1.2" />
            <circle cx="200" cy="152" r="82" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.55" strokeWidth="1.6" />
            {/* Organic toasted char blisters */}
            <ellipse cx="168" cy="126" rx="12" ry="8" transform="rotate(-18 168 126)" fill="#3A0E1C" fillOpacity="0.65" />
            <ellipse cx="232" cy="138" rx="9" ry="6" transform="rotate(24 232 138)" fill="#3A0E1C" fillOpacity="0.55" />
            <ellipse cx="188" cy="186" rx="14" ry="7" transform="rotate(10 188 186)" fill="#3A0E1C" fillOpacity="0.6" />
            <ellipse cx="228" cy="178" rx="8" ry="5" transform="rotate(-22 228 178)" fill="#3A0E1C" fillOpacity="0.45" />
            <circle cx="198" cy="152" r="46" stroke="#E8A838" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 6" />
          </g>
        )}

        {kind === 'masale-bhaat' && (
          <g>
            {/* Brass platter of spiced Indrayani rice with cashews & grated coconut */}
            <circle cx="200" cy="152" r="96" fill="#EFEAE0" stroke="#E8A838" strokeWidth="2" />
            <circle cx="200" cy="152" r="78" fill="#E8A838" fillOpacity="0.34" />
            {/* Bay leaf */}
            <path d="M168 122 Q200 100 228 128 Q196 142 168 122 Z" fill="#1D382C" fillOpacity="0.82" />
            {/* Cashews */}
            <path d="M158 164 C158 152 174 152 174 162" stroke="#EFEAE0" strokeWidth="6" strokeLinecap="round" />
            <path d="M222 176 C222 164 238 164 238 174" stroke="#EFEAE0" strokeWidth="6" strokeLinecap="round" />
            {/* Coconut shreds & spice dots */}
            <line x1="186" y1="156" x2="206" y2="152" stroke="#EFEAE0" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="194" y1="168" x2="212" y2="174" stroke="#EFEAE0" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="200" cy="152" r="3" fill="#C4405A" />
            <circle cx="176" cy="182" r="2.5" fill="#3A0E1C" />
            <circle cx="230" cy="148" r="2.5" fill="#3A0E1C" />
          </g>
        )}

        {kind === 'varan-bhaat' && (
          <g>
            {/* Comforting bowl of rice poured with golden varan & lime */}
            <circle cx="200" cy="152" r="92" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.25" strokeWidth="1.5" />
            <circle cx="200" cy="152" r="72" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.12" strokeWidth="1" />
            {/* Golden varan pour */}
            <path
              d="M158 148 C154 118 194 102 222 118 C246 132 246 172 220 186 C190 202 162 178 158 148 Z"
              fill="#E8A838"
              fillOpacity="0.88"
            />
            {/* Ghee sheen ring */}
            <circle cx="198" cy="150" r="24" stroke="#EFEAE0" strokeOpacity="0.7" strokeWidth="1.4" />
            {/* Lime wedge */}
            <path d="M254 198 A26 26 0 0 1 290 162 L272 180 Z" fill="#1D382C" />
            <path d="M258 194 A21 21 0 0 1 286 166 L272 180 Z" fill="#EFEAE0" />
          </g>
        )}

        {kind === 'puran-poli' && (
          <g>
            {/* Folded golden puran poli & saffron milk katori */}
            <circle cx="182" cy="154" r="94" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.22" strokeWidth="1.2" />
            {/* Folded quarter-round poli */}
            <path d="M114 176 L182 88 L250 176 Q182 212 114 176 Z" fill="#E8A838" fillOpacity="0.82" stroke="#3A0E1C" strokeOpacity="0.4" strokeWidth="1.3" />
            <path d="M182 88 L182 194" stroke="#3A0E1C" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />
            {/* Saffron milk brass bowl */}
            <circle cx="292" cy="196" r="36" fill="#EFEAE0" stroke="#E8A838" strokeWidth="2.2" />
            <circle cx="292" cy="196" r="27" fill="#E8A838" fillOpacity="0.28" />
            <line x1="284" y1="194" x2="296" y2="190" stroke="#C4405A" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="290" y1="201" x2="302" y2="198" stroke="#C4405A" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {kind === 'shrikhand' && (
          <g>
            {/* Earthen matka top view */}
            <circle cx="200" cy="152" r="88" fill="#511629" fillOpacity="0.88" />
            <circle cx="200" cy="152" r="72" fill="#E8A838" fillOpacity="0.72" />
            {/* Whipped silk swirl */}
            <path
              d="M200 152 C200 138 220 138 220 152 C220 172 180 172 180 150 C180 124 234 124 234 154"
              stroke="#EFEAE0"
              strokeOpacity="0.82"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Saffron threads & pistachio */}
            <line x1="188" y1="146" x2="202" y2="140" stroke="#C4405A" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="202" y1="160" x2="216" y2="156" stroke="#C4405A" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="192" cy="160" rx="5" ry="2.5" transform="rotate(-30 192 160)" fill="#1D382C" />
            <ellipse cx="212" cy="144" rx="5" ry="2.5" transform="rotate(20 212 144)" fill="#1D382C" />
          </g>
        )}

        {kind === 'basundi' && (
          <g>
            {/* Two hammered brass katoris of slow-reduced basundi */}
            <circle cx="200" cy="152" r="88" fill="#EFEAE0" stroke="#E8A838" strokeWidth="2.5" />
            <circle cx="200" cy="152" r="74" fill="#EFEAE0" stroke="#3A0E1C" strokeOpacity="0.16" strokeWidth="1" />
            <circle cx="200" cy="152" r="64" fill="#E8A838" fillOpacity="0.24" />
            {/* Charoli seeds & nutmeg fleck */}
            {[
              [184, 138],
              [214, 142],
              [198, 156],
              [180, 168],
              [220, 166],
              [204, 132],
            ].map(([cx, cy], idx) => (
              <ellipse
                key={idx}
                cx={cx}
                cy={cy}
                rx="4.2"
                ry="2.5"
                transform={`rotate(${idx * 35} ${cx} ${cy})`}
                fill="#511629"
                fillOpacity="0.72"
              />
            ))}
            <line x1="194" y1="148" x2="208" y2="145" stroke="#C4405A" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {/* Fallbacks for the four photographed signature plates if an image fails to load */}
        {(kind === 'puneri-misal' ||
          kind === 'mutton-sukka' ||
          kind === 'thalipeeth' ||
          kind === 'ukadiche-modak') && (
          <g>
            <circle cx="200" cy="152" r="94" fill="#3A0E1C" fillOpacity="0.9" stroke="#E8A838" strokeWidth="2" />
            <circle cx="200" cy="152" r="68" stroke="#EFEAE0" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6" />
            <path
              d="M200 112 C202 136 216 150 240 152 C216 154 202 168 200 192 C198 168 184 154 160 152 C184 150 198 136 200 112 Z"
              fill="#E8A838"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
