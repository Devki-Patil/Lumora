import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function StorySection() {
  const sectionRef = useRef(null)
  const imageWrapRef = useRef(null)
  const imageRef = useRef(null)
  const titleRef = useRef(null)
  const paraRef = useRef(null)
  const lineRef = useRef(null)
  const triangleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // image circular reveal
      gsap.fromTo(
        imageRef.current,
        {
          clipPath: "circle(0% at 50% 50%)",
          scale: 1.2,
          y: 40,
        },
        {
          clipPath: "circle(50% at 50% 50%)",
          scale: 1,
          y: 0,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      )

      // stagger text
      gsap.fromTo(
        [titleRef.current, paraRef.current],
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      )

      // decorative line draw
      const pathLength = lineRef.current.getTotalLength()
      gsap.set(lineRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      })

      gsap.to(lineRef.current, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      })

      // spinning triangle parallax
      gsap.to(triangleRef.current, {
        rotate: 360,
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      })

      // image subtle float
      gsap.to(imageWrapRef.current, {
        y: -18,
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "sine.inOut",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f7f5] px-6 py-28"
    >
      {/* glow */}
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/20 blur-3xl" />

      {/* decorative triangle */}
      <div
        ref={triangleRef}
        className="absolute right-20 top-20 h-0 w-0 border-l-[18px] border-r-[18px] border-b-[30px] border-l-transparent border-r-transparent border-b-pink-300"
      />

      {/* decorative ring */}
      <div className="absolute left-20 bottom-20 h-8 w-8 rounded-full border border-slate-300" />

      {/* connector line */}
      <svg
        className="pointer-events-none absolute left-1/2 top-10 h-[220px] w-[420px] -translate-x-1/2"
        viewBox="0 0 420 220"
        fill="none"
      >
        <path
          ref={lineRef}
          d="M10 100C120 20 180 200 410 120"
          stroke="#f9a8d4"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        {/* Left Text */}
        <div>
          <h2
            ref={titleRef}
            className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-900 md:text-5xl"
          >
            Tomorrow should
            <br />
            be better than{" "}
            <span className="relative inline-block">
              <span className="relative z-10">today</span>
              <svg
                className="absolute left-0 top-full w-full"
                height="10"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 4C18 5 34 3 50 4C66 5 82 3 98 4"
                  stroke="#facc15"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </span>
          </h2>

          <p
            ref={paraRef}
            className="mt-6 max-w-md text-base leading-8 text-slate-600"
          >
            We craft thoughtful design systems, motion-rich storytelling, and
            premium digital product experiences that help ambitious brands stay
            ahead in a constantly evolving world.
          </p>
        </div>

        {/* Right Circular Image */}
        <motion.div
          ref={imageWrapRef}
          whileHover={{ scale: 1.04, rotate: 1 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center"
        >
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
            alt="team meeting"
            className="h-80 w-80 rounded-full object-cover shadow-2xl md:h-[380px] md:w-[380px]"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default StorySection