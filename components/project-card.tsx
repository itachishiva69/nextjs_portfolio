
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Plus,
} from "lucide-react";

import type { Project } from "@/app/site-config";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copiedCredential, setCopiedCredential] = useState<string | null>(null);

  async function copyCredentials(email: string, password: string) {
    try {
      await navigator.clipboard.writeText(
        `Email: ${email}\nPassword: ${password}`
      );

      setCopiedCredential(email);
    } catch {
      setCopiedCredential("error");
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className={`group rounded-3xl border border-white/[.09] bg-panel/70 p-4 shadow-soft backdrop-blur-sm transition-colors hover:border-white/[.16] sm:p-5 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div
        className={
          featured
            ? "grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:items-center"
            : ""
        }
      >
        <ProjectVisual project={project} />

        <div className={featured ? "lg:pr-5" : "mt-5"}>
          {/* Project status and arrow */}
          <div className="mb-3 flex items-center justify-between gap-3">
            {project.status ? (
              <span className="rounded-full border border-violet/30 bg-violet/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.13em] text-violet">
                {project.status}
              </span>
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-signal">
                Featured project
              </span>
            )}

            <ArrowUpRight
              size={17}
              className="text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>

          {/* Project information */}
          <h3 className="text-xl font-semibold tracking-[-.025em] text-white">
            {project.name}
          </h3>

          <p className="mt-3 text-sm leading-6 text-mist">
            {project.description}
          </p>

          {/* Project metrics */}
          {project.metrics && (
            <div className="mt-4 flex flex-wrap gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[.08] bg-white/[.035] px-3 py-2"
                >
                  <strong className="block text-sm text-signal">
                    {metric.value}
                  </strong>
                  <span className="text-[10px] text-mist">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[.08] bg-white/[.035] px-2 py-1 text-[11px] text-[#c8d2e3]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Expandable project features */}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="focus-ring mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-signal"
          >
            <Plus
              className={`transition-transform ${
                expanded ? "rotate-45" : ""
              }`}
              size={16}
            />
            {expanded ? "Hide details" : "View key features"}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <ul className="mt-4 space-y-2 border-t border-white/[.08] pt-4 text-sm leading-5 text-mist">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check
                        className="mt-0.5 shrink-0 text-signal"
                        size={15}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Demo credentials */}
          {project.demoCredentials &&
            project.demoCredentials.length > 0 && (
              <div className="mt-5 rounded-2xl border border-white/[.09] bg-white/[.025] p-4">
                <p className="text-sm font-semibold text-white">
                  Demo Credentials
                </p>

                <p className="mt-1 text-xs leading-5 text-mist">
                  Shared public accounts. Please do not enter personal
                  information.
                </p>

                <div className="mt-4 space-y-3">
                  {project.demoCredentials.map((credential) => (
                    <div
                      key={credential.email}
                      className="flex min-w-0 flex-col gap-3 rounded-xl bg-white/[.035] p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="text-xs font-bold text-signal">
                          {credential.label}
                        </p>

                        <p className="break-all text-xs text-mist">
                          Email:{" "}
                          <span className="text-white">
                            {credential.email}
                          </span>
                        </p>

                        <p className="break-all text-xs text-mist">
                          Password:{" "}
                          <span className="font-mono text-white">
                            {credential.password}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          copyCredentials(
                            credential.email,
                            credential.password
                          )
                        }
                        className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/[.1] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-signal/50"
                      >
                        {copiedCredential === credential.email ? (
                          <>
                            <Check size={14} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copy Login
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                {copiedCredential === "error" && (
                  <p className="mt-3 text-xs text-[#ff9c9c]">
                    Copy failed. Please copy the credentials manually.
                  </p>
                )}
              </div>
            )}

          {/* Repository and live demo links */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-white/[.1] px-3 py-2 text-xs font-semibold text-white hover:border-signal/50"
              >
                <Github size={14} />
                Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[.07] px-3 py-2 text-xs text-mist">
                <Code2 size={14} />
                Repository link to add
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-signal px-3 py-2 text-xs font-bold text-ink"
              >
                <ExternalLink size={14} />
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
