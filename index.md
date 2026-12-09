---
layout: default
title: Crewdeck Editor
---

<h3 align="center">Crewdeck Editor(크루덱): Claude Code와 Codex를 한 화면에서 지휘하는 관제실</h3>
<p align="center"><em>A control room and IDE for vibe coding with Claude Code and Codex — watch, approve, review, redirect.</em></p>
<p align="center">
  <img alt="version 1.12.1" src="https://img.shields.io/badge/version-1.12.1-1b64da">
  <img alt="platform macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-555555">
  <img alt="engines Claude Code + Codex" src="https://img.shields.io/badge/engines-Claude%20Code%20%2B%20Codex-d97757">
  <img alt="daemon Rust" src="https://img.shields.io/badge/daemon-Rust-b7410e">
  <img alt="data local-first" src="https://img.shields.io/badge/data-local--first-2e8b57">
  <img alt="license 미정" src="https://img.shields.io/badge/license-%EB%AF%B8%EC%A0%95-999999">
</p>

<p align="center">
  <a href="#빠른-시작">빠른 시작</a> ·
  <a href="#사용-설명">사용 설명</a> ·
  <a href="#데이터와-보안">데이터와 보안</a> ·
  <a href="#자주-묻는-질문">FAQ</a> ·
  <a href="releases/">릴리즈 노트</a>
</p>
<p align="center"><b>macOS · Windows 데스크톱 앱, Linux 서버 + 웹 UI</b> → <a href="#1-설치-파일-받기">설치 파일 받기</a></p>

<p align="center">
  <a href="media/crewdeck-demo.mp4"><img src="media/crewdeck-demo.gif" alt="Crewdeck Editor 동작 화면: 관제실 그래프, 대화 안의 실행 허가, 후속 지시, 보드, 코드 편집기, 밝은 테마" width="900"></a>
</p>
<p align="center"><sub>관제실 그래프 → 대화 안에서 실행 허가 → 후속 지시 → 보드 → 코드 → 밝은 테마 (가짜 엔진으로 녹화, 약 40초) · <a href="media/crewdeck-demo.mp4">고화질 영상(mp4)</a></sub></p>

---

## Crewdeck Editor는 무엇인가요?

주로 보는 것이 코드가 아니라 **에이전트**인 바이브코딩용 관제실 겸 IDE입니다. 지금 무엇을 하고 있는지, 누가 누구를 불렀는지, 무엇을 승인해야 하는지를 한눈에 보고, 대화 안에서 승인하고 답하고, 바뀐 코드를 리뷰해 다시 지시합니다. 엔진·파일·git·터미널은 이 장비의 daemon(Rust 단일 실행 파일)이 맡고, 화면은 데스크톱 앱(macOS·Windows)이나 브라우저·iPad로 봅니다.

### 1. 관제실 — 에이전트가 지금 무엇을 하는지 그래프로

메인 에이전트와 서브에이전트를 그래프로 그리고, 노드마다 지금 쓰는 도구와 이유를 보여 줍니다. 창은 개수 제한 없이 나눌 수 있고, 세션마다 context 사용량과 압축, 타임라인·작업보드 패널을 함께 봅니다. 오른쪽 패널은 「자세히 · 대화 · 코드 리뷰 · 아티팩트」 탭이고, 그래프 카드 크기는 80–160%로 바꿀 수 있습니다. 모든 옆 패널은 경계를 끌어 원하는 만큼 넓힙니다. 에이전트끼리 주고받은 메시지는 그래프의 「전달」 선으로 보입니다.

### 2. Claude Code + Codex를 한곳에서 — 같은 목록, 같은 화면

Claude Code CLI(stream-json)와 Codex app-server를 같은 세션 목록과 같은 화면으로 다룹니다. 같은 일을 두 엔진에 맡긴 뒤 hunk 단위로 섞는 **비교**도 있습니다. 세션 목록은 작업·폴더·출처·날짜로 묶어 보고, 다 쓴 세션은 보관함에서 골라 지웁니다(백업 뒤 삭제).

터미널 `claude`, Claude Desktop, Codex처럼 **바깥에서 시작한 세션**도 가져와(adopt) 관제실에서 이어서 지시하고, 그 앱에서 나눈 이전 대화도 대화 화면에서 읽습니다. 설정에서 「외부 Claude 세션 상태 받기」를 켜면 바깥 세션이 권한·질문 답을 기다리는지 「당신 차례」에 함께 모입니다.

### 3. 대화 안에서 승인과 질문 — 멈춘 곳을 놓치지 않게

