---
title: orca-discord-notify
summary: Orca plugin that sends Discord webhook notifications when AI agents (Claude, Codex, Antigravity, etc.) need input or finish work.
visibility: public
status: Public Repository
date: 2026-12-23
stack:
  - TypeScript
  - Orca Plugin
  - Discord Webhook
  - Node.js
repoUrl: https://github.com/Demian82/orca-discord-notify
featured: true
order: 2
---

## Overview

**orca-discord-notify**는 멀티 에이전트 IDE인 **Orca** 안에서 실행 중인 모든 AI 에이전트(Claude, Codex, Antigravity 등)가 **사용자 입력·확인을 기다리거나 작업을 완료했을 때** Discord 웹훅으로 모바일 푸시 알림을 보내는 플러그인입니다.

에이전트별 개별 훅을 따로 관리하지 않고, Orca의 통합 `agent.status.changed` 이벤트만 구독하도록 설계했습니다.

## Key Features

- **노이즈 필터링**: 짧은 작업(기본 30초 미만), 취소/중단된 작업, 3초 이내 상태 플립, 시작 직후 초기 상태는 알림에서 제외
- **보안 웹훅 저장**: 설정에 입력한 Discord 웹훅 URL은 즉시 플러그인 전용 암호화 저장소(`secrets`)로 이동하고 평문 설정을 비우며, 오류·로그 출력 시 토큰을 자동 마스킹
- **Windows 자리비움(Idle) 감지**: 선택적으로 PC 미사용 시간(분)을 넘겼을 때만 알림 전송 (`GetLastInputInfo`)
- **상태바 토글 및 명령 팔레트**: 알림 켜기/끄기, 테스트 메시지 전송, 저장된 웹훅 삭제 지원
