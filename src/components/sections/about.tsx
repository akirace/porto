"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";
import { CheckCircle } from "lucide-react";
import Image from 'next/image';
import { SectionWrapper } from "@/components/ui/section-wrapper";

const SkillCategory = ({ title, skills }: { title: string, skills: string[] }) => (
    <div>
        <h3 className="mb-4 font-headline text-xl font-semibold text-primary">{title}</h3>
        <ul className="space-y-2">
            {skills.map((skill, index) => (
                <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-2"
                >
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>{skill}</span>
                </motion.li>
            ))}
        </ul>
    </div>
);


export default function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me" className="bg-card">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-3">
          <motion.div 
            className="md:col-span-1"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
              <Image 
                src="https://picsum.photos/seed/profile/400/400" 
                alt="John Doe" 
                width={400} 
                height={400} 
                className="rounded-full mx-auto aspect-square object-cover shadow-lg"
                data-ai-hint="developer portrait"
              />
          </motion.div>
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
              <p className="mb-8 text-lg text-muted-foreground">
                  I'm a passionate Mobile Developer with a knack for creating intuitive and performant applications. With a strong foundation in both native and cross-platform development, I thrive on turning complex problems into elegant solutions. I'm always eager to learn new technologies and improve my craft.
              </p>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <SkillCategory title="Languages & Frameworks" skills={[...SKILLS.languages, ...SKILLS.frameworks].slice(0,5)} />
                  <SkillCategory title="Tools & Architectures" skills={[...SKILLS.tools, ...SKILLS.architecture].slice(0,5)} />
              </div>
          </motion.div>
      </div>
    </SectionWrapper>
  );
}
