import { useRef, useState, useEffect, useMemo } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import emergencyBannerImg from '../assets/Images/emergency_care_banner.webp'
import { footerData } from '../assets/Data/Footer'

import iconSpecializedCare from '../assets/Images/icon_specialized_care.webp'
import iconIcuPatients from '../assets/Images/icon_icu_patients.webp'
import iconAdvancedTech from '../assets/Images/icon_advanced_tech.webp'
import iconComprehensiveCare from '../assets/Images/icon_comprehensive_care.webp'
import iconPersonalizedTreatment from '../assets/Images/icon_personalized_treatment.webp'
import iconContinuousSupport from '../assets/Images/icon_continuous_support.webp'

const EASE = [0.22, 1, 0.36, 1]

const WHY_FEATURES = [
  {
    id: 'specialized',
    icon: iconSpecializedCare,
    title: 'Specialized Medical Care',
    description:
      'Expertise in cardiology, diabetes, general medicine and critical care.',
  },
  {
    id: 'icu',
    icon: iconIcuPatients,
    title: '5,000+ ICU Patients Treated',
    description:
      'Proven experience in managing critical patients.',
  },
  {
    id: 'tech',
    icon: iconAdvancedTech,
    title: 'Advanced Technology',
    description:
      'Modern diagnostic and treatment equipment for accurate care.',
  },
  {
    id: 'comprehensive',
    icon: iconComprehensiveCare,
    title: 'Comprehensive Care',
    description:
      'Integrated medical services under one roof.',
  },
  {
    id: 'personalized',
    icon: iconPersonalizedTreatment,
    title: 'Personalized Treatment',
    description:
      'Individualized care plans based on your health needs.',
  },
  {
    id: 'support',
    icon: iconContinuousSupport,
    title: 'Continuous Support',
    description:
      'From consultation to treatment and follow-up, we are with you at every step.',
  },
]

const MARQUEE_ITEMS = [
  'Compassionate Care',
  'Personalized Healing',
  'Expert Cardiology',
  '24×7 Emergency Support',
  'Trusted Physician',
]

function ScrollRevealChar({ char, index, total, progress }) {
  const start = index / total
  const end = Math.min(1, (index + 1) / total)
  const color = useTransform(progress, [start, end], ['#B6C7D6', '#173653'])

  return (
    <motion.span style={{ color }} className="inline-block">
      {char}
    </motion.span>
  )
}

function ScrollRevealHeading({ text }) {
  const headingRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 88%', 'start 38%'],
  })

  const { words, totalChars } = useMemo(() => {
    const splitWords = text.split(' ')
    let count = 0
    const mapped = splitWords.map((word) => {
      const chars = word.split('').map((ch) => ({
        ch,
        idx: count++,
      }))
      return chars
    })
    return { words: mapped, totalChars: Math.max(1, count) }
  }, [text])

  return (
    <h2
      ref={headingRef}
      className="font-serif text-2xl min-[420px]:text-3xl sm:text-4xl md:text-[2.5rem] lg:text-[2.85rem] xl:text-[3.25rem] font-semibold tracking-tight leading-[1.15] flex flex-wrap gap-x-2.5 sm:gap-x-3"
      style={{ fontFamily: "'Playfair Display', Georgia, Cambria, serif" }}
    >
      {words.map((wordChars, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {wordChars.map(({ ch, idx }) => (
            <ScrollRevealChar
              key={idx}
              char={ch}
              index={idx}
              total={totalChars}
              progress={scrollYProgress}
            />
          ))}
        </span>
      ))}
    </h2>
  )
}

