import { useState } from "react";
import type { Figure as FigureData } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Renders a photo, or — while the photo has not been supplied yet — a hatched
 * frame naming what belongs there and the path it should be saved at.
 *
 * The frame is deliberately a designed object rather than a grey box: it keeps
 * the page readable during the photo hand-off.
 */
export default function Figure({
  img,
  className,
  imgClassName,
  rounded = "rounded-lg",
  /** Zoom the photo slightly when its parent `.group` is hovered. */
  zoom = true,
  priority = false,
  fill = false,
}: {
  img: FigureData;
  className?: string;
  imgClassName?: string;
  rounded?: string;
  zoom?: boolean;
  priority?: boolean;
  /** Fill the parent box instead of holding the declared aspect ratio. */
  fill?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(img.src) && !failed;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-ink-2",
        rounded,
        !showPhoto && "border border-edge",
        fill && "h-full w-full",
        className,
      )}
      style={fill ? undefined : { aspectRatio: img.ratio }}
    >
      {showPhoto ? (
        <img
          src={img.src as string}
          alt={img.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(.16,1,.3,1)]",
            zoom && "group-hover:scale-[1.045]",
            imgClassName,
          )}
        />
      ) : (
        /* Photo not supplied yet: a quiet frame that names the shot and
           where the file goes. */
        <div className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(135deg,#0d0d0d,#141414)] p-4 md:p-5">
          <span className="flex items-center gap-2 text-[0.8rem] font-medium text-sage">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-lime" />
            {img.note}
          </span>
          <span className="text-[0.7rem] leading-snug text-sage-2">
            {img.meta && <span className="block">{img.meta}</span>}
            <span className="block">images/{img.file}</span>
          </span>
        </div>
      )}
    </div>
  );
}
