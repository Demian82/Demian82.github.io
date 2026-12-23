---
title: flowscope
summary: Code structure, call and data-flow graph explorer with live execution tracing, sandboxed runs, virtual flow propagation, and local CLI AI Q&A.
visibility: private
status: Active Development
date: 2026-12-16
stack:
  - Python
  - Jedi
  - WebView2
  - Graph Visualization
featured: true
order: 1
---

> **Note**: 현재 저장소는 Private으로 유지 중이며, 아키텍처와 핵심 기능 개요만 정리해 두었습니다.

## Overview

**flowscope**는 코드 구조, 함수의 입출력·호출 관계, 변수의 데이터 흐름을 **인터랙티브 그래프 노드**로 시각화하는 코드 탐색기입니다.
정적 분석만으로 파악하기 어려운 런타임 동작을 보완하기 위해 세 가지 실행·추적 모드를 하나의 그래프 위에 겹쳐 비교할 수 있도록 설계했습니다.

## Graph Layers

| Layer | Description |
| :--- | :--- |
| **Structure** | 모듈 › 클래스 › 함수 계층, `import` 의존성, 클래스 상속 관계 |
| **Call Graph** | 함수 호출 관계 (`self`/`super`/생성자/지역 타입 추적 + Jedi 보완) |
| **Data Flow** | 변수·매개변수·반환값·속성(`self.x`) 간 값 이동 및 호출 위치(call-site) 연결 |

## Execution & Analysis Modes

1. **`trace` (실행 추적)**: 실제 프로그램을 실행해 지나간 호출 경로, 인자·반환값, 예외를 기록합니다. (Python 3.12+에서는 `sys.monitoring` 기반 저오버헤드 추적 지원)
2. **`propagate` (가상 흐름 전파)**: 코드를 실행하지 않고 선택한 값이 정방향으로 도달 가능한 지점과 역방향 출처, 통과하는 분기 조건을 계산합니다.
3. **`sandbox` (함수 샌드박스)**: 특정 함수 하나에 임시 입력을 넣어 줄 단위 변수 변화를 확인합니다. 파일 쓰기·서브프로세스·네트워크 접근은 기본 차단합니다.

## Extensibility & Desktop App

- **Plugin Protocol**: Python 분석기가 내장되어 있으며, 공통 그래프 스키마를 출력하는 외부 플러그인으로 다른 언어 확장이 가능합니다.
- **Windows Desktop App**: WebView2 기반 실행 앱으로 패키징되어 명령줄 없이 폴더 선택 → 그래프 탐색 → 로컬 CLI AI(`Claude`, `Codex`, `Antigravity`, `Gemini CLI`) 연동 코드 Q&A를 지원합니다.
