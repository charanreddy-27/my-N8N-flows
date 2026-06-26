import ContactForm from "@/components/ContactForm";
import { Icons } from "@/components/icons";
import { site } from "@/lib/site";

export default function ContactCard() {
  const a = site.author;
  const actions = [
    { href: a.cal, label: "Book a call", icon: Icons.phone, external: true },
    { href: `mailto:${a.email}`, label: "Email", icon: Icons.mail, external: false },
    { href: a.github, label: "GitHub", icon: Icons.github, external: true },
    { href: a.linkedin, label: "LinkedIn", icon: Icons.linkedin, external: true },
    { href: a.portfolio, label: "Résumé", icon: Icons.doc, external: true },
  ];

  return (
    <div className="surface overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-5">
        <div className="border-b border-white/10 p-7 sm:p-9 lg:col-span-2 lg:border-b-0 lg:border-r">
          <p className="chip">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-run-400" />
            Available for new projects
          </p>
          <h2 className="mt-5 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have an idea?
            <br />
            <span className="text-run-400">Let&apos;s talk.</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-400">
            Want to build something — or break something interesting? I&apos;m always up for a
            sharp problem. Pick whichever door is easiest.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {actions.map((act) => (
              <a
                key={act.label}
                href={act.href}
                target={act.external ? "_blank" : undefined}
                rel={act.external ? "noopener noreferrer" : undefined}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-run-500/50 hover:bg-white/[0.07] hover:text-white"
              >
                <act.icon className="h-4 w-4 text-slate-400" />
                {act.label}
              </a>
            ))}
          </div>
        </div>

        <div className="p-7 sm:p-9 lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
