"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, ChevronRight, Github, Linkedin, Mail, MapPin, Send, Sparkles } from "lucide-react";
import { AiVisual } from "@/components/ai-visual";
import { ContactForm } from "@/components/contact-form";
import { Header } from "@/components/header";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projects, siteConfig } from "./site-config";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

function SocialLinks({ compact = false }: { compact?: boolean }) {
  const links = [
    { label: "GitHub", href: siteConfig.socials.github, Icon: Github },
    { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: Linkedin },
  ].filter(link => Boolean(link.href));
  if (!links.length) return null;
  return <div className={`flex items-center gap-2 ${compact ? "" : "mt-7"}`}>{links.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-white/[.1] text-mist transition-colors hover:border-signal/60 hover:text-signal"><Icon size={18} /></a>)}</div>;
}


function ContactDetails() {
  const details = [
    {
      label: "Email",
      value: siteConfig.email,
      href: siteConfig.email
        ? `mailto:${siteConfig.email}`
        : undefined,
      Icon: Mail,
    },
    { label: "Location", value: siteConfig.location, Icon: MapPin },
    {
      label: "GitHub",
      value: siteConfig.socials.github
        ? "View profile"
        : "Profile link ready to add",
      href: siteConfig.socials.github,
      Icon: Github,
    },
    {
      label: "LinkedIn",
      value: siteConfig.socials.linkedin
        ? "Connect on LinkedIn"
        : "Profile link ready to add",
      href: siteConfig.socials.linkedin,
      Icon: Linkedin,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {details.map(({ label, value, href, Icon }) => {
        const content = (
          <>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[.08] bg-white/[.035] text-signal">
              <Icon size={17} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-medium text-mist">
                {label}
              </span>

              <span className="mt-0.5 block text-sm leading-5 text-white [overflow-wrap:anywhere]">
                {value || "Add email in site config"}
              </span>
            </span>
          </>
        );

        const cardClass =
          "focus-ring flex min-w-0 items-center gap-3 rounded-2xl border border-white/[.09] bg-white/[.025] p-3 transition-colors hover:border-signal/40";

        return href ? (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className={cardClass}
          >
            {content}
          </a>
        ) : (
          <div key={label} className={cardClass}>
            {content}
          </div>
        );
      })}
    </div>
  );
}


export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-ink">
      <Header />
      <section className="noise relative isolate overflow-hidden">
        <div className="page-grid pointer-events-none absolute inset-0 -z-10 opacity-75" />
        <div className="pointer-events-none absolute -left-64 top-8 -z-10 h-[500px] w-[500px] rounded-full bg-signal/[.065] blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[430px] w-[430px] rounded-full bg-violet/[.08] blur-[110px]" />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-10">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}>
            <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-signal"><Sparkles size={14} /> {siteConfig.role}</motion.p>
            <motion.h1 variants={fadeUp} className="max-w-3xl text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">Building practical <span className="text-transparent [-webkit-text-stroke:1px_rgba(169,160,255,.9)]">AI solutions.</span></motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base font-medium leading-7 text-[#c5d0df] sm:text-lg">Python · LLMs · RAG · Machine Learning</motion.p>
            <motion.p variants={fadeUp} className="mt-4 max-w-2xl leading-7 text-mist">I&apos;m {siteConfig.name}, an aspiring AI Engineer building useful applications with Python, LLMs, retrieval systems, and backend technologies. I like taking practical problems from idea to working software.</motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3"><a href="#projects" className="focus-ring inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">View projects <ArrowDownRight size={17} /></a><a href="#contact" className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/[.13] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[.04]">Contact me <Send size={16} /></a></motion.div>
            <motion.div variants={fadeUp}><SocialLinks /></motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .25, duration: .6 }}><AiVisual /></motion.div>
        </div>
      </section>

      <section id="about" className="border-y border-white/[.06] bg-[#0b101b]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10 lg:py-24">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-signal">01 / About</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">Learning by building.</h2></div>
          <div className="max-w-2xl text-base leading-8 text-mist"><p>I&apos;m focused on AI engineering because it combines thoughtful software development with technology that can make information and workflows more useful.</p><p className="mt-5">My work centers on Python, machine learning fundamentals, LLMs, and practical backend development. I&apos;m continuously strengthening my engineering skills through projects—especially systems that retrieve, organize, and reason over real information.</p><div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white"><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-signal" />Practical problem solving</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet" />Building in public, learning continuously</span></div></div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHeading eyebrow="02 / Technical skills" title="A focused, practical toolkit." description="Technologies I use to build AI applications and the systems around them." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{siteConfig.skills.map((group, index) => <motion.div key={group.category} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className={`rounded-2xl border border-white/[.08] bg-white/[.025] p-5 ${index === 1 ? "lg:col-span-2" : ""}`}><h3 className="text-sm font-semibold text-white">{group.category}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-lg border border-white/[.08] bg-[#111927] px-2.5 py-1.5 text-xs text-[#c2cde0]">{item}</span>)}</div></motion.div>)}</div>
      </section>

      <section id="projects" className="border-y border-white/[.06] bg-[#0b101b]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="03 / Featured projects" title={<>Built to solve <span className="text-signal">real problems.</span></>} description="Selected work across secure retrieval, predictive machine learning, and AI-assisted workflows." action={<span className="hidden text-xs text-mist lg:block">Click a card to explore the details <ChevronRight className="inline" size={14} /></span>} />
          <div className="grid gap-4 lg:grid-cols-2"><ProjectCard project={projects[0]} featured /><ProjectCard project={projects[1]} /><ProjectCard project={projects[2]} /></div>
          <p className="mt-6 text-sm leading-6 text-mist">Project repository and demo URLs are maintained in one central project configuration file, ready to publish as each link becomes available.</p>
        </div>
      </section>

      <section id="journey" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionHeading eyebrow="04 / Experience & learning" title="Developing through hands-on work." description="I&apos;m building project-based experience while deepening my understanding of AI engineering." />
        <div className="grid gap-4 md:grid-cols-3">
          {[{ n: "01", title: "Designing AI workflows", text: "Turning a use case into an intentional retrieval, generation, or prediction flow." }, { n: "02", title: "Building the backend", text: "Working with APIs, databases, authentication, and deployment tooling around the model." }, { n: "03", title: "Improving with each project", text: "Learning new patterns through implementation, evaluation, and iteration." }].map(item => <article key={item.n} className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><span className="font-mono text-xs text-signal">{item.n}</span><h3 className="mt-7 text-lg font-semibold text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-mist">{item.text}</p></article>)}
        </div>
        <div className="mt-12 rounded-3xl border border-dashed border-white/[.13] p-6 sm:flex sm:items-center sm:justify-between sm:p-8"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-signal">Education</p><h3 className="mt-2 text-xl font-semibold text-white">{siteConfig.education.heading}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-mist">{siteConfig.education.detail}</p></div><BrainCircuit className="mt-5 text-violet sm:mt-0" size={30} strokeWidth={1.4} /></div>
      </section>

      <section id="contact" className="border-t border-white/[.06] bg-[#0b101b]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:py-28">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-signal">05 / Contact</p><h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-.045em] text-white sm:text-5xl">Let&apos;s build something useful.</h2><p className="mt-5 max-w-md leading-7 text-mist">I&apos;m actively seeking internship and entry-level opportunities where I can contribute, keep learning, and build reliable AI-powered products.</p><div className="mt-8"><ContactDetails /></div></div>
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-white/[.06] bg-ink"><div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10"><p className="text-white">{siteConfig.name} <span className="text-mist">— {siteConfig.role}</span></p><div className="flex items-center gap-5"><SocialLinks compact /><a href="#top" className="focus-ring inline-flex items-center gap-1.5 text-mist transition-colors hover:text-white">Back to top <ArrowUpRight size={14} /></a></div><p className="text-xs text-mist">© {new Date().getFullYear()} {siteConfig.firstName}</p></div></footer>
    </main>
  );
}
