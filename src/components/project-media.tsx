/* eslint-disable @next/next/no-img-element */
import { MedicalShowcase } from "@/components/medical-showcase";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/base-path";

type Project = (typeof DATA.projects)[number];

const frame = "overflow-hidden rounded-lg border border-border bg-muted";

/** 프로젝트 대표 이미지 묶음. 상세 페이지와 PDF에서 같이 씁니다. */
export function ProjectMedia({ project }: { project: Project }) {
  const { layout, images, flow } = project.brief;

  if (project.slug === "medical-monitoring") return <MedicalShowcase />;

  if (layout === "phones") {
    return (
      <div className="grid grid-cols-4 gap-2">
        {images.map((image) => (
          <div
            key={image.src}
            className={`${frame} relative aspect-[9/19] sm:aspect-auto sm:h-[210px]`}
          >
            <img
              src={asset(image.src)}
              alt={image.alt}
              className="absolute inset-0 size-full object-contain"
            />
          </div>
        ))}
      </div>
    );
  }

  if (layout === "wide") {
    return (
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {images.map((image) => (
          <div key={image.src} className={`${frame} relative aspect-[16/9]`}>
            <img
              src={asset(image.src)}
              alt={image.alt}
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
      <div className={`${frame} relative aspect-[16/10] sm:col-span-3`}>
        <img
          src={asset(images[0].src)}
          alt={images[0].alt}
          className="absolute inset-0 size-full object-cover object-top"
        />
      </div>
      {flow && (
        <ol className="flex flex-col justify-between gap-1.5 rounded-lg border border-border p-3 sm:col-span-2">
          {flow.map((step, index) => (
            <li key={step} className="flex gap-2 text-xs leading-snug">
              <span className="font-mono tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