실행 허가·가드 차단·엔진의 선택지 질문이 대화 안에 버튼으로 나옵니다. 위험한 명령은 「당신 차례」로 모여 사람이 답할 때까지 기다립니다.

### 4. 🌿 worktree — 메인끼리 같은 폴더를 덮어쓰지 않게

입력창의 🌿 worktree를 켜고 보내면 새 메인이 저장소 옆 폴더의 새 브랜치(예: `wt/1208-read-readme-md`)에서 일합니다. 여러 메인을 같은 저장소에 동시에 맡겨도 서로의 파일을 건드리지 않고, 다 쓴 worktree는 흐름 화면에서 지웁니다(브랜치는 남음).

### 5. 코드 리뷰 — 줄 단위 의견을 그대로 세션에

세션이 바꾼 코드에 줄 단위 의견을 달아 그 세션에 보내고, 고른 엔진(Claude/Codex)의 AI 리뷰를 초안으로 가져옵니다. 관제실 오른쪽 「코드 리뷰」 탭에서 바로 리뷰하고, 「크게 보기 ↗」로 넓은 화면에서 이어 갑니다. 작업 폴더 아래 **여러 git 저장소**, ssh로 연결한 **원격 장비**의 세션도 리뷰합니다.

### 그 밖의 기능

| | |
|---|---|
| ⌨️ **입력창** | 맨 위 「어디서 · 누가」 띠(폴더·작업 대상·worktree·팀, 바꾼 값은 색과 ×), 칩(엔진 · 모델 · 보낼 에이전트 · 권한), 폴더를 고르면 그 폴더의 메인에게 보냄, 파일 첨부, 모델 「이번 작업만」, 턴 중 메시지 대기열, 다시 보내기·고쳐 보내기·되감기. 관제실·흐름·대화가 같은 입력창을 씁니다. |
| 📊 **보드** | 전체 대시보드(작업 중·당신 차례·오늘 끝남·사용량, 진행 중 세션 카드, 겹치는 파일)와 세션 하나의 보드. 「카드 추가」로 hub 카드 28개를 골라 넣음. |
| 🖼️ **아티팩트** | Claude `Artifact` 도구로 올린 페이지와 로컬 HTML을 대화 안 카드와 미리보기 패널로. |
| 📈 **사용량** | 상단 막대에 Claude·Codex 사용량(모델별 주간 한도 포함), 마지막으로 읽은 때와 못 읽은 이유, 「다시 로그인」·「다시 읽기」 안내. |
| 📝 **편집기** | CodeMirror(vim 키), LSP·ctags 정의 이동, 디스크 충돌 병합, 미니맵, git 변경 표시(눌러서 이전·이후 peek, 오른쪽 스크롤 막대 표시), 파일 트리 변경 표시(worktree가 아래에 있는 폴더 포함), 하위 폴더를 작업 공간으로 열기, Markdown 미리보기의 줄 메모(블록 아래 펼치기, 오른쪽 메모 목록). |
| 🖥️ **터미널** | 작업 폴더에서 바로 열기. 원격 장비 세션이면 ssh로 엽니다. 키보드·오른쪽 클릭으로 복사·붙여넣기(Windows·Linux 포함). |
| 📱 **iPad·원격** | 6자리 1회용 코드로 기기를 짝짓고, Tailscale HTTPS로 iPad PWA나 다른 브라우저에서 씁니다. 끊겼다 붙으면 놓친 이벤트를 replay로 받습니다. |
| 💻 **데스크톱 앱** | daemon을 앱 안에서 돌리는 Tauri 앱(macOS·Windows). 트레이, 로그인 시 자동 시작, 한 번만 실행(single instance), Node 불필요. |
| ⚙️ **daemon** | Rust 단일 실행 파일 `crewdeck-server`. 이벤트 저장(SQLite WAL), 재시작 복구, loopback·Tailscale에만 bind. Linux 서버에서도 돕니다. |
| 🧩 **확장** | skills·plugins·MCP 관리(「로그인 필요」 MCP 서버를 앱 안에서 로그인, iPad 포함), 팀·역할, 루틴, min-hub 메뉴 20개. |

---

## 빠른 시작

### 1. 설치 파일 받기

