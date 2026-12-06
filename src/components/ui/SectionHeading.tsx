"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

interface Props {
  index: string;
  label: string;
  title: string;
  accent?: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  id?: string;
}

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Section heading: mono index label + masked word-by-word title reveal. */
export function SectionHeading({ index, label, title, accent, description, className, align = "left", id }: Props) {
  const reduced = useReducedMotion();
  const words = title.split(" ");
  const accentWords = accent ? accent.split(" ") : [];

  const word = (w: string, i: number, isAccent: boolean) => (
    <span key={`${w}-${i}-${isAccent}`} className="inline-block overflow-hidden pb-[0.12em] align-top">
      <motion.span
        className={cn("inline-block", isAccent && "text-gradient")}
        variants={{
          hidden: { y: reduced ? 0 : "105%", opacity: reduced ? 0 : 1 },
          show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
        }}
      >
        {w}
      </motion.span>
      {" "}
    </span>
  );

  return (
    <motion.header
      className={cn("mb-14 md:mb-20", align === "center" && "text-center", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      <motion.div
        className={cn("eyebrow mb-6 flex items-center gap-3", align === "center" && "justify-center")}
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6 } } }}
      >
        <span className="text-signal">{index}</span>
        <span className="h-px w-10 bg-line-strong" />
        <span>{label}</span>
      </motion.div>
      <h2 id={id} className="text-[clamp(2.4rem,6.2vw,5.2rem)]">
        {words.map((w, i) => word(w, i, false))}
        {accentWords.map((w, i) => word(w, i, true))}
      </h2>
      {description && (
        <motion.p
          className={cn("mt-6 max-w-[38rem] text-lg text-ink-2", align === "center" && "mx-auto")}
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
        >
          {description}
        </motion.p>
      )}
    </motion.header>
  );
}
