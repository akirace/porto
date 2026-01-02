"use client";

import { motion } from 'framer-motion';

export const SectionWrapper = ({ children, id, title, className = "" }: { children: React.ReactNode, id: string, title: string, className?: string }) => (
    <section id={id} className={`w-full py-20 md:py-28 ${className}`}>
        <div className="container mx-auto max-w-5xl px-4">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center font-headline text-3xl font-bold md:text-4xl"
            >
                {title}
            </motion.h2>
            {children}
        </div>
    </section>
);