최신 버전은 **v1.12.1**입니다. 바뀐 내용은 [v1.12.1 릴리즈 노트](releases/v1.12.1.md), 예전 버전은 [릴리즈 노트 목록](releases/)에 있습니다. 예전 버전의 설치 파일은 [GitHub Releases](https://github.com/minhyukseol/crewdeck-releases/releases)에서 받습니다.

| OS | 받기 | 형태 | SHA-256 |
|---|---|---|---|
| macOS (Apple Silicon) | [crewdeck_1.12.1_arm64.dmg](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_arm64.dmg) | 데스크톱 앱 | [.sha256](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_arm64.dmg.sha256) |
| Windows (x64) | [crewdeck_1.12.1_x64.exe](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_x64.exe) | 데스크톱 앱 (`/S`로 조용히 설치) | [.sha256](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_x64.exe.sha256) |
| Linux (x86_64) | [crewdeck_1.12.1_x86_64.tar.gz](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_x86_64.tar.gz) | 서버 + 웹 UI (브라우저로 접속) | [.sha256](https://github.com/minhyukseol/crewdeck-releases/releases/download/v1.12.1/crewdeck_1.12.1_x86_64.tar.gz.sha256) |

OS별 설치·실행 방법은 [설치 안내](install.md)에 있습니다.

> **처음 열 때 경고가 나와요:** 설치 파일은 공증·코드 서명을 하지 않아, 브라우저로 받으면 macOS는 「확인되지 않은 개발자」로 막고 Windows는 SmartScreen 경고를 띄웁니다. macOS는 앱을 Applications에 복사한 뒤 `xattr -dr com.apple.quarantine "/Applications/Crewdeck Editor.app"`, Windows는 「추가 정보 › 실행」으로 엽니다. 앱 안 자동 업데이트는 꺼져 있어, 새 버전도 이 페이지에서 받아 덮어써 설치합니다.

### 2. 엔진 준비

Claude Code CLI나 Codex CLI 중 하나 이상을 설치하고 로그인해 둡니다. 둘 다 있으면 같은 화면에서 함께 씁니다.

### 3. 작업 폴더 신뢰하기

처음 실행하면 입력창의 **작업 디렉터리 › 다른 폴더 열기…**(또는 트레이 아이콘 › **폴더 신뢰하기…**)에서 에이전트가 일할 폴더를 고릅니다.
### 4. 지시하고 지켜보기

입력창에 할 일을 쓰고 보내면 관제실 그래프에 에이전트가 나타납니다. 승인이 필요하면 「당신 차례」에 모입니다.

<details>
<summary><b>필요한 것</b></summary>
<br>

| 필요한 것 | 용도 |
|---|---|
| macOS, Windows 또는 Linux | 데스크톱 앱은 macOS·Windows, Linux는 서버 + 웹 UI |
| Claude Code CLI 또는 Codex CLI | 실제 엔진 (하나만 써도 됩니다) |
| git | 저장소 받기, 리뷰·diff |
| (선택) clangd·gopls 등 LSP, universal-ctags, Tailscale | 정의 이동, iPad·다른 기기 |

</details>

---

## 사용 설명


<details>
<summary><b>관제실</b></summary>
<br>

- **그래프**: 메인 에이전트와 서브에이전트, 노드마다 지금 쓰는 도구와 이유.
- **창 분할**: 개수 제한 없이 세션을 나란히 봅니다.
- **타임라인·작업보드**: 에이전트별 진행과 할 일 목록.
- **오른쪽 패널**: 「자세히」(질문과 마지막 답변), 「대화」(최신 답변부터), 「코드 리뷰」, 「아티팩트」 탭.
- **카드 크기**: 툴바의 「카드 − 100% +」로 80–160%.
- **바깥 세션**: 터미널·Claude Desktop·Codex에서 시작한 세션을 가져와 같은 그래프로 봅니다.
- **패널 너비**: 사이드바·오른쪽 패널을 끌어 원하는 만큼 넓힙니다(두 번 누르면 기본 너비).

</details>

<details>
<summary><b>대화와 입력창</b></summary>
<br>

- **승인·질문**: 실행 허가, 가드 차단, 선택지 질문이 대화 안에 버튼으로 나옵니다.
- **권한 모드**: 계획만(plan) 모드 포함. 계획 승인 뒤 실행으로 넘어갑니다.
- **대기열**: 턴이 도는 중에 보낸 메시지는 순서대로 기다립니다.
- **되감기**: 앞선 메시지로 돌아가 파일과 대화를 되돌립니다.
- **어디서 · 누가**: 입력창 맨 위 띠에서 폴더·작업 대상·🌿 worktree·팀을 바로 바꾸고 ×로 되돌립니다.
- **알림**: 「보냈습니다」 같은 알림은 위쪽 가운데에 잠깐 뜹니다.

</details>

<details>
<summary><b>코드 화면</b></summary>
<br>

- **git 변경**: 줄 번호 옆 색 표시와 오른쪽 스크롤 막대 표시. 표시를 누르면 이전·이후 줄이 열리고 「이 변경 되돌리기」.
- **파일 트리**: 바뀐 파일·폴더에 색과 M·U 글자. 루트가 저장소가 아니고 아래에 worktree·clone만 있어도 표시됩니다.
- **Markdown 메모**: 미리보기 블록의 「+」로 줄에 메모, 개수(▸ N)를 누르면 블록 아래에 펼침, 오른쪽 목록에서 누르면 그 자리로. 메모는 daemon에 저장되어 다른 기기에서도 보입니다.
- **파일 찾기**: 「파일 찾기」(⌘P)는 파일 이름으로, 「검색」 탭은 내용으로 찾습니다. 하위 worktree 안 파일도 찾습니다.

</details>

<details>
<summary><b>코드 리뷰</b></summary>
<br>

- **줄 단위 의견**: 바뀐 줄에 의견을 달아 그 세션에 한 번에 보냅니다.
- **AI 리뷰 초안**: 고른 엔진(Claude/Codex)이 쓴 리뷰를 초안으로 가져와 고쳐 보냅니다. 엔진마다 리뷰 세션을 따로 둡니다.
- **관제실 안에서**: 오른쪽 패널 「코드 리뷰」 탭, 「크게 보기 ↗」로 `#/review`.
- **여러 저장소**: 작업 폴더 아래 git 저장소를 골라 diff를 봅니다. 원격 장비도 같습니다.

</details>

<details>
<summary><b>iPad·다른 기기</b></summary>
<br>

- **짝 맺기**: 6자리 1회용 코드로 기기를 등록합니다.
- **접속**: Tailscale HTTPS로 iPad PWA나 다른 브라우저에서 씁니다.
- **이어 받기**: 끊겼다 다시 붙으면 놓친 이벤트를 replay로 받습니다.

</details>

---

## 데이터와 보안

- **로컬 우선**: 세션·이벤트·설정은 이 장비의 데이터 폴더(`~/.crewdeck`, Windows는 `%LOCALAPPDATA%\Crewdeck`)에만 저장합니다.
- **bind 범위**: daemon은 loopback과 Tailscale 주소에만 bind합니다.
- **기기 인증**: 새 기기는 1회용 코드로 짝을 맺어야 접속할 수 있습니다.
- **엔진 권한**: 위험한 명령은 가드가 막고 사람의 승인을 기다립니다.

md에 있습니다.

---

## 자주 묻는 질문

<details>
<summary><b>Claude Code와 Codex 둘 다 있어야 하나요?</b></summary>
<br>

아니요. 하나만 있어도 됩니다. 둘 다 있으면 같은 세션 목록에서 함께 쓰고, 비교 기능으로 같은 일을 두 엔진에 맡길 수 있습니다.

</details>

<details>
<summary><b>앱 창을 닫으면 어떻게 되나요?</b></summary>
<br>

- **macOS**: 앱과 daemon은 메뉴 막대(트레이)에 남습니다. 끝내려면 Cmd+Q나 트레이 › 종료.
- **Windows**: 창을 닫으면 앱과 daemon이 함께 끝납니다.
- **Linux 서버**: 데스크톱 앱이 아니라 서비스라 브라우저 탭을 닫아도 계속 돕니다.

</details>

<details>
<summary><b>사용량 없이 둘러볼 수 있나요?</b></summary>
<br>

`CREWDECK_FAKE_ENGINES=1`로 daemon을 띄우면 가짜 엔진이 대답합니다(서버 + 웹 UI 방식).

</details>

<details>
<summary><b>원격 장비(ssh)에서 도는 세션도 다룰 수 있나요?</b></summary>
<br>

네. ssh로 연결한 장비의 세션을 같은 화면에서 보고, 터미널은 ssh로 열리며, 코드 리뷰도 됩니다.

</details>

---

## 버전

[Semantic Versioning 2.0.0](https://semver.org/lang/ko/)을 따릅니다. 호환되지 않는 변경(프로토콜·데이터 형식)은 MAJOR, 새 기능은 MINOR, 버그 수정은 PATCH입니다. 버전마다 바뀐 내용은 [릴리즈 노트](releases/)에 있습니다. release마다 main에 annotated tag `vX.Y.Z`를 걸고 GitHub Release(릴리즈 노트 + 설치 파일 asset)를 만듭니다.절차는 AGENTS.
## 라이선스

아직 정하지 않았습니다.

---

<p align="center">
  <sub>에이전트를 지켜보고, 승인하고, 리뷰하고, 다시 지시합니다.</sub>
</p>
