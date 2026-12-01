import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import HangingIdCard from './HangingIdCard.jsx';

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const waveY = useTransform(scrollYProgress, [0.5, 0.95], prefersReducedMotion ? [0, 0] : [18, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream flex flex-col justify-center scroll-mt-16 overflow-x-clip pt-12 pb-28 sm:pt-16 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[8%] w-56 h-56 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-36 left-[6%] w-64 h-64 rounded-full bg-amberwarm/[0.07] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Hanging Developer Credential Card */}
          <div className="lg:col-span-5 flex justify-center">
            <HangingIdCard />
          </div>

          {/* Right Column: Editorial Introduction */}
          <motion.div
            className="lg:col-span-7 lg:pl-6 max-w-2xl mx-auto lg:mx-0"
            variants={textContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.22 }}
          >
            <motion.div
              variants={textItemVariants}
              className="flex items-center gap-2.5 mb-3"
            >
              <span className="w-7 h-[2px] bg-accent rounded-full" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">
                About Me
              </span>
            </motion.div>

            <motion.div variants={textItemVariants} className="relative inline-block">
              <h2 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
                HELLO<span className="text-accent">.</span>
              </h2>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="hidden sm:block absolute -top-2 -right-7 text-accent/85"
              >
                <path
                  d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>

            <motion.p
              variants={textItemVariants}
              className="mt-7 text-xl sm:text-2xl font-medium text-ink/90 leading-snug"
            >
              I&apos;m{' '}
              <span className="font-bold text-ink underline decoration-accent/45 decoration-[3px] underline-offset-[5px]">
                Makka Sowjanya
              </span>
              .
            </motion.p>

            <div className="mt-6 space-y-5 text-[15.5px] sm:text-[17px] leading-[1.82] text-ink/75">
              <motion.p variants={textItemVariants}>
                I&apos;m a{' '}
                <strong className="font-semibold text-ink">
                  Computer Science undergraduate
                </strong>{' '}
                focused on{' '}
                <strong className="font-semibold text-ink">Generative AI</strong>,
                building{' '}
                <strong className="font-semibold text-ink">RAG pipelines</strong>,{' '}
                <strong className="font-semibold text-ink">
                  LLM-powered applications
                </strong>
                , and automation workflows with{' '}
                <strong className="font-semibold text-ink">
                  structured JSON outputs
                </strong>
                .
              </motion.p>

              <motion.p variants={textItemVariants}>
                Alongside Generative AI and{' '}
                <strong className="font-semibold text-ink">
                  NLP classification systems
                </strong>
                , I bring hands-on full-stack engineering skills in{' '}
                <strong className="font-semibold text-ink">React</strong>,{' '}
                <strong className="font-semibold text-ink">FastAPI</strong>,{' '}
                <strong className="font-semibold text-ink">Node.js</strong>, and{' '}
                <strong className="font-semibold text-ink">Spring Boot</strong>,
                grounded in data structures and algorithms.
              </motion.p>

              <motion.p variants={textItemVariants}>
                Through internships at{' '}
                <strong className="font-semibold text-ink">
                  Adtip Private Limited
                </strong>{' '}
                and <strong className="font-semibold text-ink">Corizo</strong>, plus
                hackathons like{' '}
                <strong className="font-semibold text-ink">Code4Purpose</strong>, I&apos;ve
                shipped production-minded features from real-time bidding platforms to
                benchmarked ML classifiers.
              </motion.p>
            </div>

            {/* Minimal Editorial Highlights Strip */}
            <motion.div
              variants={textItemVariants}
              className="mt-9 pt-7 border-t border-ink/10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  2<span className="text-accent">+</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  Tech Internships
                </p>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-ink/10" />
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  5<span className="text-accent">+</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  AI &amp; Web Builds
                </p>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-ink/10" />
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  Runner-Up
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  Code4Purpose Hackathon
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Curved Bottom Transition into Skills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px inset-x-0 w-full overflow-hidden leading-none z-10"
      >
        <motion.div style={{ y: waveY }} className="w-full">
          <svg
            viewBox="0 0 1440 156"
            preserveAspectRatio="none"
            className="block w-full h-[76px] sm:h-[106px] lg:h-[128px]"
          >
            <path
              d="M0,74 C280,14 540,126 860,64 C1110,16 1290,46 1440,78"
              fill="none"
              stroke="#6347d1"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <path
              d="M0,86 C290,22 555,128 872,70 C1120,24 1300,54 1440,86 L1440,158 L0,158 Z"
              fill="#f2eee8"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
