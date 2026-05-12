import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { HotspotKey } from "@/components/Room3D";

const Room3D = lazy(() => import("@/components/Room3D"));

const CV_URL = "/HuynhCongTuong-JavaDeveloper-cv.pdf";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Huynh Cong Tuong - Backend Developer Portfolio" },
      {
        name: "description",
        content:
          "Backend Developer portfolio for Huynh Cong Tuong, focused on Java, Spring Boot, REST APIs, PostgreSQL, and AWS.",
      },
    ],
  }),
});

type PanelKey = HotspotKey | null;

const PROJECTS = [
  {
    name: "Ecommerce Backend",
    tag: "Java Spring Boot / PostgreSQL / DDD",
    url: "https://github.com/faken-dev/ecommerce-backend",
    detail:
      "Backend project focused on clean domain structure, REST APIs, persistence, and maintainable service boundaries.",
  },
  {
    name: "AWS Cost Optimization Automation",
    tag: "AWS Lambda / Step Functions / EventBridge",
    url: "https://fcj-workshop-zerohcts-projects.vercel.app/",
    detail:
      "FCJ workshop project automating cloud cost workflows with IAM, CloudWatch, EC2, S3, RDS, and VPC services.",
  },
  {
    name: "3D Interactive Portfolio",
    tag: "React / Three.js / React Three Fiber",
    url: "https://github.com/faken-dev",
    detail:
      "Personal portfolio experimenting with a 3D room interface and clickable objects for project discovery.",
  },
];

const ACHIEVEMENTS = [
  { year: "2026", title: "Software Engineering", detail: "HUTECH graduate track, GPA 3.48" },
  {
    year: "2026",
    title: "Ecommerce Backend",
    detail: "Java Spring Boot backend project in progress",
  },
  {
    year: "2025",
    title: "AWS FCJ Program",
    detail: "Cloud Engineer Trainee, cost optimization automation",
  },
  {
    year: "2025",
    title: "Backend Focus",
    detail: "Java, REST APIs, databases, and cloud services",
  },
];

const SKILLS = [
  "Java",
  "Python",
  "JavaScript",
  "PostgreSQL",
  "MySQL",
  "MSSQL",
  "AWS",
  "Spring Boot",
  "NestJS",
  "REST APIs",
  "Vite coding",
  "Git",
];

const PANEL_DATA: Record<
  Exclude<PanelKey, null>,
  { title: string; tag: string; body: React.ReactNode }
> = {
  about: {
    tag: "01 / about",
    title: "Hi, I'm Faken.",
    body: (
      <>
        <p>
          I am Huynh Cong Tuong, a Backend Developer focused on Java, Spring Boot, REST APIs,
          PostgreSQL, and AWS. I enjoy building secure, scalable backend systems with clear
          structure and reliable data flows.
        </p>
        <p className="text-muted-foreground">
          I studied Software Engineering at Ho Chi Minh City University of Technology (HUTECH), GPA
          3.48, and I am growing toward a professional Software Engineer role.
        </p>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border mt-4">
          {[
            ["3.48", "GPA"],
            ["Java", "backend"],
            ["AWS", "cloud"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-2xl font-medium text-primary">{n}</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                {l}
              </div>
            </div>
          ))}
        </div>
      </>
    ),
  },
  work: {
    tag: "02 / work",
    title: "Backend projects.",
    body: (
      <div className="space-y-3">
        {PROJECTS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="block group border border-border hover:border-primary p-4 rounded-md transition"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="text-base font-medium text-foreground group-hover:text-primary transition">
                {p.name}
              </div>
              <div className="text-xs text-muted-foreground group-hover:text-primary transition">
                open
              </div>
            </div>
            <div className="text-xs text-primary mt-1">{p.tag}</div>
            <div className="text-xs text-muted-foreground mt-2 leading-relaxed">{p.detail}</div>
          </a>
        ))}
      </div>
    ),
  },
  stack: {
    tag: "03 / stack",
    title: "Technical stack.",
    body: (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-display text-xs">
        {SKILLS.map((s) => (
          <div
            key={s}
            className="border border-border px-2 py-2 text-center hover:border-primary hover:text-primary transition"
          >
            {s}
          </div>
        ))}
      </div>
    ),
  },
  achievements: {
    tag: "04 / education",
    title: "Growth path.",
    body: (
      <div className="space-y-3">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.title} className="flex gap-4 border-b border-border pb-3">
            <div className="font-display text-xs uppercase tracking-widest text-primary w-12 pt-1">
              {a.year}
            </div>
            <div className="flex-1">
              <div className="text-base font-medium">{a.title}</div>
              <div className="text-xs text-muted-foreground">{a.detail}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  contact: {
    tag: "05 / contact",
    title: "Let's connect.",
    body: (
      <div className="space-y-3">
        <a
          href="mailto:tuonghutnh@gmail.com"
          className="block group border border-border hover:border-primary p-4 rounded-md transition"
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
          <div className="text-base group-hover:text-primary transition">tuonghutnh@gmail.com</div>
        </a>
        <a
          href="tel:+84797676936"
          className="block group border border-border hover:border-primary p-4 rounded-md transition"
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
          <div className="text-base group-hover:text-primary transition">079 767 6936</div>
        </a>
        <a
          href="https://linkedin.com/in/tuong-huynh-aba1a8275"
          target="_blank"
          rel="noreferrer"
          className="block group border border-border hover:border-primary p-4 rounded-md transition"
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground">LinkedIn</div>
          <div className="text-base group-hover:text-primary transition">
            linkedin.com/in/tuong-huynh-aba1a8275
          </div>
        </a>
        <a
          href={CV_URL}
          target="_blank"
          rel="noreferrer"
          className="block group border border-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground p-4 rounded-md transition"
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary-foreground/80">
            Resume
          </div>
          <div className="text-base transition">Open CV PDF</div>
        </a>
      </div>
    ),
  },
};

