# demian82.github.io

Personal website, CV, project overviews, and research/study notes for **DongHyeon Ro (노동현)** — SCALE Lab, Keimyung University.

Built with **Astro 5** + **KaTeX** (Markdown & LaTeX math support).

## Structure

- `src/data/site.ts` — 이름, 소속, 연구 관심사, 학력, 링크 등 프로필 기본 정보
- `src/content/projects/*.md` — 프로젝트 소개 (Public 코드 링크 또는 Private 프로젝트 개요)
- `src/content/notes/*.md` — 논문 정리, 공부 기록, 개발 메모 (`$...$`, `$$...$$` LaTeX 수식 지원)
- `src/pages/cv.astro` — 웹 CV (브라우저 `Print / Save PDF` 인쇄 최적화 포함)

## Local Preview & Deploy

```bash
# 1) 로컬 미리보기 (http://localhost:4321)
npm run dev

# 2) 프로덕션 빌드 테스트
npm run build

# 3) 빌드 + GitHub Pages (gh-pages 브랜치) 배포
npm run deploy
```

> 소스 코드는 `main` 브랜치에 `git add / commit / push`로 관리하고, 웹사이트 배포는 `npm run deploy` 한 줄로 `gh-pages` 브랜치에 반영됩니다.
