"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { METADATA, ROLES } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Magnetic from "@/components/ui/magnetic";
import AnimatedText from "../ui/animated-text";
import { useEffect, useState } from "react";

const RoleSwitcher = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % ROLES.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <span className="text-primary font-medium">
             <AnimatePresence mode="wait">
                <motion.span
                    key={currentRoleIndex}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                >
                    {ROLES[currentRoleIndex]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-screen w-full items-center justify-center">
      <div className="container mx-auto max-w-5xl p-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-4"
        >
          <p className="text-lg text-muted-foreground">Hi, my name is</p>
        </motion.div>

        <h1 className="mb-4 font-headline text-5xl font-bold md:text-7xl lg:text-8xl">
          <AnimatedText text={METADATA.name} className="!py-0" />
        </h1>
        
        <motion.h2
            className="mb-6 font-headline text-3xl font-bold text-muted-foreground md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
        >
            I'm a <RoleSwitcher />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mx-auto max-w-2xl text-lg text-muted-foreground"
        >
          {METADATA.tagline}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Magnetic>
            <Button asChild size="lg">
              <a href="/cv.pdf" download>
                <ArrowDown /> Download CV
              </a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">
                <MessageCircle /> Contact Me
              </a>
            </Button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