const NAV_KEYS: Exclude<PanelKey, null>[] = ["about", "work", "achievements", "stack", "contact"];

function Index() {
  const [panel, setPanel] = useState<PanelKey>(null);

  return (
    <div className="fixed inset-0 bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0">
        <Suspense
          fallback={
            <div className="h-full w-full grid place-items-center">
              <div className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground cursor-blink">
                booting room
              </div>
            </div>
          }
        >
          <Room3D onSelect={(k) => setPanel(k)} />
        </Suspense>
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      <header className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 py-5 pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="size-2 rounded-full bg-primary animate-pulse" />
          <div className="font-display text-xs uppercase tracking-[0.3em]">
            faken<span className="text-primary">/room</span>
          </div>
        </div>
        <div className="hidden md:block font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground pointer-events-auto">
          Java / Spring Boot / AWS
        </div>
      </header>

      <div className="absolute bottom-6 right-6 z-20 font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground hidden md:block">
        drag / scroll / click objects
      </div>

      <AnimatePresence>
        {panel === null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute left-6 bottom-24 md:bottom-28 z-20 max-w-md pointer-events-auto"
          >
            <div className="font-display text-[10px] uppercase tracking-[0.3em] text-primary mb-3">
              Welcome to my room
            </div>
            <h1 className="text-3xl md:text-5xl font-medium leading-[1.05] tracking-tight">
              I'm Huynh Cong Tuong.
              <br />
              <span className="font-display italic text-primary">Code. Create. Improve.</span>
            </h1>
            <a
              href={CV_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center border border-primary bg-primary px-4 py-2 font-display text-[10px] uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-primary/90"
            >
              Open CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {panel && (
          <motion.div
            key={panel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-40"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(201,242,83,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,242,83,0.04) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
              onClick={() => setPanel(null)}
            />

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 0.06, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
              className="absolute -bottom-20 -left-10 pointer-events-none select-none font-display font-black leading-none text-primary"
              style={{ fontSize: "clamp(20rem, 50vw, 50rem)" }}
            >
              {String(NAV_KEYS.indexOf(panel) + 1).padStart(2, "0")}
            </motion.div>

            <motion.div
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ delay: 0.1 }}
              className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="size-2 rounded-full bg-primary animate-pulse" />
                <div className="font-display text-[10px] uppercase tracking-[0.4em] text-primary">
                  {PANEL_DATA[panel].tag}
                </div>
              </div>
              <button
                onClick={() => setPanel(null)}
                className="group flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition"
                aria-label="Close"
              >
                <span>close</span>
                <span className="size-8 grid place-items-center border border-border group-hover:border-primary rounded-full text-base leading-none pb-px">
                  x
                </span>
              </button>
            </motion.div>

            <div className="absolute top-20 left-6 font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 pointer-events-none">
              N {NAV_KEYS.indexOf(panel) + 1} / {NAV_KEYS.length}
            </div>
            <div className="absolute bottom-6 right-6 font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 pointer-events-none">
              Vietnam
            </div>

            <div className="relative h-full w-full grid md:grid-cols-12 gap-6 px-6 pt-24 pb-20 md:px-16 md:pt-32 overflow-y-auto pointer-events-none">
              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 60, opacity: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="md:col-span-7 pointer-events-auto"
              >
                <div className="font-display text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-4">
                  chapter {String(NAV_KEYS.indexOf(panel) + 1).padStart(2, "0")}
                </div>
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[0.95]">
                  {PANEL_DATA[panel].title.split(" ").map((w, i, arr) => (
                    <span key={i}>
                      {i === arr.length - 1 ? (
                        <span className="font-display italic text-primary">{w}</span>
                      ) : (
                        w + " "
                      )}
                    </span>
                  ))}
                </h2>
                <div className="mt-8 flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  <div className="h-px w-12 bg-primary" />
                  backend / cloud / database
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 60, opacity: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="md:col-span-5 pointer-events-auto md:pt-20"
              >
                <div className="border-l-2 border-primary pl-6 space-y-4 text-sm md:text-base leading-relaxed">
                  {PANEL_DATA[panel].body}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
