import { Trophy } from "lucide-react";
import { DATA } from "@/data/resume";

export function ProjectAwards({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const awards = DATA.awards.filter((award) => award.projectSlug === slug);
  if (!awards.length) return null;
  return (
    <ul aria-label="프로젝트 수상 내역" className={`award-badges ${compact ? "award-badges-compact" : ""}`}>
      {awards.map((award) => {
        const grandPrize = award.badge.includes("대상");
        const rank = award.badge.includes("장관상") ? "장관상" : award.badge.includes("2위") ? "2위" : "1위";
        return (
          <li key={award.title} className={`award-plaque ${rank === "장관상" ? "award-plaque-classic" : grandPrize || rank === "1위" ? "award-plaque-gold" : ""}`} title={`${award.title} · ${award.organization} · ${award.date}`}>
            <span className="sr-only">{award.title} · {award.organization} · {award.date}</span>
            <div className="award-plaque-face" aria-hidden="true">
              <div className="award-plaque-inner">
                <Trophy size={13} strokeWidth={1.4} />
                <strong>{grandPrize ? "대상" : "우수상"}</strong>
                <span className="award-plaque-rank">{rank}</span>
              </div>
            </div>
            {!compact && (
              <div className="award-plaque-caption">
                <span>{award.ribbonLabel}</span>
                <time dateTime={award.date.replaceAll(".", "-")}>{award.date}</time>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
