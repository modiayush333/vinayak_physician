import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Ambulance,
  Stethoscope,
  Headset,
  CalendarCheck,
  Calendar,
} from 'lucide-react'
import { AppointmentForm } from './BookingModal'

const EASE = [0.22, 1, 0.36, 1]

const CLINIC_FEATURES = [
  {
    id: 'emergency',
    title: 'Emergency Services',
    description:
      'Immediate 24×7 cardiac and critical care response equipped with modern ICU life-support systems.',
    icon: Ambulance,
  },
  {
    id: 'doctors',
    title: 'Qualified Doctors',
    description:
      'Led by Dr. Ronak Modi (M.D. Medicine), specialist in Cardiology, Diabetes, and Critical Care.',
    icon: Stethoscope,
  },
  {
    id: 'support',
    title: '24/7 Support',
    description:
      'Dedicated nursing care, continuous vitals monitoring, and round-the-clock medical assistance.',
    icon: Headset,
  },
  {
    id: 'appointment',
    title: 'Online Appointment',
    description:
      'Quick, hassle-free online slot booking with prompt confirmation calls from our care team.',
    icon: CalendarCheck,
  },
]

export default function WelcomeClinic() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.12 })

  return (
    <section
      ref={sectionRef}
      id="welcome-clinic"
      className="relative w-full bg-site-bg py-12 sm:py-16 lg:py-20 text-[#173653] overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-[1260px] relative z-10">
        {/* ============================================================== */}
        {/* SECTION HEADER: Pill Badge + Playfair Serif Two-Tone Heading   */}
        {/* ============================================================== */}
        <div className="text-center mx-auto mb-8 sm:mb-10 lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE7DC] border border-[#E7DECE] text-xs sm:text-sm font-semibold text-[#795744] mb-3 sm:mb-4 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#A9C9E5]" />
            <span>Welcome to Our Clinic</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="font-serif text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.1rem] text-[#173653] font-normal tracking-tight leading-[1.15] max-w-4xl mx-auto"
            style={{ fontFamily: "'Playfair Display', Georgia, Cambria, serif" }}
          >
            Trusted Medical Care &amp;{' '}
            <span className="text-[#795744]">Instant Appointment.</span>
          </motion.h2>
        </div>

        {/* ============================================================== */}
        {/* 2-COLUMN SHOWCASE: 4 Feature Cards (Left) + Compact Form (Right) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.95fr] gap-5 lg:gap-6 items-center">
          {/* LEFT: 2x2 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            {CLINIC_FEATURES.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + idx * 0.06, ease: EASE }}
                  className="rounded-[1.25rem] sm:rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 sm:p-6 lg:p-7 shadow-[0_2px_14px_rgba(15,36,56,0.03)] flex items-start gap-4 sm:gap-4.5 hover:bg-white hover:border-[#CBD8E6] hover:shadow-[0_8px_24px_rgba(15,36,56,0.06)] transition-all duration-300"
                >
                  {/* Icon Container */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#EBF2F8] flex items-center justify-center text-[#35668F] shrink-0">
                    <Icon className="w-5 h-5 sm:w-[1.35rem] sm:h-[1.35rem] stroke-[1.75]" />
                  </div>

                  {/* Card Copy with Responsive Typography (rem / Tailwind classes only) */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className="font-serif text-[1.125rem] sm:text-[1.2rem] lg:text-[1.25rem] text-[#0F2438] font-bold leading-snug tracking-tight"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-sm sm:text-[0.9375rem] text-[#2C3E50] font-normal leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* RIGHT: Compact Make Appointment Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
            className="rounded-3xl bg-white border-2 border-[#A9C9E5] p-4 sm:p-5 lg:p-6 shadow-[0_10px_32px_rgba(23,54,83,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#E7DECE]/70">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#EAF2F9] border border-[#A9C9E5]/60 flex items-center justify-center text-[#173653] shrink-0">
                  <Calendar className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[1.8]" />
                </span>
                <h3
                  className="font-serif text-lg sm:text-xl lg:text-[1.35rem] text-[#173653] font-normal tracking-tight leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Make Appointment
                </h3>
              </div>

              <AppointmentForm compact className="mt-3.5" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

