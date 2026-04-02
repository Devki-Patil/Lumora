import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    left: "Office of multiple interest content",
    right: "Collaborative & partnership",
  },
  {
    left: "The hanger US Air force digital experimental",
    right: "We talk about our weight",
  },
  {
    left: "Delta faucet content, social, digital",
    right: "Piloting digital confidence",
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const rowsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      )

      gsap.fromTo(
        rowsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-white px-5 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-28"
    >
      <motion.h2
        ref={headingRef}
        className="mb-14 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl lg:mb-20 lg:text-6xl"
      >
        What we can offer you!
      </motion.h2>

      <div className="space-y-5 lg:space-y-6">
        {services.map((item, index) => (
          <motion.div
            key={index}
            ref={(el) => (rowsRef.current[index] = el)}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="group grid grid-cols-1 gap-6 rounded-3xl border border-gray-200 px-5 py-6 transition-all duration-500 hover:border-black/10 hover:bg-[#fafaf8] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] md:grid-cols-2 md:px-8 md:py-8"
          >
            {/* left text */}
            <p className="text-xs leading-6 text-gray-500 transition-all duration-300 group-hover:translate-x-1 sm:text-sm sm:leading-7">
              {item.left}
            </p>

            {/* right */}
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-medium tracking-[-0.03em] transition-all duration-300 group-hover:translate-x-2 sm:text-3xl lg:text-4xl">
                {item.right}
              </h3>

              <motion.span
                whileHover={{ x: 6 }}
                className="shrink-0 text-2xl transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl"
              >
                →
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}