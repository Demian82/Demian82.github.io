---
title: Research Notes & Blog Setup (with LaTeX Math)
summary: 개인 웹사이트(demian82.github.io)의 논문 정리·공부 기록 작성 방식 및 LaTeX 수식·코드 렌더링 테스트.
date: 2026-12-23
category: Study
tags:
  - workflow
  - multi-agent
  - latex
---

이 공간은 계명대학교 **SCALE Lab**에서 공부하고 있는 **Multi-Agent Systems**, **Open Agent Systems**, **Reinforcement Learning** 관련 논문 리뷰와 개발 메모를 Git 저장소처럼 관리하기 위해 만들었습니다.

## 새 노트 작성 방법

`src/content/notes/` 폴더에 Markdown(`.md`) 파일을 추가하고 상단에 간단한 Frontmatter만 적으면 자동으로 `/notes/` 목록과 상세 페이지가 생성됩니다.

```yaml
---
title: "논문 제목 또는 공부 주제"
summary: "한 줄 핵심 요약"
date: 2026-12-23
category: Paper Note   # Paper Note | Study | Engineering
tags: [multi-agent, rl]
---
```

## LaTeX 수식 렌더링 확인

Obsidian에서 정리한 논문 노트의 인라인 수식($\pi_\theta(a \mid s)$)과 블록 수식(`$$...$$`)을 그대로 붙여 넣어도 KaTeX로 렌더링됩니다.

예를 들어 Dec-POMDP 기반 다중 에이전트 정책이나 GRPO 계열의 그룹 상대 어드밴티지(Group Relative Advantage) 수식은 다음과 같이 표시됩니다:

$$
\hat{A}_{i,t} = \frac{r_i - \mathrm{mean}(\{r_1, \dots, r_G\})}{\mathrm{std}(\{r_1, \dots, r_G\}) + \epsilon}
$$

## 앞으로 채워 나갈 내용

- Open Multi-Agent Systems & Cooperation 관련 논문 요약
- LLM / Agent 강화학습 정책 최적화(GRPO, DAPO, RAGEN 등) 비교 정리
- 개인 개발 도구 및 시스템 트러블슈팅 메모
