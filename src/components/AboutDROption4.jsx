import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, BriefcaseMedical, Award, Stethoscope, HandHeart } from 'lucide-react'
import drPhoto from '../assets/Images/dr_ronak_option3.webp'
import capsulesDecor from '../assets/Images/organ_medicine_capsules.webp'
import { aboutDrData } from '../assets/Data/AboutDR'

const EASE = [0.22, 1, 0.36, 1]

const DOCTOR_PILLARS = [
  // {
  //   id: 'about',
  //   icon: Stethoscope,
  //   title: 'About Dr. Ronak Modi',
  //   description:
  //     'M.D. Medicine Consultant Physician, Cardiologist & Diabetologist committed to evidence-based patient care.',
  // },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Education',
    description:
      'MBBS from B.J. Medical College, Ahmedabad & M.D. Medicine from Vadilal Sarabhai General Hospital.',
  },
  {
    id: 'experience',
    icon: BriefcaseMedical,
    title: 'Experience',
    description:
      'Former Physician & Cardiologist at Apollo Hospital, Civil Hospital (Gandhinagar) & Rajesh Hospital.',
  },
  {
    id: 'recognition',
    icon: Award,
    title: 'Recognition',
    description:
      'Honoured by the District Tuberculosis Control Society for outstanding work in TB treatment.',
  },
]

export default function AboutDROption4() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.12 })

  return (
    <section
      ref={sectionRef}
      id="about-dr-option-4"
      className="relative w-full bg-site-bg py-14 sm:py-16 lg:py-0 lg:min-h-screen lg:h-screen flex flex-col justify-center text-[#173653] overflow-hidden transition-colors duration-300 border-t border-[#E7DECE]/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-[1440px] relative z-10">
        {/* ============================================================== */}
        {/* SECTION HEADER (Consistent with About Doctor Option 1)         */}
        {/* ============================================================== */}
        <div className="text-center mx-auto mb-8 sm:mb-10 lg:mb-7 xl:mb-9">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE7DC] border border-[#E7DECE] text-xs sm:text-sm font-semibold text-[#795744] mb-3 sm:mb-4 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#A9C9E5]" />
            <span>About Doctor</span>
          </motion.div>

          {/* <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="font-serif text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-[3rem] text-[#173653] font-normal tracking-tight leading-[1.15] max-w-4xl mx-auto"
            style={{ fontFamily: "'Playfair Display', Georgia, Cambria, serif" }}
          >
            Trusted Clinical Leadership in{' '}
            <span className="text-[#795744]">Cardiology &amp; Critical Care.</span>
          </motion.h2> */}
        </div>

        {/* ============================================================== */}
        {/* TOP BENTO GRID: Large Photo (Left) + 2 Stacked Cards (Right)   */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-4 lg:gap-5 items-stretch">
          {/* LEFT: Large Doctor Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="relative w-full h-[24rem] min-[420px]:h-[27rem] sm:h-[30rem] lg:h-[40rem] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#EAF2F9] border border-[#E7DECE]/80 shadow-sm group"
          >
            <img
              src={drPhoto}
              alt={`${aboutDrData.name} — ${aboutDrData.subtitle}`}
              className="w-full h-full object-cover object-[center_18%] group-hover:scale-103 transition-transform duration-700 select-none pointer-events-none"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* RIGHT: 2 Stacked Info Cards */}
          <div className="flex flex-col gap-4 lg:gap-5 justify-between">
            {/* TOP CARD: Deep Navy Doctor Quote & Signature */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="relative rounded-2xl sm:rounded-3xl bg-[#0B3E6D] text-white p-5 sm:p-6 lg:p-6 flex flex-col justify-between overflow-hidden flex-1 shadow-sm"
            >
              <p className="relative z-10 text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-white/95 max-w-md">
                {aboutDrData.shortBio}
              </p>

              {/* Watermark Line Icon */}
              <HandHeart
                aria-hidden="true"
                className="absolute right-4 bottom-4 w-20 h-20 sm:w-24 sm:h-24 text-white/10 stroke-[1] pointer-events-none"
              />

              <div className="relative z-10 mt-4 lg:mt-5">
                <span
                  className="block font-serif italic text-lg sm:text-xl lg:text-2xl text-white/95 leading-none"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {aboutDrData.name}
                </span>
                <span className="block text-xs sm:text-sm text-white/75 mt-1 font-normal">
                  {aboutDrData.badge} &middot; M.D. Medicine
                </span>
              </div>
            </motion.div>

            {/* BOTTOM CARD: Soft Stat Card with Subtle Capsule Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
              className="relative rounded-2xl sm:rounded-3xl bg-[#EDF2F7] border border-[#E7DECE]/70 p-5 sm:p-6 lg:p-6 flex flex-col justify-between overflow-hidden flex-1 shadow-xs"
            >
              {/* Decorative Capsule Image on Right */}
              <img
                src={capsulesDecor}
                alt=""
                aria-hidden="true"
                className="absolute -right-8 -bottom-6 w-36 h-36 sm:w-44 sm:h-44 object-contain opacity-45 pointer-events-none select-none rotate-12"
                loading="lazy"
                decoding="async"
              />

              <div className="relative z-10">
                <span className="block text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-[#0B3E6D] leading-none tracking-tight">
                  {aboutDrData.stat.count}
                </span>
              </div>

              <p className="relative z-10 mt-4 text-xs sm:text-sm lg:text-[0.9375rem] text-[#173653]/85 font-normal leading-relaxed max-w-[18rem]">
                {aboutDrData.stat.count} ICU &amp; critical-care patients treated with
                compassionate, evidence-based medical care.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM DOCTOR CREDENTIALS (Centered even if 2, 3, or 4 items)  */}
        {/* ============================================================== */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-8 mt-8 sm:mt-10 lg:mt-7 xl:mt-9 pt-2 text-center">
          {DOCTOR_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + idx * 0.06, ease: EASE }}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.5rem)] max-w-[18rem] flex flex-col items-center group"
              >
                <Icon className="w-8 h-8 sm:w-12 sm:h-12 text-[#0B3E6D]/80 stroke-[1.4] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="mt-3 text-base sm:text-lg font-medium text-[#173653] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#795744]/85 font-normal leading-relaxed max-w-[16rem]">
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

