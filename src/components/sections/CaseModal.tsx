import { cases, clientQuotes } from "@/data/projects";
import Modal from "@/components/ui/Modal";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";

const ROWS = [
  { key: "challenge", label: "Challenge" },
  { key: "did", label: "What we did" },
  { key: "outcome", label: "Outcome" },
] as const;

/** Detail panel for a featured case study. */
export default function CaseModal({
  index,
  onClose,
}: {
  index: number | null;
  onClose: () => void;
}) {
  const study = index === null ? null : cases[index];

  return (
    <Modal open={study !== null} onClose={onClose} label="Case study">
      {study && (
        <article>
          <span className="mono-label text-lime">{study.sector}</span>
          <h2 className="display-md mt-4 text-cream">{study.client}</h2>

          <dl className="mt-9 space-y-7">
            {ROWS.map(({ key, label }) => (
              <div key={key} className="border-l border-edge pl-5">
                <dt className="mono-label text-sage-2">{label}</dt>
                <dd className="mt-2 leading-relaxed text-cream/90">
                  {study[key] ?? (
                    <span className="italic text-sage-2">
                      Outcome to be added by the project team.
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {study.client === "Living Things" && (
            <figure className="mt-10 glass rounded-2xl p-6">
              <blockquote className="mt-4 text-sm leading-relaxed text-cream/90">
                “{clientQuotes[1].quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Avatar name={clientQuotes[1].name} size="sm" />
                <span className="text-sm">
                  <span className="block font-semibold text-cream">
                    {clientQuotes[1].name}
                  </span>
                  <span className="text-sage-2">{clientQuotes[1].role}</span>
                </span>
              </figcaption>
            </figure>
          )}
        </article>
      )}
    </Modal>
  );
}
