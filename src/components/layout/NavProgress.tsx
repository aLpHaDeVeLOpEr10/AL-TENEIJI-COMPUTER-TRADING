"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * A slim loading bar anchored to the bottom of the navbar that appears while
 * an internal route transition is in flight and completes once the new page
 * has rendered. Because statically-prerendered routes navigate almost
 * instantly, the bar is held for a minimum duration so it stays visible.
 */
const MIN_VISIBLE_MS = 650;

export default function NavProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const startedAtRef = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Start the bar when an internal navigation is triggered by a link click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest?.("a");
      if (!anchor) return;

      const target = anchor.getAttribute("target");
      if (target && target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      // Ignore external links and in-page hash/query changes.
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      if (hideTimer.current) clearTimeout(hideTimer.current);
      startedAtRef.current = Date.now();
      setVisible(true);
    }

    // Capture phase: run before Next's <Link> calls preventDefault().
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Complete the bar once the destination route has committed, keeping it
  // visible for at least MIN_VISIBLE_MS so the transition is perceptible.
  useEffect(() => {
    if (!visible) return;
    const elapsed = Date.now() - startedAtRef.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
    hideTimer.current = setTimeout(() => setVisible(false), remaining);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 overflow-hidden">
      <AnimatePresence>
        {visible && (
          <motion.span
            key="nav-progress-bar"
            className="absolute left-0 top-0 h-full rounded-r-full bg-accent-gradient shadow-glow"
            initial={{ width: "0%", opacity: 1 }}
            animate={{
              width: "90%",
              opacity: 1,
              transition: { width: { duration: 2, ease: [0.1, 0.75, 0.25, 1] } },
            }}
            exit={{
              width: "100%",
              opacity: 0,
              transition: {
                width: { duration: 0.25, ease: "easeOut" },
                opacity: { duration: 0.3, delay: 0.15 },
              },
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
