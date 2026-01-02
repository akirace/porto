"use client";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Code } from "lucide-react";
import Magnetic from "@/components/ui/magnetic";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });
  
  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 z-40 w-full bg-background/50 backdrop-blur-sm"
    >
      <div className="container mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="font-headline text-lg font-bold">
          <Magnetic>
            <div className="flex items-center gap-2">
              <Code className="h-6 w-6 text-primary" />
              <span>Animfolio</span>
            </div>
          </Magnetic>
        </Link>
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <li key={item.name}>
                <Magnetic>
                  <Link href={item.href} className="transition-colors hover:text-primary">
                    {item.name}
                  </Link>
                </Magnetic>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}
