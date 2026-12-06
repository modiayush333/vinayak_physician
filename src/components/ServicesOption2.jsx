import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  HeartPulse,
  Activity,
  Stethoscope,
  Droplets,
  Droplet,
  ShieldCheck,
  Hospital,
  Pill,
  Siren,
  HeartCrack,
  Thermometer,
  Dna,
  ArrowUpRight,
} from 'lucide-react'
import { servicesData } from '../assets/Data/Services'
import { openBookingModal } from './BookingModal'

const EASE = [0.22, 1, 0.36, 1]

const SERVICE_ICONS = {
  1: ShieldCheck,
  2: HeartCrack,
  3: HeartPulse,
  4: Thermometer,
  5: Activity,
  6: Droplet,
  7: Droplets,
  8: Dna,
  9: Stethoscope,
  10: Hospital,
  11: Pill,
  12: Pill,
  13: Activity,
  14: Siren,
}

export default function ServicesOption2() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.1 })
  const [showAll, setShowAll] = useState(false)

  const items = servicesData.items || []
  const visibleItems = showAll ? items : items.slice(0, 8)

  return (
    <section
      ref={sectionRef}
      id="services-option-2"
      className="relative w-full bg-site-bg py-16 sm:py-20 lg:py-24 text-[#173653] overflow-hidden transition-colors duration-300 border-t border-[#E7DECE]/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-[1440px] relative z-10">
        {/* ============================================================== */}
        {/* TOP SPLIT HEADER: Title (Left) + Intro Paragraph (Right)       */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-12 items-end mb-10 sm:mb-12 lg:mb-14">
          {/* Left: Badge + Editorial Headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, ease: EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE7DC] border border-[#E7DECE] text-xs sm:text-sm font-semibold text-[#795744] mb-4 sm:mb-5 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#A9C9E5]" />
              <span>Our Medical Services</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="font-serif text-2xl min-[420px]:text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem] text-[#173653] font-normal tracking-tight leading-[1.14]"
              style={{ fontFamily: "'Playfair Display', Georgia, Cambria, serif" }}
            >
              We Offer a Wide Range of{' '}
              <span className="text-[#795744]">Clinical &amp; Medical Services</span>
            </motion.h2>
          </div>

          {/* Right: Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="text-sm sm:text-base lg:text-lg text-[#795744]/90 font-normal leading-relaxed lg:pb-1"
          >
            Our clinic provides accurate, compassionate, and comprehensive physician care.
            From routine health checkups to specialized cardiology, diabetes, and ICU support,
            we deliver trusted treatment every time.
          </motion.p>
        </div>

        {/* ============================================================== */}
        {/* 4-COLUMN SERVICE CARDS GRID (Exact to Reference Image)         */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {visibleItems.map((item, idx) => {
            const Icon = SERVICE_ICONS[item.id] || Stethoscope

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.05 * (idx % 4), ease: EASE }}
                onClick={openBookingModal}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openBookingModal()
                  }
                }}
                className="group relative rounded-3xl bg-white border border-[#E7DECE]/90 p-6 sm:p-7 shadow-[0_8px_28px_rgba(23,54,83,0.05)] hover:shadow-[0_14px_36px_rgba(23,54,83,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[16rem] sm:min-h-[17.5rem] cursor-pointer text-left"
              >
                <div>
                  {/* Top Outline Icon */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-start text-[#173653]">
                    <Icon className="w-10 h-10 sm:w-11 sm:h-11 stroke-[1.4] group-hover:scale-105 transition-transform duration-300" />
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-6 text-lg sm:text-xl font-semibold text-[#173653] leading-snug tracking-tight">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-2.5 text-xs sm:text-sm text-[#795744]/85 font-normal leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Bottom-Right Circular Arrow Button */}
                <div className="mt-6 flex justify-end">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#173653] group-hover:bg-[#795744] text-white flex items-center justify-center transition-colors duration-300 shadow-xs"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Toggle Button to Show All 14 Services */}
        {items.length > 8 && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EFE7DC] hover:bg-[#795744] text-[#795744] hover:text-white border border-[#E7DECE] text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer shadow-xs"
            >
              {showAll ? 'Show Fewer Services' : `View All ${items.length} Services`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

