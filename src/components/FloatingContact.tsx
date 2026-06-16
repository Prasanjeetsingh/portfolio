import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

/**
 * Sticky "Message me" button. Appears after the user scrolls past the hero and
 * hides once the contact section is on screen (so it never overlaps the form).
 */
export default function FloatingContact() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");

    const onScroll = () => {
      const scrolledPastHero = window.scrollY > window.innerHeight * 0.8;
      let contactVisible = false;
      if (contact) {
        const r = contact.getBoundingClientRect();
        contactVisible = r.top < window.innerHeight * 0.85 && r.bottom > 0;
      }
      setShow(scrolledPastHero && !contactVisible);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            window.setTimeout(() => {
              (
                document.querySelector("#contact input[name='name']") as HTMLInputElement | null
              )?.focus();
            }, 700);
          }}
          aria-label="Message me"
          className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-white shadow-[0_10px_40px_-8px] shadow-accent md:bottom-8 md:right-8"
        >
          {/* pulsing ring */}
          <span className="absolute inset-0 -z-10 rounded-full bg-accent">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-40" />
          </span>
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Message me</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
