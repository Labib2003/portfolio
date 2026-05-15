"use client";

import { motion } from "framer-motion";
import { Download, Terminal, FlaskConical, Code, Cloud, Container } from "lucide-react";
import TerminalWindow from "@/src/components/TerminalWindow";
import Reveal from "@/src/components/Reveal";

const expertise = [
  {
    icon: Code,
    label: "Node.js Backend",
    desc: "Express & NestJS — building scalable REST APIs and microservices with TypeScript.",
    color: "bg-secondary-container/20 text-secondary",
  },
  {
    icon: Cloud,
    label: "AWS Microservices",
    desc: "EC2, ECS, Lambda — designing fault-tolerant distributed systems.",
    color: "bg-tertiary-container/10 text-tertiary",
  },
  {
    icon: Container,
    label: "CI/CD Pipeline",
    desc: "Docker & GitHub Actions — automated testing, building, and deployment.",
    color: "bg-surface-container-high text-secondary",
  },
];

const experience = [
  {
    role: "Back End Developer",
    company: "@ Gain Solutions",
    period: "May 2026 — Present",
    highlights: [
      "Building and maintaining RESTful APIs using Node.js and Express.js for production services.",
      "Collaborating on backend architecture decisions for scalable microservice deployment.",
      "Writing integration tests and participating in code review workflows.",
    ],
    active: true,
  },
  {
    role: "Full Stack Developer",
    company: "@ Repsoft Global",
    period: "Feb 2023 — Apr 2026",
    highlights: [
      "Led a small team of 2–3 developers, overseeing design and delivery of scalable full-stack web applications.",
      "Designed database schemas, structured APIs and implemented secure authentication systems from scratch.",
      "Collaborated on complex frontend components, implementing state managers and optimizing API integrations.",
      "Deployed projects on cloud services like AWS, Vercel, and Netlify.",
      "Contributed across frontend and backend tasks, maintaining clean and modular codebases.",
    ],
    active: false,
  },
  {
    role: "Web Development Intern",
    company: "@ Repsoft Consultancy Services",
    period: "Jul 2022 — Oct 2022",
    highlights: [
      "Gained hands-on experience in web development and front-end technologies.",
      "Assisted in building and maintaining client-facing web applications.",
    ],
    active: false,
  },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-gutter py-xl space-y-xl">
      <Reveal>
        <TerminalWindow title="session — bash — 80x24">
          <div className="space-y-md">
            <div className="flex gap-sm">
              <span className="text-secondary">guest@portfolio:~$</span>
              <span className="after:content-['_'] after:animate-[blink_1s_step-end_infinite]">
                cat /etc/profile
              </span>
            </div>
            <div className="text-on-surface-variant leading-relaxed text-lg">
              [NAME]: Labib Amir Salimi<br />
              [ROLE]: Backend Developer — 3+ Years of Experience<br />
              [FOCUS]: Node.js Microservices, AWS Cloud Architecture, CI/CD Automation
            </div>
            <div className="flex flex-wrap gap-md pt-md">
              <button className="bg-primary-container text-on-primary-container font-bold text-body-lg px-lg py-md rounded transition-all active:opacity-80 hover:scale-105 hover:shadow-[0_0_20px_rgba(180,190,254,0.4)] flex items-center gap-sm cursor-pointer">
                <Download className="w-4 h-4" />
                DOWNLOAD RESUME
              </button>
              <button className="border border-secondary text-secondary font-bold text-body-lg px-lg py-md rounded transition-all hover:bg-secondary/10 hover:shadow-[0_0_15px_rgba(135,213,200,0.2)] flex items-center gap-sm cursor-pointer">
                <Terminal className="w-4 h-4" />
                ESTABLISH CONNECTION
              </button>
              <button className="border border-outline-variant text-on-surface-variant font-bold text-body-lg px-lg py-md rounded transition-all hover:bg-surface-container-high flex items-center gap-sm cursor-pointer">
                <FlaskConical className="w-4 h-4" />
                EXPLORE LABS
              </button>
            </div>
          </div>
        </TerminalWindow>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
        <Reveal delay={0.1}>
          <section className="space-y-lg lg:sticky lg:top-24 h-fit">
            <div className="flex items-center gap-md">
              <span className="text-secondary font-bold">01.</span>
              <h2 className="font-headline-md text-headline-md text-primary">CORE_EXPERTISE</h2>
              <div className="h-px bg-outline-variant flex-grow lg:hidden" />
            </div>
            <div className="space-y-md">
              {expertise.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className="bg-surface-container border border-outline-variant p-lg rounded-xl hover:border-secondary transition-all group"
                >
                  <div className={`w-fit p-sm rounded-lg mb-md ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">{item.label}</h3>
                  <p className="text-on-surface-variant font-body-md text-body-md">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-2 h-full">
          <section className="h-full space-y-lg">
            <div className="flex items-center gap-md">
              <span className="text-secondary font-bold">02.</span>
              <h2 className="font-headline-md text-headline-md text-primary">DEPLOYMENT_LOGS</h2>
              <div className="h-px bg-outline-variant flex-grow" />
            </div>
            <div className="space-y-gutter">
              {experience.map((exp, i) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className={`bg-surface-container-low border-l-4 p-lg hover:bg-surface-container transition-all group ${
                    exp.active ? "border-secondary" : "border-outline opacity-90"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:justify-between mb-sm gap-sm">
                    <div>
                      <h4 className="font-headline-md text-headline-md text-on-surface group-hover:text-secondary transition-colors">
                        {exp.role}
                      </h4>
                      <p className="text-secondary font-code-sm text-code-sm">{exp.company}</p>
                    </div>
                    <div className="text-on-surface-variant font-code-sm text-code-sm bg-surface-container-high px-sm py-xs rounded h-fit self-start">
                      {exp.period}
                    </div>
                  </div>
                  <ul className="space-y-sm text-on-surface-variant font-body-md text-body-md">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-sm">
                        <span className="text-secondary">&gt;&gt;</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
