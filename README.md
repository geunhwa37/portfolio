# 이근화 포트폴리오

https://geunhwa37.github.io/portfolio/

[magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) 템플릿(MIT)을 바탕으로 만든 개인 포트폴리오입니다.
Next.js 16, Tailwind CSS 4를 사용하며 정적 파일로 내보내 GitHub Pages에 배포합니다.

## 실행

```bash
npx pnpm@10 install
```

```bash
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내용 고치기

화면에 보이는 내용은 모두 `src/data/resume.tsx` 한 파일에 있습니다.

| 고칠 것 | 위치 |
| --- | --- |
| 이름, 소개, 기술, 학력, 연락처 | `DATA` |
| 프로젝트 개요 · 사용 기술 · 수행 역할 · 문제 해결 사례 | `projects`의 각 항목과 `brief` |
| 프로젝트 이미지 | `public/projects/<프로젝트>/` |

- 프로필 사진: `public/`에 사진을 넣고 `avatarUrl`에 경로(예: `/me.jpg`)를 적습니다. 비워 두면 이니셜이 보입니다.
- PDF: `/print` 페이지를 열고 Ctrl+P → "PDF로 저장"을 누릅니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해 GitHub Pages에 올립니다.
저장소 Settings → Pages → Source가 "GitHub Actions"로 설정되어 있어야 합니다.
