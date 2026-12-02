/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/base-path";
import styles from "./medical-showcase.module.css";

export function MedicalShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={`${styles.showcase} ${compact ? styles.compact : ""}`}>
      {!compact && (
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Hi-MediLens</span>
          <span className={styles.description}>의료광고 모니터링 대시보드</span>
        </div>
      )}
      <div className={styles.browser}>
        <div className={styles.toolbar} aria-hidden="true">
          <span className={styles.dots}><i /><i /><i /></span>
          <span>Hi-MediLens</span>
          <span className={styles.toolbarLabel}>Dashboard</span>
        </div>
        <img
          className={styles.screen}
          src={asset("/projects/medical-monitoring/dashboard.png")}
          alt="Hi-MediLens 실제 메인 화면. 모니터링 영상 수·위험 영상 수, 기간별 트렌드, 주요 질병·치료법과 위험 병원을 확인하는 대시보드"
          width={512}
          height={257}
        />
      </div>
      {!compact && (
        <figcaption className={styles.caption}>
          <span>병원별 모니터링</span>
          <span>의료 키워드 트렌드</span>
          <span>위험 영상 탐색</span>
        </figcaption>
      )}
    </figure>
  );
}
