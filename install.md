---
layout: default
title: 설치 안내 · Crewdeck Editor
---

[← 처음으로](./) · [릴리즈 노트](releases/)

# 설치 안내

| 파일 | 형태 |
|---|---|
| `crewdeck_<버전>_x64.exe` | Windows 데스크톱 앱 설치 파일 (NSIS, 현재 사용자) |
| `crewdeck_<버전>_arm64.dmg` | macOS 데스크톱 앱 (macOS 11 이상, Apple Silicon) |
| `crewdeck_<버전>_x86_64.tar.gz` | Linux 서버 + 웹 UI. 브라우저로 접속 |

아래 예시의 `1.12.1`은 받은 버전으로 바꿉니다.

## 받기

[처음 화면](./#1-설치-파일-받기)에서 OS에 맞는 파일과 `.sha256`을 받습니다. 브라우저로 받은 파일은 공증·코드 서명이 없어 처음 열 때 경고가 나옵니다.

- macOS에서 막히면 앱을 Applications에 복사한 뒤 `xattr -dr com.apple.quarantine "/Applications/Crewdeck Editor.app"`.
- Windows SmartScreen은 「추가 정보 › 실행」으로 엽니다.

먼저 확인합니다(선택).

```bash
sha256sum -c crewdeck_1.12.1_x86_64.tar.gz.sha256      # macOS: shasum -a 256 -c …
```

```powershell
Get-FileHash .\crewdeck_1.12.1_x64.exe -Algorithm SHA256    # .sha256 파일의 값과 비교
```

## Windows

파일을 실행합니다. 조용히 설치하려면 PowerShell에서:

```powershell
Start-Process .\crewdeck_1.12.1_x64.exe -ArgumentList '/S' -Wait
```

- 설치 위치는 `%LOCALAPPDATA%\Crewdeck Editor`(관리자 권한 불필요), 데이터는 `%LOCALAPPDATA%\Crewdeck`입니다.
- WebView2가 없으면 설치 파일이 내려받아 설치합니다(Windows 11은 기본으로 있음).
- 새 버전도 같은 방법으로 덮어써 설치합니다. 실행 중인 앱은 먼저 끕니다(트레이 › Crewdeck Editor 종료). 데이터와 설정은 그대로 남습니다.
- 지우기: 설정 › 앱 › Crewdeck Editor › 제거. 데이터 폴더는 따로 지웁니다.

## macOS

dmg를 열고 `Crewdeck Editor`를 Applications로 끌어 놓습니다. 데이터는 `~/.crewdeck`입니다.

- 새 버전으로 바꿀 때는 앱을 끝내고(Cmd+Q) 예전 `.app`을 먼저 지운 뒤 복사합니다. 있는 bundle 위에 덮어쓰면 예전 파일이 남아 `codesign --verify --deep --strict`가 실패합니다.

## Linux (서버 + 웹 UI)

Linux는 데스크톱 앱이 아니라 서버입니다. `crewdeck-server` 하나가 웹 UI와 daemon을 함께 서비스하고, 내 PC의 브라우저로 접속합니다. 서버에는 Rust·cargo·Node가 없어도 됩니다. **일반 계정에서** 설치·실행합니다(root로는 시작을 거부합니다: `refusing to run as root`).

### 1. 풀기

```bash
mkdir -p ~/.local/share/crewdeck-server
tar -xzf crewdeck_1.12.1_x86_64.tar.gz -C ~/.local/share/crewdeck-server
ldd ~/.local/share/crewdeck-server/crewdeck-server-1.12.1/bin/crewdeck-server | grep 'not found' || echo OK
```

`OK`가 나오면 이 서버에서 실행할 수 있습니다(glibc 2.28 이상: RHEL·Rocky·Alma 8, 9 등).

- 패키지 안: `bin/crewdeck-server`, `web/`(웹 UI), `server/`(`install-linux.sh`, `uninstall-linux.sh`, `systemd/`, README), `README.md`, `VERSION`.
- 엔진도 이 서버에 있어야 합니다(쓰는 것만): `claude --version`, `codex --version`. 없으면 `npm config set prefix ~/.local && npm install -g @anthropic-ai/claude-code @openai/codex`.

### 2-A. 바로 실행 (가장 간단)

```bash
cd ~/.local/share/crewdeck-server/crewdeck-server-1.12.1
CREWDECK_PORT=7341 CREWDECK_WEB_ROOT=$PWD/web CREWDECK_WORKSPACES=$HOME/work/proj-a ./bin/crewdeck-server
```

| 변수 | 뜻 / 빠뜨리면 |
|---|---|
| `CREWDECK_WEB_ROOT=$PWD/web` | 웹 UI 폴더. 빠뜨리면 서버는 뜨지만 브라우저에 화면이 나오지 않습니다(404) |
| `CREWDECK_WORKSPACES=…` | 세션이 작업할 수 있는 폴더(신뢰한 폴더, `:`로 여러 개). 빠뜨리면 실행한 현재 폴더만 됩니다. **홈 전체(`$HOME`)는 피하고 프로젝트 폴더만** 줍니다(아래 「작업 폴더」) |
| `CREWDECK_PORT=7341` | 포트. 기본 7340은 Windows·Mac의 Crewdeck 앱도 써서, 그 PC에서 SSH 터널을 같은 번호로 열 수 없습니다 |

- 첫 줄(stdout)에 `{"ready":true,…,"port":7341}`, 이어서 stderr에 `crewdeck: pair a browser: http://127.0.0.1:7341/#/pair?code=NNNNNN`이 나옵니다(코드는 5분, 한 번만).
- 터미널을 닫거나 SSH가 끊기면 서버도 멈춥니다. 계속 띄워 두려면 `tmux`·`screen` 안에서 실행하거나 2-B로 등록합니다.
- 멈출 때는 `Ctrl+C`(이벤트를 저장하고 엔진 프로세스를 정리한 뒤 끝남). `kill -9`는 피합니다.
- 데이터는 `~/.crewdeck`에 쌓이고, 새 버전으로 실행해도 이어집니다.

### 2-B. 서비스로 등록 (로그아웃·재부팅해도 계속)

```bash
ln -sfn crewdeck-server-1.12.1 ~/.local/share/crewdeck-server/current
~/.local/share/crewdeck-server/current/server/install-linux.sh --port 7341 --workspaces "$HOME/work/proj-a:$HOME/work/proj-b"
loginctl enable-linger "$USER"                           # 한 번
journalctl --user -u crewdeck-server | grep 'pair a browser' | tail -1     # 연결 코드
```

- `install-linux.sh`는 패키지 안에서 실행하면 옆의 `bin/`과 `web/`을 씁니다. 옵션은 `--help`와 패키지 안의 `server/README.md`.
- 상태 `systemctl --user status crewdeck-server`, 로그 `journalctl --user -u crewdeck-server -f`.
- 업데이트: 새 버전을 풀고 `ln -sfn crewdeck-server-<새 버전> ~/.local/share/crewdeck-server/current` 뒤 `systemctl --user restart crewdeck-server`.
- 지우기: `~/.local/share/crewdeck-server/current/server/uninstall-linux.sh`.

### 작업 폴더 (`CREWDECK_WORKSPACES`)는 좁게

서버는 작업 폴더 아래를 통째로 감시합니다(inotify). 세션이나 다른 프로그램이 파일을 바꾸면 화면에 바로 반영하기 위해서입니다. 그래서 홈 전체를 주면:

- 열 수 없는 폴더(예: 컨테이너 도구의 마운트 지점)마다 `watch error … Permission denied (os error 13)` 경고가 납니다. 그 폴더만 건너뛰므로 서버는 계속 동작합니다.
- 폴더마다 감시 슬롯을 하나씩 써서 `fs.inotify.max_user_watches` 한도에 걸릴 수 있습니다. 그러면 같은 계정의 IDE, `tail -f` 같은 다른 프로그램도 감시를 못 하게 됩니다. 빌드·컨테이너 작업 때 이벤트가 쏟아져 CPU도 씁니다.
- 작업 폴더는 세션(Claude·Codex)과 브라우저가 파일을 읽고 쓸 수 있는 범위입니다. 홈 전체면 `~/.ssh` 같은 것도 들어갑니다.

실제 프로젝트 폴더만 `:`로 이어 줍니다(`$HOME/work/proj-a:$HOME/work/proj-b`). 꼭 넓게 써야 하면 `CREWDECK_WATCH=0`으로 감시를 끌 수 있지만, 다른 곳에서 바뀐 파일이 화면에 자동으로 반영되지 않습니다.

### 3-A. 내 PC에서 접속: SSH 터널 (기본, 가장 안전)

서버는 보안 때문에 기본으로 `127.0.0.1`에만 listen합니다. 내 PC에서 SSH 터널을 열어 둡니다(창을 닫지 않음).

```powershell
ssh -N -L 7341:127.0.0.1:7341 <계정>@<서버>
```

그다음 브라우저로 서버가 출력한 `http://127.0.0.1:7341/#/pair?code=NNNNNN`을 엽니다. 연결되면 설정 › 계정에서 Claude·Codex에 로그인합니다.

- 터널의 내 PC 쪽 포트와 서버 포트를 **같은 번호**로 맞춥니다. 서버는 자기 주소·포트와 같은 브라우저 Origin만 받습니다.
- 한 서버를 여럿이 쓰면 사람마다 자기 계정으로 띄우고 포트를 나눕니다(7341, 7342 …).

### 3-B. 사내망 IP로 바로 접속 (0.0.0.0 bind)

SSH 터널 없이 `http://<서버 IP>:7341`로 접속하려면 서버를 모든 주소(`0.0.0.0`)나 사내 IP로 엽니다. 기본으로는 막혀 있어서(시작 거부, exit 78) 두 가지를 더 줍니다.

```bash
cd ~/.local/share/crewdeck-server/crewdeck-server-1.12.1
CREWDECK_HOST=0.0.0.0 CREWDECK_ALLOW_PUBLIC_BIND=1 \
CREWDECK_ORIGINS=http://<서버 IP>:7341,http://<서버 이름>:7341 \
CREWDECK_PORT=7341 CREWDECK_WEB_ROOT=$PWD/web CREWDECK_WORKSPACES=$HOME/work/proj-a \
./bin/crewdeck-server
```

| 변수 | 이유 |
|---|---|
| `CREWDECK_HOST=0.0.0.0` | 모든 네트워크 인터페이스에서 받음. 사내 IP 하나만 주면 Docker bridge·VPN 같은 다른 인터페이스에는 열리지 않아 더 좁습니다 |
| `CREWDECK_ALLOW_PUBLIC_BIND=1` | loopback·Tailscale이 아닌 주소를 허용. 시작할 때 경고 한 줄이 나옵니다 |
| `CREWDECK_ORIGINS=…` | **없으면 브라우저 연결이 거부됩니다.** 서버는 자기 주소와 같은 Origin만 받는데, `0.0.0.0`으로 띄우면 브라우저가 보내는 실제 주소를 모릅니다. 브라우저 주소창에 칠 주소를 그대로(`http://`, 포트까지) 넣고, 호스트 이름으로도 접속하면 `,`로 함께 넣습니다 |

- 출력되는 pair 주소가 서버 이름으로 나오는데 PC가 그 이름을 모르면 **호스트 부분만 IP로 바꿔** 엽니다(`http://<서버 IP>:7341/#/pair?code=NNNNNN`). 연결된 뒤에는 `http://<서버 IP>:7341`만 열면 됩니다.
- 접속이 안 되면 서버 방화벽을 봅니다(`sudo firewall-cmd --list-ports`). 팀 대역에만 엽니다.

  ```bash
  sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<팀 대역>/24 port port=7341 protocol=tcp accept' && sudo firewall-cmd --reload
  ```
- 서비스로 등록할 때: `install-linux.sh --host 0.0.0.0 --port 7341 --origins http://<서버 IP>:7341 --env CREWDECK_ALLOW_PUBLIC_BIND=1 --workspaces "$HOME/work/proj-a"`

알아 둘 점:

- **보안:** 이 서버는 세션, 터미널(shell), 파일 접근을 기기 token 하나로만 보호하고 통신은 TLS 없는 HTTP입니다. 같은 망에서 패킷을 볼 수 있으면 token도 보입니다. 신뢰하는 사내망에서만 쓰고 방화벽으로 대역을 좁힙니다. 처음 연결에는 6자리 코드(5분, 한 번)가 필요해서, 주소만 안다고 바로 들어오지는 못합니다.
- **브라우저 기능 제한:** 브라우저는 `localhost`가 아닌 HTTP 주소를 보안 컨텍스트로 보지 않아, 알림(Web Push), 홈 화면 앱(PWA), 일부 클립보드 기능(터미널 복사 등)이 동작하지 않을 수 있습니다. 3-A의 SSH 터널(`127.0.0.1`)이면 이 제한이 없습니다.
- 여럿이 쓰거나 iPad까지 붙일 계획이면 Tailscale이 낫습니다. Tailscale IP(100.x)는 기본 허용이라 `ALLOW_PUBLIC_BIND` 없이 bind되고, 통신이 암호화됩니다.

### 자주 보는 로그

| 로그 | 뜻 |
|---|---|
| `공개 주소 바인딩 허용됨(CREWDECK_ALLOW_PUBLIC_BIND=1)` | 3-B로 띄웠을 때 나오는 정상 경고 |
| `codex app-server version differs from generated bindings` | 서버의 Codex CLI가 맞춰 둔 버전과 다름. 버전마다 한 번만 나오고 동작에는 지장 없음. 없애려면 `npm install -g @openai/codex` |
| `watch error … Permission denied (os error 13)` | 작업 폴더 안에 열 수 없는 폴더가 있음. 작업 폴더를 좁힘(위 「작업 폴더」) |
| `refusing to run as root` | root로 실행함. 일반 계정에서 실행 |
| `바인딩 거부` (exit 78) | `CREWDECK_HOST`가 loopback·Tailscale이 아닌데 `CREWDECK_ALLOW_PUBLIC_BIND=1`이 없음 |

자세한 내용은 패키지 안의 `README.md`와 `server/README.md`에 있습니다.