export default function ClinicFacilityBanner() {
  const sectionRef = useRef(null)
  const bannerRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.1 })
  const [hasReachedBanner, setHasReachedBanner] = useState(false)
  const { brand, hospital } = footerData

  // Shutter reveal while approaching (bg-fixed), then simple normal scroll with image + card once reached (rect.top <= 0)
  useEffect(() => {
    let rafId = null
    const checkPosition = () => {
      if (!bannerRef.current) return
      const rect = bannerRef.current.getBoundingClientRect()
      setHasReachedBanner(rect.top <= 0)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        checkPosition()
        rafId = null
      })
    }

    checkPosition()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', checkPosition, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', checkPosition)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="healthcare-facility"
      className="relative w-full bg-site-bg text-[#173653] overflow-hidden transition-colors duration-300"
    >
      {/* ============================================================== */}
      {/* 1. WHY VINAYAK HEART & MEDICARE? (6-Column Icon Feature Grid)  */}
      {/* ============================================================== */}
      <div className="bg-site-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-[1440px] py-14 sm:py-18 lg:py-20">
          {/* Header with Scroll Character-Reveal Title */}
          <div className="max-w-3xl mb-10 sm:mb-12 lg:mb-14">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: EASE }}
              className="block text-xs sm:text-sm md:text-base font-medium text-[#795744] tracking-wide mb-2"
            >
              Why choose us
            </motion.span>

            <ScrollRevealHeading text="Why Vinayak Heart & Medicare?" />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="mt-3 text-sm sm:text-base lg:text-lg text-[#795744]/90 font-normal leading-relaxed"
            >
              Expert care, advanced facilities and a patient-first approach for your complete health.
            </motion.p>
          </div>

          {/* 6-Column Responsive Feature Grid */}
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-7 sm:gap-8 lg:gap-7">
            {WHY_FEATURES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.08 + idx * 0.06, ease: EASE }}
                className="group flex flex-col items-start text-left"
              >
                {/* Icon Image */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-25 lg:h-25 flex items-center justify-start">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110 select-none pointer-events-none"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Feature Title */}
                <h3 className="mt-4 text-base sm:text-lg xl:text-[1.125rem] font-semibold text-[#173653] leading-snug tracking-tight">
                  {item.title}
                </h3>

                {/* Subtle Horizontal Divider */}
                <div className="w-full h-px bg-[#E7DECE] my-3" aria-hidden="true" />

                {/* Feature Description */}
                <p className="text-xs sm:text-sm xl:text-[0.875rem] text-[#795744]/85 font-normal leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. FULL-SCREEN (lg:h-screen) IMAGE + FLOATING INFO CARD        */}
      {/* Shutter reveal while approaching, simple scroll once reached   */}
      {/* ============================================================== */}
      <div ref={bannerRef} className="relative w-full">
        {/* Background Image Container */}
        <div
          className={`relative w-full h-[300px] min-[420px]:h-[360px] sm:h-[440px] md:h-[520px] lg:h-screen overflow-hidden bg-[#EAF2F9] bg-cover bg-center ${hasReachedBanner ? 'lg:bg-scroll' : 'lg:bg-fixed'
            }`}
          style={{ backgroundImage: `url(${emergencyBannerImg})` }}
        >
          <img
            src={emergencyBannerImg}
            alt="Emergency cardiac and critical care medical team at Vinayak Heart Medicare"
            className="w-full h-full object-cover object-center select-none pointer-events-none lg:opacity-0"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating Two-Panel Facility & Clinic Hours Card */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-0 -mt-10 sm:-mt-12 lg:mt-0 lg:absolute lg:bottom-0 lg:right-8 xl:right-14 max-w-4xl lg:max-w-none mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl lg:rounded-t-2xl lg:rounded-b-none overflow-hidden shadow-[0_14px_40px_rgba(15,36,56,0.16)] border border-[#E7DECE]/70 lg:border-b-0">
            {/* LEFT PANEL: Healthcare Facility (Dark Navy) */}
            <div className="bg-[#0B3E6D] text-white px-6 py-6 sm:px-8 sm:py-7 lg:min-w-[300px] xl:min-w-[330px]">
              <h3
                className="font-serif text-lg sm:text-xl font-normal tracking-tight text-white mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Healthcare facility
              </h3>

              <dl className="space-y-2.5 text-xs sm:text-sm">
                <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[124px_1fr] gap-2 items-baseline">
                  <dt className="text-white/75 font-normal">Clinic name :</dt>
                  <dd className="text-white font-medium">{brand.name}</dd>
                </div>

                <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[124px_1fr] gap-2 items-baseline">
                  <dt className="text-white/75 font-normal">Appointment :</dt>
                  <dd>
                    <a
                      href={hospital.phoneHref}
                      className="text-white font-medium hover:text-[#A9C9E5] transition-colors"
                    >
                      {hospital.phone}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[124px_1fr] gap-2 items-baseline">
                  <dt className="text-white/75 font-normal">Support email :</dt>
                  <dd className="min-w-0 truncate">
                    <a
                      href={hospital.emailHref}
                      className="text-white font-medium hover:text-[#A9C9E5] transition-colors"
                    >
                      {hospital.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* RIGHT PANEL: Clinic Hours (Crisp White) */}
            <div className="bg-white text-[#173653] px-6 py-6 sm:px-8 sm:py-7 lg:min-w-[300px] xl:min-w-[330px]">
              <h3
                className="font-serif text-lg sm:text-xl font-normal tracking-tight text-[#0B3E6D] mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Clinic hours
              </h3>

              <dl className="space-y-2.5 text-xs sm:text-sm">
                <div className="grid grid-cols-[122px_1fr] sm:grid-cols-[138px_1fr] gap-2 items-baseline">
                  <dt className="text-[#795744] font-normal">Monday – Saturday :</dt>
                  <dd className="text-[#173653] font-medium">9:00 AM – 8:00 PM</dd>
                </div>

                <div className="grid grid-cols-[122px_1fr] sm:grid-cols-[138px_1fr] gap-2 items-baseline">
                  <dt className="text-[#795744] font-normal">Sunday :</dt>
                  <dd className="text-[#173653] font-medium">10:00 AM – 2:00 PM</dd>
                </div>

                <div className="grid grid-cols-[122px_1fr] sm:grid-cols-[138px_1fr] gap-2 items-baseline">
                  <dt className="text-[#795744] font-normal">Emergency Care :</dt>
                  <dd className="text-[#0B3E6D] font-semibold">24×7 Available</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 3. INFINITE TEXT MARQUEE STRIP                                 */}
      {/* ============================================================== */}
      <div className="w-full py-8 sm:py-10 lg:py-12 border-b border-[#E7DECE]/70 overflow-hidden select-none">
        <div className="flex w-max animate-[marqueeScroll_28s_linear_infinite]">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((text, idx) => (
                <div key={`${dupIdx}-${idx}`} className="flex items-center">
                  <span
                    className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#0B3E6D] font-normal tracking-tight whitespace-nowrap px-4 sm:px-6 lg:px-8"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {text}
                  </span>
                  <span
                    className="text-xl sm:text-3xl lg:text-4xl text-[#5EC4D4] leading-none"
                    aria-hidden="true"
                  >
                    ✳
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
