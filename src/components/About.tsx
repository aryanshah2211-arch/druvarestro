import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ABOUT_PILLARS } from '../data/restaurantData';

const ABOUT_KITCHEN_SRC = '/src/assets/images/about_wada_kitchen_1796484474126.jpg';

export function About() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  // Subtle vertical parallax on the wada kitchen photograph
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="story"
      aria-labelledby="about-heading"
      className="section-pad bg-[#1D382C] text-[#EFEAE0]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Story & three kitchen pillars */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 id="about-heading" className="type-h2 text-[#EFEAE0]">
                The star that doesn&apos;t move
              </h2>

              <div className="type-body mt-7 max-w-[60ch] space-y-5 text-[#EFEAE0]/86">
                <p>
                  In Marathi, Druva is the pole star—the one point in the night sky that holds its
                  place while everything around it turns. We built this dining room in Koregaon
                  Park around the same conviction: honest Maharashtrian home cooking, kept steady
                  when trends shift.
                </p>
                <p>
                  Every recipe begins in our head chef&apos;s grandmother&apos;s wada kitchen in
                  Kasba Peth. Before sunrise, whole spices are roasted over a low flame and ground
                  by hand on black basalt so the oils stay bright rather than scorched. Our misal
                  rassa simmers for nine quiet hours, while jowar bhakris are patted only when a
                  table orders them, blistered over heavy iron and brought straight out warm.
                </p>
                <p>
                  Nothing here is dressed up for theatre. We simply give old Pune cooking the time,
                  good produce, and quiet room it deserves.
                </p>
              </div>
            </div>

            {/* Three grounded pillars separated by crisp hairlines */}
            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#EFEAE0]/18 pt-8 sm:grid-cols-3 sm:gap-6">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-[1.2rem] text-[#E8A838]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[#EFEAE0]/80">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Editorial kitchen photograph with gentle scroll parallax */}
          <div className="flex flex-col lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative min-h-[380px] flex-1 overflow-hidden rounded-[6px] bg-[#1C1416]/25 sm:min-h-[460px] lg:min-h-[540px]"
            >
              {!imgError ? (
                <motion.img
                  src={ABOUT_KITCHEN_SRC}
                  alt="Hands grinding roasted red chillies, coriander seeds, and dry coconut on a traditional black basalt stone slab inside a sunlit Pune wada kitchen"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={prefersReduced ? undefined : { y: imageY }}
                  className="h-[114%] w-full -translate-y-[7%] object-cover will-change-transform"
                />
              ) : (
                <div className="flex h-full min-h-[420px] items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl text-[#EFEAE0]/90">
                    Stone-ground masalas from our Kasba Peth recipes
                  </p>
                </div>
              )}
            </div>
            <p className="mt-3 text-[0.875rem] text-[#EFEAE0]/68">
              Morning spice paste ground on a black basalt pata-varvanta before lunch service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
