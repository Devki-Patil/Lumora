import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function ProgressSection() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const imageWrapRef = useRef(null)
  const titleRef = useRef(null)
  const paraRef = useRef(null)
  const lineRef = useRef(null)
  const circleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // image reveal
      gsap.fromTo(
        imageRef.current,
        {
          clipPath: "circle(0% at 50% 50%)",
          scale: 1.2,
          x: -50,
        },
        {
          clipPath: "circle(50% at 50% 50%)",
          scale: 1,
          x: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      )

      // text reveal
      gsap.fromTo(
        [titleRef.current, paraRef.current],
        {
          y: 50,
          opacity: 0,
          x: 40,
        },
        {
          y: 0,
          x: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      )

      // floating image
      gsap.to(imageWrapRef.current, {
        y: -16,
        repeat: -1,
        yoyo: true,
        duration: 2.4,
        ease: "sine.inOut",
      })

      // svg connector draw
      const length = lineRef.current.getTotalLength()
      gsap.set(lineRef.current, {
        strokeDasharray: length,
        strokeDashoffset: length,
      })

      gsap.to(lineRef.current, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      })

      // spinning circle
      gsap.to(circleRef.current, {
        rotate: 360,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f7f5] px-6 py-28"
    >
      {/* green glow */}
      <div className="absolute right-1/3 top-1/2 h-44 w-44 rounded-full bg-emerald-200/20 blur-3xl" />

      {/* spinning circle */}
      <div
        ref={circleRef}
        className="absolute right-16 top-16 h-10 w-10 rounded-full border border-slate-300"
      />

      {/* triangle */}
      <div className="absolute left-16 bottom-20 h-0 w-0 border-l-[16px] border-r-[16px] border-t-[26px] border-l-transparent border-r-transparent border-t-emerald-300 opacity-80" />

      {/* connector line */}
      <svg
        className="pointer-events-none absolute left-1/2 top-0 h-[200px] w-[420px] -translate-x-1/2"
        viewBox="0 0 420 200"
        fill="none"
      >
        <path
          ref={lineRef}
          d="M20 120C100 40 280 200 400 80"
          stroke="#86efac"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        {/* Left Circular Image */}
        <motion.div
          ref={imageWrapRef}
          whileHover={{ scale: 1.04, rotate: -1 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center"
        >
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
            alt="working team"
            className="h-80 w-80 rounded-full object-cover shadow-2xl md:h-[380px] md:w-[380px]"
          />
        </motion.div>

        {/* Right Text */}
        <div>
          <h2
            ref={titleRef}
            className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-900 md:text-5xl"
          >
            See how we can
            <br />
            help you{" "}
            <span className="relative inline-block">
              <span className="relative z-10">progress</span>
              <svg
                className="absolute left-0 top-full w-full"
                height="10"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 4C18 5 34 3 50 4C66 5 82 3 98 4"
                  stroke="#86efac"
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
            Our systems are crafted for scale, consistency, and delightful
            digital interactions that improve conversion, trust, and long-term
            customer loyalty.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProgressSection