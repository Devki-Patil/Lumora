import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function TestimonialsSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const quoteCardRef = useRef(null)
  const avatarsRef = useRef([])
  const [typedText, setTypedText] = useState("")

  const fullQuote =
    "Elementum delivered beyond expectations — every interaction feels elegant, premium and unforgettable."

  const avatars = [
    {
      img: "https://i.pravatar.cc/150?img=12",
      className:
        "left-2 bottom-20 h-12 w-12 sm:left-6 sm:h-14 sm:w-14 md:left-10 md:bottom-24 md:h-16 md:w-16",
    },
    {
      img: "https://i.pravatar.cc/150?img=22",
      className:
        "left-10 bottom-0 h-16 w-16 sm:left-16 sm:h-20 sm:w-20 md:left-28 md:h-24 md:w-24",
    },
    {
      img: "https://i.pravatar.cc/150?img=33",
      className:
        "right-2 bottom-20 h-12 w-12 sm:right-6 sm:h-14 sm:w-14 md:right-10 md:bottom-24 md:h-16 md:w-16",
    },
    {
      img: "https://i.pravatar.cc/150?img=45",
      className:
        "right-6 bottom-0 h-16 w-16 sm:right-12 sm:h-20 sm:w-20 md:right-20 md:h-24 md:w-24",
    },
  ]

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
        quoteCardRef.current,
        { opacity: 0, scale: 0.95, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      )

      gsap.fromTo(
        avatarsRef.current,
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      )

      avatarsRef.current.forEach((avatar, i) => {
        gsap.to(avatar, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 2.5 + i * 0.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      })
    }, sectionRef)

    let index = 0
    const interval = setInterval(() => {
      setTypedText(fullQuote.slice(0, index + 1))
      index++
      if (index === fullQuote.length) clearInterval(interval)
    }, 25)

    return () => {
      clearInterval(interval)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f8f5] px-4 py-20 sm:px-6 md:px-10 lg:px-6 lg:py-32"
    >
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200/20 blur-3xl sm:h-64 sm:w-64 md:h-72 md:w-72" />

      <div className="mx-auto max-w-6xl text-center">
        <h2
          ref={headingRef}
          className="text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl"
        >
          What our customer says About Us
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg md:mt-8 md:text-xl md:leading-9">
          {typedText}
          <span className="animate-pulse">|</span>
        </p>

        <div className="relative mt-16 min-h-[380px] sm:min-h-[430px] md:mt-24 md:min-h-[500px]">
          {avatars.map((item, index) => (
            <motion.img
              key={index}
              ref={(el) => (avatarsRef.current[index] = el)}
              whileHover={{ scale: 1.08 }}
              src={item.img}
              alt="customer"
              className={`absolute ${item.className} rounded-full object-cover shadow-xl ring-4 ring-white`}
            />
          ))}

          <motion.div
            ref={quoteCardRef}
            whileHover={{ scale: 1.02 }}
            className="mx-auto max-w-5xl rounded-[28px] bg-white px-5 py-10 shadow-[0_30px_80px_rgba(0,0,0,0.08)] sm:rounded-[36px] sm:px-8 sm:py-14 md:rounded-[50px] md:px-16 md:py-16 lg:px-20 lg:py-20"
          >
            <p className="text-lg leading-[1.8] text-slate-700 sm:text-xl md:text-2xl lg:text-3xl">
              {fullQuote}
            </p>

            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-xs md:mt-10 md:text-sm md:tracking-[0.25em]">
              Trusted by 120+ happy clients
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection