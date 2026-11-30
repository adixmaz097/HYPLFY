"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

function format(value, decimals, comma, prefix, suffix) {
  const core = comma
    ? Math.round(value).toLocaleString("en-US")
    : value.toFixed(decimals);
  return `${prefix}${core}${suffix}`;
}

export function Counter({ value, suffix = "", prefix = "", decimals = 0, comma = false, duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (reduced) {
      node.textContent = format(value, decimals, comma, prefix, suffix);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = format(v, decimals, comma, prefix, suffix);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, decimals, comma, prefix, suffix, duration]);

  return <span ref={ref}>{format(0, decimals, comma, prefix, suffix)}</span>;
}
