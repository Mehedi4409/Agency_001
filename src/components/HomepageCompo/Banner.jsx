import React from "react";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "../../components/ui/animated-tooltip";
import { ShimmerButton } from "../../components/ui/shimmer-button";
import img1 from "../../../public/111.jpeg";
import img2 from "../../../public/112.jpeg";
import img3 from "../../../public/113.jpeg";
import { ArrowRightIcon } from "lucide-react";

// Reusable Decorative Image Component (Animated)
const DecorImage = ({ src, alt = "decor" }) => (
  <motion.img
    src={src}
    alt={alt}
    className="w-22 object-cover rounded-4xl inline-block"
    animate={{ y: [0, -4, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  />
);

const Banner = () => {
  const people = [
    { id: 1, name: "John Doe", designation: "Software Engineer", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=3387&q=80" },
    { id: 2, name: "Robert Johnson", designation: "Product Manager", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=60" },
    { id: 3, name: "Jane Smith", designation: "Data Scientist", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=60" },
  ];

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } },
  };

  return (
    <section className="my-16 flex flex-col gap-8 items-center text-center text-shadow-xs bg-amber-50">
      {/* Trusted Section */}
      <div className="flex flex-row items-center justify-center mb-10">
        <AnimatedTooltip items={people} />
        <motion.p
          className="mx-6 text-sm"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          Trusted by Owners.
        </motion.p>
      </div>

      {/* Hero Heading */}
      <motion.h1
        className="flex flex-col items-center justify-center font-extrabold leading-tight text-5xl md:text-7xl gap-3"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        {/* Line 1 */}
        <span className="flex flex-wrap items-center justify-center gap-3">
          Effortless Web <DecorImage src={img1} /> Design
          <span className="text-slate-500">and</span>
        </span>

        {/* Line 2 */}
        <span className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-orange-600">Development</span>
          <DecorImage src={img2} />
          <span className="text-slate-500">for</span> Ambitious
        </span>

        {/* Line 3 */}
        <span className="flex flex-wrap items-center justify-center gap-3">
          Brands <DecorImage src={img3} /> Built <span className="text-slate-500">to</span> Last.
        </span>
      </motion.h1>

      <motion.p
        className="w-1/2 text-md text-slate-600"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 1 }}
      >
        At <span className="text-black">Acrocode</span>, we craft fast, reliable, and conversion-focused websites that help startups and businesses launch, grow, and thrive — with zero friction, zero fuss.
      </motion.p>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <ShimmerButton>
          <span className="flex gap-1 hover:gap-2">
            View Plans <ArrowRightIcon />
          </span>
        </ShimmerButton>
      </motion.div>
    </section>
  );
};

export default Banner;
