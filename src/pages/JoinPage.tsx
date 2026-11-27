import { useState } from "react";

import { join } from "@/data/copy";
import { site } from "@/data/site";
import { img } from "@/data/images";
import { eligibility, journey, modules, pedagogy, recruitmentSteps } from "@/data/programme";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

const YEARS = ["1st year", "2nd year", "3rd year", "4th year or above"];

/**
 * Join ShARE as a recruitment page: what the programme is, the year it
 * takes, the modules, how you learn, the recruitment stages, and the
 * updates form. While recruitment is closed the page says so plainly and
 * offers updates instead of an application.
 */
export default function JoinPage() {
  const open = join.recruitmentOpen;

  return (
    <div className="page-enter">
      {/* ───────────────────────── hero ───────────────────────── */}
      <section className="pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <div>
            <RevealLines
              as="h1"
              className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-cream"
              lines={["ShARE Leadership", "Programme"]}
            />
            <Reveal delay={180}>
              <div className="prose-share mt-8 max-w-[60ch] md:text-lg">
                {join.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#updates" className="btn btn-primary">
                  <span>{open ? "Join ShARE" : "Get recruitment updates"}</span>
                </a>
                {!open && <p className="text-sm font-semibold text-cream">{join.closedNotice}</p>}
              </div>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <Figure img={img.joinHero} rounded="rounded-2xl" zoom={false} priority className="border border-edge" />
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── one academic year ───────────────────── */}
      <Section divide>
        <SectionHead title="One academic year" note={`The program runs over ${join.duration.value} ${join.durationNote}`} />
        <ol className="no-scrollbar -mx-5 mt-12 flex snap-x overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {journey.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="w-[15rem] shrink-0 snap-start pr-6 md:w-auto">
              <span className="relative flex items-center">
                <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full bg-lime font-display text-sm font-bold text-black">
                  {i + 1}
                </span>
                {i < journey.length - 1 && <span aria-hidden="true" className="ml-3 h-px flex-1 bg-edge-2" />}
              </span>
              <h3 className="display-sm mt-5 text-cream">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sage">{step.note}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ───────────────────────── modules ───────────────────────── */}
      <Section divide>
        <SectionHead title={join.modulesTitle} note="Three modules run through the year." />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {modules.map((mod, i) => (
            <Reveal as="li" key={mod.title} delay={i * 100} className="h-full">
              <div className="glass flex h-full min-h-[17rem] flex-col rounded-2xl p-7 md:p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-lime text-black">
                  <Icon name={mod.icon} className="h-7 w-7" strokeWidth={1.7} />
                </span>
                <h3 className="display-md mt-auto pt-10 text-cream">{mod.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage md:text-base">{mod.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ───────────────────────── how you learn ───────────────────────── */}
      <Section divide>
        <SectionHead title={join.pedagogyTitle} note={join.pedagogyNote} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {pedagogy.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100} className="h-full">
              <div className="glass flex h-full flex-col rounded-2xl p-7">
                <Icon name={(["users", "spark", "lead"] as const)[i]} className="h-6 w-6 text-accent" strokeWidth={1.7} />
                <h3 className="display-sm mt-6 text-cream">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ───────────────────── recruitment process ───────────────────── */}
      <Section divide>
        <SectionHead title="Recruitment process" note="Recruitment usually takes place in August, after the Pre-Recruitment Challenge in July." />
        <p className="mt-8 max-w-3xl text-cream md:text-lg">
          <span className="font-semibold">Who can apply: </span>
          <span className="text-sage">{eligibility}</span>
        </p>
        <ol className="mt-8 max-w-3xl divide-y divide-edge border-y border-edge">
          {recruitmentSteps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[auto_1fr_auto] items-start gap-5 py-6">
              <span className="font-display text-2xl font-bold text-sage-2">{i + 1}</span>
              <span>
                <span className="display-sm block text-cream">{step.title}</span>
                <span className="mt-1 block text-sm font-semibold text-accent">{step.when}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-sage">{step.note}</span>
              </span>
              <span className="rounded-full border border-edge-2 px-2.5 py-1 text-xs font-semibold text-sage">
                {step.status}
              </span>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───────────────────── recruitment updates ───────────────────── */}
      <Section divide id="updates">
        <div className="glass grid gap-10 rounded-3xl p-7 md:p-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="display-lg text-cream">{join.formTitle}</h2>
            <p className="mt-4 text-lg text-sage">{join.formNote}</p>
            {!open && (
              <p className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-black">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-black" />
                {join.closedNotice}
              </p>
            )}
          </div>
          <UpdatesForm />
        </div>
      </Section>
    </div>
  );
}

/**
 * Recruitment-updates sign-up.
 *
 * There is no backend in this repo, so a valid submission opens a prefilled
 * mail to the chapter address. To post to a form service instead, replace the
 * body of `submit` with a fetch to your endpoint.
 */
function UpdatesForm() {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const year = String(data.get("year") ?? "");
    const branch = String(data.get("branch") ?? "").trim();

    const next: Record<string, boolean> = {
      name: !name,
      email: !/^\S+@\S+\.\S+$/.test(email),
      branch: !branch,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    const body = [
      `Name: ${name}`,
      `IITB email: ${email}`,
      `Year: ${year}`,
      `Branch: ${branch}`,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Recruitment updates — ShARE IIT Bombay",
    )}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  if (done) {
    return (
      <div className="flex items-start gap-4 glass rounded-2xl border-l-[3px] !border-l-lime p-6">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-ink">
          <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
        </span>
        <div>
          <p className="display-sm text-cream">Thanks! We’ll keep you posted.</p>
          <p className="mt-2 text-sm text-sage">
            Your mail app should have opened with the details filled in. If it
            did not, write to{" "}
            <a href={`mailto:${site.email}`} className="text-accent">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Name" name="name" invalid={errors.name} />
        <Field
          label="IITB email"
          name="email"
          type="email"
          invalid={errors.email}
          placeholder="you@iitb.ac.in"
        />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className="mono-label text-sage-2">Year</span>
          <select name="year" className="field mt-2" defaultValue={YEARS[0]}>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Branch"
          name="branch"
          invalid={errors.branch}
          placeholder="e.g. Mechanical Engineering"
        />
      </div>

      <div className="pt-2">
        <Button type="submit" icon="arrow">
          Submit
        </Button>
      </div>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  invalid,
  placeholder,
  textarea = false,
}: {
  label: string;
  name: string;
  type?: string;
  invalid?: boolean;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mono-label text-sage-2">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          rows={4}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          className="field mt-2 resize-none"
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          className="field mt-2"
        />
      )}
      {invalid && (
        <span className="mt-2 block text-xs text-[#d9534f]">
          Please fill this in.
        </span>
      )}
    </label>
  );
}
