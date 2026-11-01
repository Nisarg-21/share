import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { contact } from "@/data/copy";
import { site } from "@/data/site";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { Field } from "./JoinPage";

/** `?type=partner` preselects the partner enquiry. */
const PRESETS: Record<string, number> = { partner: 1 };

export default function ContactPage() {
  const [params] = useSearchParams();
  const preset = PRESETS[params.get("type") ?? ""] ?? 0;

  return (
    <div className="page-enter">
      <PageHeader
        label={contact.label}
        title={["Connect", "With Us"]}
        standfirst={contact.note}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* email + socials */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Card className="group p-7">
                <span className="grid h-8 w-8 place-items-center text-lime">
                  <Icon name="mail" className="h-5 w-5" />
                </span>
                <span className="mono-label mt-6 block text-sage-2">Email</span>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block break-all text-lg text-cream transition-colors duration-300 hover:text-lime"
                >
                  {site.email}
                </a>

                <span className="mono-label mt-7 block text-sage-2">Phone</span>
                <ul className="mt-2 space-y-1.5">
                  {site.phones.map((ph) => (
                    <li key={ph.number} className="text-cream">
                      {ph.name}:{" "}
                      <a
                        href={`tel:${ph.number.replace(/\s/g, "")}`}
                        className="transition-colors duration-300 hover:text-lime"
                      >
                        {ph.number}
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={120} className="mt-4 block">
              <Card interactive={false} className="p-7">
                <span className="mono-label block text-sage-2">Follow</span>
                <ul className="mt-5 divide-y divide-edge border-y border-edge">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/s flex items-center justify-between gap-4 py-4 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:translate-x-1.5"
                      >
                        <span className="display-sm text-cream transition-colors duration-400 group-hover/s:text-lime">
                          {social.label}
                        </span>
                        <span className="arrow-slide text-sage-2 transition-colors duration-400 group-hover/s:text-lime">
                          <span className="inline-flex">
                            <Icon
                              name="arrowUpRight"
                              className="h-4 w-4"
                              strokeWidth={2}
                            />
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>

          {/* the form */}
          <Reveal delay={100}>
            <ContactForm preset={preset} />
          </Reveal>
        </div>
      </Section>

    </div>
  );
}

/**
 * Enquiry form.
 *
 * As on the Join page there is no backend here, so a valid submission opens a
 * prefilled mail to the chapter address. Swap the body of `submit` for a fetch
 * once an endpoint exists.
 */
function ContactForm({ preset }: { preset: number }) {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const kind = String(data.get("kind") ?? "");
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next = {
      name: !name,
      email: !/^\S+@\S+\.\S+$/.test(email),
      message: !message,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    const body = [
      `I am: ${kind}`,
      `Name: ${name}`,
      `Email: ${email}`,
      org ? `Organisation: ${org}` : null,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Website enquiry — ${kind}`,
    )}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  if (done) {
    return (
      <div className="flex items-start gap-4 glass rounded-2xl border-l-[3px] !border-l-lime p-7">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-ink">
          <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
        </span>
        <div>
          <p className="display-sm text-cream">Thanks! We’ll reply soon.</p>
          <p className="mt-2 text-sm text-sage">
            Your mail app should have opened with your message ready to send. If
            it did not, write to{" "}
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
      <label className="block">
        <span className="mono-label text-sage-2">{contact.formIntro}</span>
        <select
          name="kind"
          className="field mt-2"
          defaultValue={contact.options[preset]}
        >
          {contact.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Name" name="name" invalid={errors.name} />
        <Field
          label="Email"
          name="email"
          type="email"
          invalid={errors.email}
        />
      </div>

      <Field label="Organisation (optional)" name="org" />
      <Field
        label="Message"
        name="message"
        textarea
        invalid={errors.message}
        placeholder="Tell us a little about why you’re writing."
      />

      <div className="pt-2">
        <Button type="submit" icon="arrow">
          Send
        </Button>
      </div>
    </form>
  );
}
