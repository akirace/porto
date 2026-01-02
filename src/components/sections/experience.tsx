"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" title="Work Experience" className="bg-card">
      <div className="relative max-w-2xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 h-full w-0.5 -translate-x-1/2 bg-border" />
        <div className="space-y-8">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={index}
              className="relative pl-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-5 top-1 h-4 w-4 -translate-x-1/2 rounded-full bg-primary border-4 border-background" />
              
              <p className="text-sm font-semibold text-primary">{exp.period}</p>
              <h3 className="mt-1 font-headline text-xl font-bold">{exp.role}</h3>
              <h4 className="mb-2 text-md font-medium text-muted-foreground">{exp.company}</h4>
              <p className="text-sm text-muted-foreground">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
