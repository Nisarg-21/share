import { useState } from "react";

import { join } from "@/data/copy";
import { site } from "@/data/site";
import { modules, pedagogy } from "@/data/programme";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

const YEARS = ["1st year", "2nd year", "3rd year", "4th year or above"];

/** Order follows the content doc: intro, modules, how you learn, updates form. */
export default function JoinPage() {
  return (
    <div className="page-enter">
      <PageHeader
        label={join.label}
        title={["ShARE Leadership", "Programme"]}
        standfirst={join.body[0]}
      />

      {/* ───────────────── intro: selection and length ───────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <Card className="group p-8 md:p-10">
              <span className="text-sm text-sage">{join.duration.label}</span>
              <p className="mt-3 font-display text-4xl font-bold text-cream md:text-5xl">
                {join.duration.value}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-sage">{join.durationNote}</p>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <p className="prose-share text-lg md:text-xl">{join.body[1]}</p>
          </Reveal>
        </div>
      </Section>

      {/* ───────────────────────── modules ───────────────────────── */}
      <Section divide>
        <SectionHead label={join.modulesLabel} title={join.modulesTitle} />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {modules.map((mod, i) => (
            <Reveal key={mod.title} delay={i * 110}>
              <Card className="group relative h-full overflow-hidden p-7 md:p-8">
                <span className="font-display text-sm font-bold text-lime">Module 0{i + 1}</span>
                <h3 className="display-sm mt-4 text-cream">{mod.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-sage">{mod.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── how you learn ───────────────────────── */}
      <Section divide>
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
                  <Icon name={i === 0 ? "users" : i === 1 ? "spark" : "lead"} className="h-5 w-5" />
                </span>
                <h3 className="display-sm mt-6 text-cream">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{item.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────── closing banner with the updates form ───────────────── */}
      <Section divide id="updates">
        <div className="relative overflow-hidden rounded-3xl bg-lime p-8 text-black md:p-14">
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <h2 className="display-lg text-black">{join.formTitle}</h2>
              <p className="mt-4 text-lg text-black/75">{join.formNote}</p>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-lime">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
                {join.closedNotice}
              </p>
            </div>
            <div className="rounded-2xl bg-black p-6 text-cream md:p-8">
              <UpdatesForm />
            </div>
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
