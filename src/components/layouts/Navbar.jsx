import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const navLinks = ["Home", "Studio", "Services", "Contact", "FAQ"]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("Home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        paddingTop: scrolled ? "14px" : "22px",
        paddingBottom: scrolled ? "14px" : "22px",
      }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/70 px-16 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between">
        {/* logo */}
        <motion.h1
          whileHover={{
            scale: 1.05,
            textShadow: "0px 0px 18px rgba(0,0,0,0.15)",
          }}
          transition={{ type: "spring", stiffness: 280 }}
          className="cursor-pointer text-3xl font-semibold tracking-tight"
        >
          Lumora
        </motion.h1>

        {/* nav */}
        <nav className="hidden md:flex items-center rounded-full border border-black/5 bg-white/60 p-2 shadow-sm backdrop-blur-xl">
          {navLinks.map((link) => {
            const isActive = active === link

            return (
              <motion.a
                key={link}
                href="#"
                onMouseEnter={() => setActive(link)}
                className="relative overflow-hidden px-6 py-3 text-sm font-medium"
              >
                {/* moving pill */}
                {isActive && (
                  <motion.span
                    layoutId="navbar-pill"
                    className="absolute inset-0 rounded-full bg-black"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {/* proper visible text swap */}
                <div className="relative z-10 h-6 overflow-hidden">
                  <motion.div
                    animate={{
                      y: isActive ? -24 : 0,
                    }}
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col"
                  >
                    <span
                      className={`h-6 leading-6 ${
                        isActive ? "text-white" : "text-slate-700"
                      }`}
                    >
                      {link}
                    </span>

                    <span
                      className={`h-6 leading-6 ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {link}
                    </span>
                  </motion.div>
                </div>
              </motion.a>
            )
          })}
        </nav>

        {/* menu */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm"
        >
          <div className="space-y-1.5">
            <span className="block h-[2px] w-5 bg-black transition-all duration-300 group-hover:w-4" />
            <span className="block h-[2px] w-4 bg-black transition-all duration-300 group-hover:w-5" />
          </div>
        </motion.button>
      </div>
    </motion.header>
  )
}