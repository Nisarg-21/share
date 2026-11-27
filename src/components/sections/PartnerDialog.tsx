import { useState, type ReactNode } from "react";

import { whatWeDo } from "@/data/copy";
import { site } from "@/data/site";
import Modal from "@/components/ui/Modal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { Field } from "@/pages/JoinPage";

/**
 * "Partner with us": a button that opens a short form in a dialog, like the
 * Join ShARE updates form. Used by the footer's closing panel and the
 * Projects tab.
 */
export default function PartnerButton({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        <span>{children}</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label="Partner with us">
        {/* remounts on each open, so the form starts empty every time */}
        {open && <PartnerForm />}
      </Modal>
    </>
  );
}

/**
 * The partner enquiry.
 *
 * There is no backend in this repo, so, as with the Join form, a valid
 * submission opens a prefilled mail to the chapter address in the footer.
 * To send it without the visitor's mail app, replace the body of `submit`
 * with a fetch to a form service.
 */
function PartnerForm() {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Record<string, boolean> = {
      name: !name,
      email: !/^\S+@\S+\.\S+$/.test(email),
      org: !org,
      message: !message,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    const body = [`Name: ${name}`, `Email: ${email}`, `Start-up / organisation: ${org}`, "", message].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Partnership enquiry from ${org}`,
    )}&body=${encodeURIComponent(body)}`;
    setDone(true);
  };

  return (
    <div>
      <h2 className="display-md text-cream">Partner with us</h2>
      <p className="mt-3 text-sage">{whatWeDo.projects.partnerNote}</p>

      {done ? (
        <div className="mt-8 flex items-start gap-4 rounded-2xl border-l-[3px] border-lime bg-panel-2 p-6">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-black">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <div>
            <p className="display-sm text-cream">Thanks! We’ll be in touch.</p>
            <p className="mt-2 text-sm text-sage">
              Your mail app should have opened with the details filled in. If it did not, write to{" "}
              <a href={`mailto:${site.email}`} className="text-accent underline">
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-8 grid gap-7">
          <Field label="Name" name="name" invalid={errors.name} />
          <Field label="Email" name="email" type="email" invalid={errors.email} placeholder="you@company.com" />
          <Field label="Start-up or organisation" name="org" invalid={errors.org} />
          <Field
            label="What would you like to work on?"
            name="message"
            textarea
            invalid={errors.message}
            placeholder="A line or two about the problem or project"
          />
          <div className="pt-1">
            <Button type="submit" icon="arrow">
              Send
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
