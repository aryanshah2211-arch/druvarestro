import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { OPENING_HOURS, RESTAURANT_INFO } from '../data/restaurantData';

/**
 * Stylised architectural cartographic map of Koregaon Park, Pune
 * highlighting Lane 6 off North Main Road with an animated Druva star pin.
 */
function KoregaonParkMap() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex flex-col overflow-hidden rounded-[6px] border border-[#EFEAE0]/15 bg-[#1D382C]">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/3]">
        <svg
          viewBox="0 0 600 450"
          fill="none"
          role="img"
          aria-label="Stylised street map of Koregaon Park, Pune showing Druva Resto on Lane 6 off North Main Road"
          className="h-full w-full"
        >
          {/* Base canvas: Neem Green shaded slightly deeper with Ink opacity */}
          <rect width="600" height="450" fill="#1D382C" />
          <rect width="600" height="450" fill="#1C1416" fillOpacity="0.28" />

          {/* Subtle green park blocks (Osho Teerth Park / tree-lined lanes) */}
          <rect x="34" y="28" width="142" height="106" rx="4" fill="#1D382C" />
          <rect x="438" y="294" width="132" height="122" rx="4" fill="#1D382C" />
          <rect x="208" y="302" width="182" height="114" rx="4" fill="#1D382C" fillOpacity="0.72" />
          <rect x="210" y="36" width="176" height="98" rx="4" fill="#1D382C" fillOpacity="0.72" />

          {/* Mula-Mutha canal curve near north edge */}
          <path
            d="M0 54 C140 34 290 66 440 42 C510 30 560 40 600 50"
            stroke="#EFEAE0"
            strokeOpacity="0.09"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Horizontal arterial avenues: North Main Road & South Main Road */}
          <line
            x1="0"
            y1="158"
            x2="600"
            y2="158"
            stroke="#EFEAE0"
            strokeOpacity="0.34"
            strokeWidth="10"
          />
          <line
            x1="0"
            y1="158"
            x2="600"
            y2="158"
            stroke="#E8A838"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <line
            x1="0"
            y1="334"
            x2="600"
            y2="334"
            stroke="#EFEAE0"
            strokeOpacity="0.22"
            strokeWidth="8"
          />

          {/* Vertical Koregaon Park Lanes (5, 6, 7) */}
          <line x1="186" y1="68" x2="186" y2="420" stroke="#EFEAE0" strokeOpacity="0.18" strokeWidth="5" />
          {/* Lane 6 — highlighted subtly */}
          <line x1="312" y1="74" x2="312" y2="420" stroke="#E8A838" strokeOpacity="0.52" strokeWidth="6" />
          <line x1="428" y1="68" x2="428" y2="420" stroke="#EFEAE0" strokeOpacity="0.18" strokeWidth="5" />

          {/* Secondary cross lane */}
          <line x1="186" y1="248" x2="428" y2="248" stroke="#EFEAE0" strokeOpacity="0.14" strokeWidth="4" />

          {/* Subtle Saptarishi compass rose top-right */}
          <g transform="translate(534 74)" opacity="0.65">
            <circle cx="0" cy="0" r="22" stroke="#EFEAE0" strokeOpacity="0.24" strokeWidth="1" />
            <line x1="0" y1="-26" x2="0" y2="-15" stroke="#E8A838" strokeWidth="1.2" />
            <text
              x="0"
              y="-31"
              textAnchor="middle"
              fill="#E8A838"
              fontSize="10"
              fontFamily="Hanken Grotesk, sans-serif"
              letterSpacing="0.08em"
            >
              N
            </text>
            <path
              d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
              fill="#EFEAE0"
              fillOpacity="0.7"
            />
          </g>

          {/* Street typography */}
          <text
            x="48"
            y="146"
            fill="#EFEAE0"
            fillOpacity="0.78"
            fontSize="11.5"
            fontFamily="Hanken Grotesk, sans-serif"
            letterSpacing="0.04em"
          >
            North Main Road
          </text>
          <text
            x="48"
            y="323"
            fill="#EFEAE0"
            fillOpacity="0.56"
            fontSize="11"
            fontFamily="Hanken Grotesk, sans-serif"
            letterSpacing="0.04em"
          >
            South Main Road
          </text>
          <text
            x="174"
            y="296"
            fill="#EFEAE0"
            fillOpacity="0.52"
            fontSize="10.5"
            fontFamily="Hanken Grotesk, sans-serif"
            transform="rotate(-90 174 296)"
          >
            Lane 5
          </text>
          <text
            x="298"
            y="296"
            fill="#E8A838"
            fillOpacity="0.95"
            fontSize="11"
            fontWeight="500"
            fontFamily="Hanken Grotesk, sans-serif"
            transform="rotate(-90 298 296)"
          >
            Lane 6
          </text>
          <text
            x="416"
            y="296"
            fill="#EFEAE0"
            fillOpacity="0.52"
            fontSize="10.5"
            fontFamily="Hanken Grotesk, sans-serif"
            transform="rotate(-90 416 296)"
          >
            Lane 7
          </text>
          <text
            x="52"
            y="96"
            fill="#EFEAE0"
            fillOpacity="0.45"
            fontSize="10.5"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            Osho Teerth Park
          </text>
          <text
            x="456"
            y="362"
            fill="#EFEAE0"
            fillOpacity="0.45"
            fontSize="10.5"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            Koregaon Park
          </text>

          {/* Animated location marker for Druva Resto on Lane 6 */}
          <g transform="translate(312 206)">
            {!prefersReduced && (
              <motion.circle
                cx="0"
                cy="0"
                r="24"
                stroke="#E8A838"
                strokeWidth="1.25"
                fill="none"
                initial={{ scale: 0.55, opacity: 0.75 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <circle cx="0" cy="0" r="17" fill="#3A0E1C" stroke="#E8A838" strokeWidth="1.75" />
            <path
              d="M0 -9 C0.5 -3.8 3.8 -0.5 9 0 C3.8 0.5 0.5 3.8 0 9 C-0.5 3.8 -3.8 0.5 -9 0 C-3.8 -0.5 -0.5 -3.8 0 -9 Z"
              fill="#E8A838"
            />
          </g>

          {/* Clean architectural callout next to pin */}
          <g transform="translate(338 184)">
            <rect
              x="0"
              y="0"
              width="138"
              height="44"
              rx="6"
              fill="#3A0E1C"
              stroke="#E8A838"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <text
              x="14"
              y="19"
              fill="#EFEAE0"
              fontSize="13.5"
              fontFamily="Gloock, Georgia, serif"
            >
              Druva Resto
            </text>
            <text
              x="14"
              y="34"
              fill="#EFEAE0"
              fillOpacity="0.74"
              fontSize="10.5"
              fontFamily="Hanken Grotesk, sans-serif"
            >
              Lane 6, Koregaon Park
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom map bar with direct Google Maps action */}
      <div className="flex flex-col gap-4 border-t border-[#EFEAE0]/12 bg-[#1C1416]/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-[0.875rem] text-[#EFEAE0]/78">
          Valet parking at the Lane 6 bungalow gate.
        </p>
        <a
          href={RESTAURANT_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#E8A838] px-5 py-2.5 text-[0.875rem] font-medium text-[#1C1416] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function Contact() {
  const todayDayIndex = useMemo(() => new Date().getDay(), []);

  return (
    <section
      id="visit"
      aria-labelledby="contact-heading"
      className="section-pad bg-[#1D382C] text-[#EFEAE0]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Address, contact details, and opening hours table */}
          <div className="lg:col-span-6">
            <h2 id="contact-heading" className="type-h2 text-[#EFEAE0]">
              Visit us in Koregaon Park
            </h2>

            <address className="mt-7 not-italic">
              <p className="text-[1.125rem] leading-[1.55] text-[#EFEAE0]">
                {RESTAURANT_INFO.addressLine1}
                <br />
                {RESTAURANT_INFO.addressLine2}
              </p>

              <div className="mt-5 flex flex-col gap-2 text-[0.975rem] sm:flex-row sm:items-center sm:gap-6">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center tabular-nums text-[#E8A838] underline decoration-[#E8A838]/40 underline-offset-4 transition-colors hover:decoration-[#E8A838]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center text-[#EFEAE0]/88 underline decoration-[#EFEAE0]/30 underline-offset-4 transition-colors hover:text-[#E8A838] hover:decoration-[#E8A838]"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </div>
            </address>

            {/* Hours table with today's row highlighted clearly */}
            <div className="mt-9">
              <h3 className="font-display text-[1.35rem] text-[#EFEAE0]">Opening hours</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-[0.9375rem]">
                  <thead>
                    <tr className="border-b border-[#EFEAE0]/18 text-[0.8125rem] font-medium text-[#EFEAE0]/64">
                      <th scope="col" className="py-2.5 pr-4 font-medium">
                        Day
                      </th>
                      <th scope="col" className="py-2.5 pr-4 font-medium">
                        Lunch
                      </th>
                      <th scope="col" className="py-2.5 font-medium">
                        Dinner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0]/10">
                    {OPENING_HOURS.map((row) => {
                      const isToday = row.dayIndex === todayDayIndex;
                      return (
                        <tr
                          key={row.day}
                          aria-current={isToday ? 'date' : undefined}
                          className={isToday ? 'bg-[#EFEAE0]/10' : undefined}
                        >
                          <th
                            scope="row"
                            className={`py-3 pl-2.5 pr-4 font-normal ${
                              isToday ? 'font-medium text-[#E8A838]' : 'text-[#EFEAE0]/90'
                            }`}
                          >
                            <span>{row.day}</span>
                            {isToday && (
                              <span className="ml-2 text-[0.8125rem] font-normal text-[#E8A838]">
                                · Today
                              </span>
                            )}
                          </th>
                          <td
                            className={`py-3 pr-4 tabular-nums ${
                              row.isClosed
                                ? 'text-[#EFEAE0]/58'
                                : isToday
                                ? 'text-[#EFEAE0]'
                                : 'text-[#EFEAE0]/80'
                            }`}
                          >
                            {row.lunch}
                          </td>
                          <td
                            className={`py-3 pr-2.5 tabular-nums ${
                              row.isClosed
                                ? 'text-[#EFEAE0]/58'
                                : isToday
                                ? 'text-[#EFEAE0]'
                                : 'text-[#EFEAE0]/80'
                            }`}
                          >
                            {row.dinner}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right column: Stylised Koregaon Park map panel */}
          <div className="lg:col-span-6 lg:pt-2">
            <KoregaonParkMap />
          </div>
        </div>
      </div>
    </section>
  );
}
