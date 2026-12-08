import type { ReactNode } from "react";

type SectionHeadProps = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "dark" | "light";
};

export function SectionHead({
  number,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "default",
}: SectionHeadProps) {
  return (
    <div
      className={`section-head${align === "center" ? " section-head--center" : ""}${
        tone === "dark" ? " section-head--dark" : ""
      }${tone === "light" ? " section-head--light" : ""}${
        lead ? "" : " section-head--solo"
      }`}
    >
      <div className="section-head__main">
        <p className="eyebrow">
          <span className="eyebrow__number">{number}</span>
          {eyebrow}
        </p>
        <h2 className="section-head__title">{title}</h2>
      </div>
      {lead ? <p className="section-head__lead">{lead}</p> : null}
    </div>
  );
}
