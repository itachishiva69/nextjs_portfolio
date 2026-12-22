import { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow: string; title: ReactNode; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-signal">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">{title}</h2>
        {description && <p className="mt-4 leading-7 text-mist">{description}</p>}
      </div>
      {action}
    </div>
  );
}
