import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import AccentText from "../AccentText"

function Hero() {
  const blobRef = useRef(null)
  const sectionRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const line3Ref = useRef(null)
  const avatarsRef = useRef([])

  useEffect(() => {
    const tl = gsap.timeline()

    tl.fromTo(
      line1Ref.current,
      { opacity: 0, x: -180, y: -80, rotate: -4 },
      { opacity: 1, x: 0, y: 0, rotate: 0, duration: 1, ease: "power4.out" }
    )
      .fromTo(
        line2Ref.current,
        { opacity: 0, x: 220, y: 60, rotate: 3 },
        { opacity: 1, x: 0, y: 0, rotate: 0, duration: 1, ease: "power4.out" },
        "-=0.6"
      )
      .fromTo(
        line3Ref.current,
        { opacity: 0, x: -120, y: 100, rotate: -2 },
        { opacity: 1, x: 0, y: 0, rotate: 0, duration: 1, ease: "power4.out" },
        "-=0.6"
      )
      .fromTo(
        avatarsRef.current,
        { opacity: 0, y: 50, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: "back.out(1.8)",
        },
        "-=0.3"
      )

    let mouseX = window.innerWidth / 2
    let mouseY = 220
    let currentX = mouseX
    let currentY = mouseY
    let animationFrame

    const moveBlob = (e) => {
      const rect = sectionRef.current.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    const lerp = (start, end, amt) => start + (end - start) * amt

    const animateBlob = () => {
      currentX = lerp(currentX, mouseX, 0.05)
      currentY = lerp(currentY, mouseY, 0.05)

      if (blobRef.current) {
        gsap.set(blobRef.current, {
          x: currentX - 140,
          y: currentY - 140,
        })
      }

      animationFrame = requestAnimationFrame(animateBlob)
    }

    sectionRef.current?.addEventListener("mousemove", moveBlob)
    animateBlob()

    return () => {
      cancelAnimationFrame(animationFrame)
      sectionRef.current?.removeEventListener("mousemove", moveBlob)
    }
  }, [])

  const images = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598",
  ]

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f7f5] px-6 pt-12 pb-32"
    >
      {/* glow */}
      <div
        ref={blobRef}
        className="pointer-events-none absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-to-r from-pink-200/30 via-purple-200/20 to-green-200/20 blur-[100px]"
      />

      {/* left squiggle */}
      <div className="absolute left-8 top-72">
        <svg width="42" height="200" viewBox="0 0 42 200" fill="none">
          <path
            d="M20 0C36 22 4 44 20 66C36 88 4 110 20 132C36 154 4 176 20 198"
            stroke="#f9a8d4"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* decorative shapes */}
      <div className="absolute right-16 top-40 h-6 w-6 rounded-full border-2 border-pink-300" />
      <div className="absolute left-1/4 top-48 h-3 w-3 rounded-full bg-yellow-300" />
      <div className="absolute right-1/4 top-[420px] h-0 w-0 border-l-[14px] border-r-[14px] border-b-[24px] border-l-transparent border-r-transparent border-b-pink-300 opacity-70" />
      <div className="absolute left-[18%] top-[460px] text-xl text-yellow-400">
        ✦
      </div>

      <motion.div className="relative z-10 mx-auto max-w-6xl text-center">
        <p className="mb-10 text-xs uppercase tracking-[0.35em] text-slate-500">
          Lumora Studio
        </p>

        <h1 className="mx-auto max-w-5xl font-semibold leading-[0.92] tracking-[-0.05em] text-zinc-900">
          <span
            ref={line1Ref}
            className="block text-5xl sm:text-6xl md:text-7xl"
          >
            <span>The </span>
            <AccentText color="yellow">thinkers</AccentText>
            <span> and</span>
          </span>

          <span
            ref={line2Ref}
            className="mt-2 block text-5xl sm:text-6xl md:text-7xl"
          >
            doers were changing
          </span>

          <span
            ref={line3Ref}
            className="mt-3 block text-4xl sm:text-5xl md:text-6xl"
          >
            the{" "}
            <span className="inline-block rounded-full bg-purple-500 px-4 py-1 text-white">
              status
            </span>{" "}
            quo with
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-500">
          We are a team of designers, engineers, and visionaries crafting
          premium digital experiences for bold brands and modern startups.
        </p>

        {/* avatars */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              ref={(el) => (avatarsRef.current[i] = el)}
              className={`h-20 w-20 overflow-hidden rounded-full shadow-lg ring-4 ring-white ${
                i % 2 === 0 ? "translate-y-2" : "-translate-y-2"
              }`}
            >
              <img
                src={`${img}?auto=format&fit=crop&w=300&q=80`}
                alt=""
                className="h-full w-full object-cover transition duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* 3 cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-[2rem] bg-white p-8 shadow-xl"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Strategy
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-zinc-800">
              Future-first thinking for bold teams
            </h3>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-[2rem] bg-gradient-to-br from-pink-100 to-purple-100 p-8 shadow-xl"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Design
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-zinc-800">
              Interfaces with editorial elegance
            </h3>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="rounded-[2rem] bg-gradient-to-br from-green-100 to-emerald-100 p-8 shadow-xl"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Motion
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-zinc-800">
              Cinematic interactions that feel alive
            </h3>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero