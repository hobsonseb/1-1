# JINI — Creative Portfolio

다양한 아이디어를 기획하고 콘텐츠와 웹 서비스로 구현하는 역량을 탐구하는 지니의 반응형 포트폴리오입니다. 영상 스타일 탐색 기능(Creative Lab), 작업 과정 소개(Creative Process), 현재 포트폴리오의 GitHub 저장소(About This Website)를 제공합니다. 외부 라이브러리 없이 HTML, CSS, JavaScript로 구현했습니다.

## 저장소 및 배포

- GitHub 저장소: https://github.com/hobsonseb/1-1
- GitHub Pages 배포 URL: https://hobsonseb.github.io/1-1/
- 배포 상태: 2026-12-26 GitHub Pages 배포 완료 및 실제 접속 확인.
- GitHub 사용자 이름: `hobsonseb`

## 사용 기술

- HTML5: header, nav, main, section, article, footer 등 시맨틱 태그
- CSS3: 변수, Flexbox 및 반응형 Grid, 미디어 쿼리, transition
- JavaScript(ES6+): DOM, 이벤트, 화살표 함수, 구조분해 할당, 템플릿 리터럴, map/filter/forEach, fetch, async/await
- GitHub REST API, localStorage, Intersection Observer

## 프로젝트 구조

```
1-1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── profile.png
│   └── style-moodboard.png
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   ├── dark-mode.png
│   ├── creative-lab.png
│   └── process.png
└── README.md
```

## 실행 방법

1. VS Code에서 프로젝트 폴더를 엽니다.
2. Extensions 메뉴에서 Live Server 확장 프로그램을 설치합니다.
3. `index.html`을 우클릭하고 Open with Live Server를 선택합니다.
4. 브라우저에서 웹페이지가 열리는 것을 확인합니다.

외부 라이브러리 설치나 API 토큰은 필요하지 않습니다.

## 주요 기능 및 기준값

| 기능 | 설명 |
| --- | --- |
| 반응형 레이아웃 | 모바일 우선, 768px 태블릿, 1024px 데스크톱 |
| 햄버거 메뉴 | 클릭 시 active 클래스 토글, 링크 선택 및 Escape 키로 닫기 |
| 부드러운 스크롤 | CSS scroll-behavior |
| 스크롤 탑 버튼 | 스크롤 300px 이상일 때 표시 |
| 헤더 스타일 | 스크롤 60px 이상일 때 scrolled 클래스 적용 |
| 다크 모드 | data-theme 속성과 CSS 변수 전환, localStorage에 저장 |
| 스크롤 애니메이션 | Intersection Observer threshold: 0.2 |
| GitHub API | 로딩, 성공, 오류(403/429 포함), 빈 상태와 재시도; 관련 저장소(1-1)만 표시 |
| 폼 유효성 | 필수 입력·이메일 형식 검사, 필드별 에러·성공 메시지 |
| 저장소 필터 및 언어 필터 | array.filter()로 포트폴리오 저장소만 표시; 표시 언어가 2종 이상일 때만 언어 선택 버튼 노출 |
| 타이핑 효과(보너스) | Hero 문장 한 글자씩 표시 |
| 시스템 테마(보너스) | 저장된 설정이 없으면 prefers-color-scheme 감지 |
| Creative Lab(추가) | 영상 스타일 4종 중 선택 시 이미지, 분위기, 색감, 추천 연출을 표시 |
| Creative Process(추가) | 아이디어 발굴 → 기획 → 콘텐츠 제작 → 서비스 구현 과정 소개 |

## 상태 관리 흐름

| 이벤트 | 상태 | UI 렌더링 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | theme 값을 light/dark로 변경 | data-theme, 테마 버튼, 전체 CSS 색상 변경 |
| 페이지 로드 / 재시도 | projectState.status 변경 | 로딩 / 목록 / 오류 / 빈 상태 렌더링 |
| 폼 입력 / 제출 | formState 각 입력 오류 갱신 | 필드 오류 문구, 클래스, 성공 메시지 갱신 |
| 언어 필터 클릭(표시 언어가 2종 이상일 때) | projectState.language 변경 | 필터 버튼 및 해당 언어 카드 목록 변경 |
| 영상 스타일 선택 | selectedStyle 변경 | 선택 버튼, 미리보기, 상세 문구 갱신 |

## API 및 폼 안내

- 엔드포인트: `https://api.github.com/users/hobsonseb/repos?per_page=100&sort=updated`
- 공개 저장소를 최대 100개까지 한 번에 불러온 뒤, 필터링을 통해 현재 웹사이트용 저장소 `1-1`만 화면에 표시합니다. 다른 저장소는 삭제하지 않고 목록에서 제외합니다. 100개 이상이면 페이지네이션 추가가 필요합니다.
- 인증 없는 GitHub REST API는 일반적으로 시간당 60회 요청 제한이 있습니다. 네트워크 오류와 HTTP 403/429를 에러 UI로 처리합니다.
- 문의 폼은 유효성을 검사한 뒤 제출 성공 메시지를 표시하는 데모 기능입니다. 실제 이메일 전송은 하지 않습니다.
- 프로필 이미지는 얼굴 사진 대신 기존 AI 창작 이미지를 사용했습니다. Creative Lab의 4가지 스타일 이미지는 새로 생성한 원본 AI 무드보드로, CSS를 이용해 각 영역을 표시합니다. 스타일 추천은 미리 정의한 설명을 보여주는 프런트엔드 기능입니다(실제 영상 생성 API는 사용하지 않습니다).
- 소셜 링크는 제공된 GitHub 계정의 프로필 및 현재 웹사이트 저장소으로 연결합니다.

## 스크린샷 (저장소 업로드 대기 중)

### 데스크톱

![데스크톱 라이트 모드](screenshots/desktop.png)

### 모바일

![모바일 반응형 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark-mode.png)

### Creative Lab

![영상 스타일 탐색 화면](screenshots/creative-lab.png)

### Creative Process

![아이디어 발굴부터 서비스 구현까지](screenshots/process.png)

## 참고 문서

- [GitHub REST API: List repositories for a user](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
- [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [MDN: Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)

## 로컬 테스트 결과 (2026-12-26)

Chromium에서 아래 항목을 실제로 실행해 확인했습니다. GitHub API는 실제 공개 저장소 목록을 가져와 현재 웹사이트용 저장소 1개만 표시하며, 403 오류 및 빈 데이터는 테스트용 응답으로 별도 검증했습니다.

- 데스크톱(1440px), 태블릿(768px), 모바일(390px) 가로 넘침 없음
- 햄버거 메뉴 열기/닫기 및 메뉴 링크 이동
- 저장소 필터 적용: 현재 웹사이트용 저장소 1개만 표시하고, 다른 공개 저장소는 모두 제외
- 헤더 스타일 변경(60px), 상단 이동 버튼(300px)
- 다크 모드 전환 및 새로고침 후 유지, 시스템 테마 감지
- 필수값, 이메일 유효성 검사, 유효한 내용의 성공 메시지 표시
- GitHub API 실제 요청 성공, 로딩/403 오류/재시도/빈 데이터 및 관련 없는 저장소만 응답한 경우의 빈 상태
- 스크롤 등장 애니메이션 및 타이핑 효과
- Creative Lab 4개 스타일 선택 및 이미지·상세 정보 전환
- 일반 테스트 과정에서 처리되지 않은 JavaScript 예외 없음

스크린샷은 실제 GitHub API 응답을 표시한 로컬 Chromium 화면입니다. VS Code Live Server 자체는 별도로 검증하지 않았습니다. 배포 후 사이트에서는 이미지 로딩, GitHub API, 다크 모드, 영상 스타일 전환, 문의 폼 검증을 실제로 확인했습니다.

## GitHub Pages 배포 방법

1. 압축을 풀고 `mission-1-1` 폴더 안의 파일과 하위 폴더를 기존 GitHub 저장소의 `main` 브랜치 루트에 업로드하고 커밋합니다. 기존 `.gitignore`는 삭제하지 않습니다.
2. 저장소 **Settings → Pages → Build and deployment → Source**에서 **Deploy from a branch**를 선택합니다.
3. 브랜치 **main**, 폴더 **/(root)**를 선택하고 **Save**를 누릅니다.
4. Pages 배포가 완료되면 실제 사이트 URL에 접속하여 레이아웃, 메뉴, 테마, API 및 폼 기능을 다시 검사합니다.
5. 배포가 확인되면 README의 배포 상태를 완료로 변경합니다.
