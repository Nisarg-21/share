import { useState } from "react";

import { join } from "@/data/copy";
import { site, weeklyLoad } from "@/data/site";
import { img } from "@/data/images";
import { faq, modules, pedagogy, pillars, recruitmentSteps } from "@/data/programme";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";

const YEARS = ["1st year", "2nd year", "3rd year", "4th year or above"];

export default function JoinPage() {
  return (
    <div className="page-enter">
      <PageHeader
        label={join.label}
        title={["ShARE Leadership", "Programme"]}
        standfirst={join.body[0]}
        aside={
          <div className="group">
            <Figure img={img.joinSession} rounded="rounded-3xl" />
          </div>
        }
      />

      {/* ───────────────── how long, how much ───────────────── */}
      <Section glow="soft">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <Card className="group p-8 md:p-10">
              <span className="mono-label text-sage-2">
                {join.duration.label}
              </span>
              <p className="mt-4 font-display text-4xl text-cream transition-colors duration-400 group-hover:text-lime md:text-5xl">
                {join.duration.value}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-sage">
                {join.durationNote}
              </p>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <p className="prose-share text-lg md:text-xl">{join.body[1]}</p>
          </Reveal>
        </div>
      </Section>

      {/* ───────────────────── four pillars ───────────────────── */}
      <Section divide>
        <SectionHead label={join.pillarsLabel} title={join.pillarsTitle} />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={(i % 2) * 120}>
              <Card className="group flex h-full gap-5 p-6 md:p-8">
                <span className="grid h-8 w-8 shrink-0 place-items-center text-lime">
                  <Icon name={pillar.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="display-sm text-cream transition-colors duration-400 group-hover:text-lime">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-sage">
                    {pillar.full}
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── modules ───────────────────────── */}
      <Section divide glow="edge">
        <SectionHead label={join.modulesLabel} title={join.modulesTitle} />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {modules.map((mod, i) => (
            <Reveal key={mod.title} delay={i * 110}>
              <Card className="group relative h-full overflow-hidden p-7 md:p-8">
                <span className="mono-label text-sage-2">Module</span>
                <h3 className="display-sm mt-4 text-cream transition-colors duration-400 group-hover:text-lime">
                  {mod.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-sage">
                  {mod.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ──────────────────── time commitment ──────────────────── */}
      <Section divide>
        <SectionHead label={join.weekLabel} title={join.weekTitle} />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {weeklyLoad.map((load, i) => (
            <Reveal key={load.on} delay={i * 110}>
              <Card className="group relative overflow-hidden p-7 md:p-8">
                <div className="font-display text-5xl text-cream transition-colors duration-400 group-hover:text-lime md:text-6xl">
                  {load.amount}
                </div>
                <p className="mt-3 text-sage">{load.on.replace(/^(on|in) /, "")}</p>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── pedagogy ───────────────────────── */}
      <Section divide glow="soft">
        <SectionHead
          label={join.pedagogyLabel}
          title={join.pedagogyTitle}
          note={join.pedagogyNote}
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {pedagogy.map((item, i) => (
            <Reveal key={item.title} delay={i * 110}>
              <Card className="group flex h-full flex-col p-7">
                <span className="grid h-8 w-8 place-items-center text-lime">
                  <Icon
                    name={i === 0 ? "users" : i === 1 ? "spark" : "lead"}
                    className="h-5 w-5"
                  />
                </span>
                <h3 className="display-sm mt-6 text-cream transition-colors duration-400 group-hover:text-lime">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">
                  {item.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ──────────────────── recruitment steps ──────────────────── */}
      <Section divide>
        <SectionHead
          label={join.recruitmentLabel}
          title={join.recruitmentTitle}
          note={join.recruitmentNote}
        />

        <div className="mt-16 no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <ol className="group/steps relative flex min-w-[44rem] md:min-w-0">
            {/* the line the steps sit on */}
            <span className="pointer-events-none absolute left-0 right-0 top-6 h-px bg-edge-2" />

            {recruitmentSteps.map((step, i) => (
              <Reveal
                key={step.step}
                delay={i * 120}
                className="group/step relative flex-1 px-3 transition-opacity duration-500 md:group-hover/steps:opacity-45 md:hover:!opacity-100"
              >
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-edge bg-ink font-mono text-sm text-sage transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/step:-translate-y-1 group-hover/step:border-lime group-hover/step:bg-lime group-hover/step:text-ink">
                  {i + 1}
                </span>
                <span className="mono-label mt-6 block text-sage-2 transition-colors duration-400 group-hover/step:text-lime">
                  {step.step}
                </span>
                <h3 className="display-sm mt-2 text-cream transition-colors duration-400 group-hover/step:text-lime">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-sage">{step.note}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* ─────────────────────────── FAQ ─────────────────────────── */}
      <Section divide glow="edge">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead label={join.faqLabel} title={join.faqTitle} />
            <Reveal delay={200}>
              <div className="mt-8 glass rounded-2xl p-5">
                <span className="mono-label text-sage-2">Still unsure?</span>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block break-all text-sm text-lime transition-opacity duration-300 hover:opacity-80"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <Accordion items={faq} />
          </Reveal>
        </div>
      </Section>

      {/* ───────────────── recruitment updates form ───────────────── */}
      <Section divide id="updates">
        <div className="relative overflow-hidden glass rounded-3xl p-8 md:p-14">
          <div className="dotgrid pointer-events-none absolute inset-0 opacity-25" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <SectionHead
              label={join.formLabel}
              title={join.formTitle}
              note={join.formNote}
            />
            <Reveal delay={140}>
              <UpdatesForm />
            </Reveal>
          </div>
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
            <a href={`mailto:${site.email}`} className="text-lime">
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
        <span className="mt-2 block text-xs text-[#e2725b]">
          Please fill this in.
        </span>
      )}
    </label>
  );
}
