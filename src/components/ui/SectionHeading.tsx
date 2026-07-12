import Link from "next/link";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, intro, href, linkLabel, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-5 ${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl"}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="section-heading text-balance">{title}</h2>
      {intro ? <p className="subheading max-w-2xl">{intro}</p> : null}
      {href && linkLabel ? (
        <Link href={href} className="editorial-link w-fit text-sm font-extrabold uppercase tracking-[0.12em]">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
