import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HeroConstellation } from './BrandMark';
import { RESTAURANT_INFO } from '../data/restaurantData';

const HERO_THALI_SRC = '/src/assets/images/hero_thali_overhead_1796484473276.jpg';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  // Scroll-linked gentle rotation of the overhead brass thali
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const thaliRotation = useTransform(scrollYProgress, [0, 1], [0, 42]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#3A0E1C] pt-[84px] text-[#EFEAE0]"
    >
      {/* Main hero split */}
      <div className="mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-14">
        {/* Left column: Wordmark, lede, and two CTAs */}
        <div className="z-10 lg:col-span-6">
          <h1 id="hero-heading" className="type-hero text-[#EFEAE0]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                Druva
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Resto
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="type-lede mt-6 max-w-[44ch] text-[#EFEAE0]/85"
          >
            Maharashtrian food, cooked slowly and served the way a Pune home would.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#reserve"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#E8A838] px-7 py-3 text-[0.9375rem] font-medium text-[#1C1416] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
            >
              Reserve a table
            </a>
            <a
              href="#menu"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#EFEAE0]/35 px-7 py-3 text-[0.9375rem] font-medium text-[#EFEAE0] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#E8A838] hover:text-[#E8A838] active:translate-y-0"
            >
              See the menu
            </a>
          </motion.div>
        </div>

        {/* Right column: Overhead brass thali with scroll rotation & Saptarishi constellation */}
        <div className="relative mx-auto flex w-full max-w-[340px] items-center justify-center sm:max-w-[440px] lg:col-span-6 lg:max-w-[540px]">
          <div className="relative aspect-square w-full">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={prefersReduced ? undefined : { rotate: thaliRotation }}
              className="relative h-full w-full will-change-transform"
            >
              {!imgError ? (
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#3A0E1C] shadow-[0_24px_70px_rgba(28,20,22,0.55)]">
                  <img
                    src={HERO_THALI_SRC}
                    alt="Top-down view of a traditional hammered brass Maharashtrian thali holding misal rassa, mutton sukka, golden varan dal, pink solkadhi, jowar bhakri, kothimbir vadi, green thecha, and steamed ukadiche modak"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full scale-[1.03] object-cover"
                  />
                  {/* Subtle edge blend into Kokum Wine */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#E8A838]/20"
                    style={{
                      background:
                        'radial-gradient(circle, transparent 58%, rgba(58, 14, 28, 0.72) 100%)',
                    }}
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full border border-[#E8A838]/30 bg-[#511629] p-10 text-center">
                  <span className="font-display text-2xl text-[#EFEAE0]">
                    Traditional Maharashtrian Thali
                  </span>
                </div>
              )}
            </motion.div>

            {/* Constellation overlay drawing on load and anchoring to the thali */}
            <HeroConstellation />
          </div>
        </div>
      </div>

      {/* Quiet bottom information strip */}
      <div className="border-t border-[#EFEAE0]/14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2.5 px-5 py-5 text-[0.875rem] text-[#EFEAE0]/78 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span>{RESTAURANT_INFO.hoursSummary}</span>
            <span aria-hidden="true" className="text-[#E8A838]/70">
              ·
            </span>
            <span>Lane 6, Koregaon Park, Pune</span>
          </div>
          <p className="text-[#EFEAE0]/78">
            Vegetarian and non-vegetarian kitchens kept apart
          </p>
        </div>
      </div>
    </section>
  );
}
