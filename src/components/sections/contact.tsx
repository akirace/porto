"use client";

import { motion } from "framer-motion";
import { METADATA, SOCIAL_LINKS } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import Magnetic from "@/components/ui/magnetic";
import Link from 'next/link';

export default function ContactSection() {
    return (
        <SectionWrapper id="contact" title="Get In Touch">
            <motion.div 
                className="max-w-xl mx-auto text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <p className="mb-8 text-lg text-muted-foreground">
                    I'm currently open to new opportunities and collaborations. Feel free to reach out if you have a project in mind or just want to connect!
                </p>
                
                <a 
                    href={`mailto:${METADATA.email}`} 
                    className="inline-block mb-12 font-headline text-2xl md:text-3xl text-primary underline-offset-4 hover:underline"
                >
                    {METADATA.email}
                </a>

                <div className="flex justify-center gap-8">
                    {SOCIAL_LINKS.map((link) => (
                        <Magnetic key={link.name}>
                            <Link 
                                href={link.url} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-muted-foreground transition-colors hover:text-primary"
                                aria-label={link.name}
                            >
                                <link.icon className="h-8 w-8" />
                            </Link>
                        </Magnetic>
                    ))}
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
