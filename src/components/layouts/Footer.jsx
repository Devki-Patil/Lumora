import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  Company: ["Home", "Studio", "Service", "Blog"],
  Terms: ["Privacy Policy", "Terms & Conditions", "Explore"],
  Follow: ["Instagram", "LinkedIn", "YouTube"],
  Contact: ["123 Street, India", "+91 9876543210", "info@elementum.com"],
}

export default function FooterSection() {
  const footerRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
          },
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="mt-16 bg-[#dcebdc] px-5 py-16 sm:px-8 md:px-12 lg:mt-20 lg:px-20 lg:py-24"
    >
      {/* heading */}
      <div className="mb-16 text-center sm:mb-20 lg:mb-24">
        <motion.h2
          ref={headingRef}
          className="mb-6 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl md:text-6xl lg:mb-8 lg:text-7xl"
        >
          Subscribe to <br /> our newsletter
        </motion.h2>

        {/* animated button */}
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group relative overflow-hidden rounded-full bg-black px-6 py-3 text-sm text-white shadow-lg sm:px-8 sm:py-4 sm:text-base"
        >
          <div className="relative h-6 overflow-hidden">
            <motion.div
              whileHover={{ y: -24 }}
              transition={{
                duration: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <span className="h-6 leading-6">Subscribe Now</span>
              <span className="h-6 leading-6 text-emerald-300">
                Subscribe Now
              </span>
            </motion.div>
          </div>
        </motion.button>
      </div>

      {/* responsive links */}
      <div className="grid grid-cols-1 gap-10 border-t border-black/10 pt-10 text-sm sm:grid-cols-2 md:pt-12 lg:grid-cols-4">
        {Object.entries(footerLinks).map(([title, links], idx) => (
          <div key={idx}>
            <h4 className="mb-4 font-semibold text-slate-900 sm:mb-5">
              {title}
            </h4>

            <div className="space-y-3">
              {links.map((link, i) => (
                <a
                  key={i}
                  href="#"
                  className="block text-slate-700 transition-colors duration-300 hover:text-emerald-700"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  )
}