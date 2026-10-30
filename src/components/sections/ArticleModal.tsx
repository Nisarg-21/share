import type { ReactNode } from "react";
import Modal from "@/components/ui/Modal";
import Figure from "@/components/ui/Figure";
import type { Figure as FigureData } from "@/data/images";

export type Article = {
  eyebrow?: string;
  title: string;
  meta?: string;
  /** Paragraphs of body copy. */
  body?: string[];
  figure?: FigureData;
  /** Anything extra — a pull quote, a link, a list. */
  footer?: ReactNode;
};

/** One panel shape reused by events, collaborations, stories and insights. */
export default function ArticleModal({
  article,
  onClose,
}: {
  article: Article | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={article !== null}
      onClose={onClose}
      label={article?.title ?? "Detail"}
    >
      {article && (
        <article>
          {article.eyebrow && (
            <span className="mono-label text-lime">{article.eyebrow}</span>
          )}
          <h2 className="display-md mt-4 text-cream">{article.title}</h2>
          {article.meta && (
            <p className="mt-3 text-sm text-sage">{article.meta}</p>
          )}

          {article.figure && (
            <div className="mt-8">
              <Figure img={article.figure} rounded="rounded-2xl" zoom={false} />
            </div>
          )}

          {article.body && (
            <div className="prose-share mt-8">
              {article.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}

          {article.footer && <div className="mt-9">{article.footer}</div>}
        </article>
      )}
    </Modal>
  );
}
