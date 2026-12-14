# 🍒 쌍둥이 체리 포트폴리오

활발한 모습과 수줍은 모습, 두 가지 성격을 가진 체리 쌍둥이 캐릭터가 저를 소개하는 반응형 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만들었습니다.

- 배포 URL: https://YOUR_GITHUB_ID.github.io/YOUR_REPO_NAME/
- 저장소: https://github.com/YOUR_GITHUB_ID/YOUR_REPO_NAME

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, Media Query, transition, animation)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `async/await`)
- GitHub REST API
- Formspree (문의 폼 이메일 전송)
- GitHub Pages (배포)

## 주요 기능

### 반응형 레이아웃
- 모바일 퍼스트로 작성했고, 브레이크포인트는 **768px(태블릿)**, **1024px(데스크톱)** 입니다.
- 네비게이션은 Flexbox, Projects 카드는 Grid(`auto-fit`, `minmax(250px, 1fr)`)로 구현했습니다.
- 모바일에서는 네비게이션 메뉴가 숨겨지고 햄버거 버튼(☰)이 나타납니다. 768px 이상에서는 버튼이 사라지고 메뉴가 가로로 펼쳐집니다.

### 인터랙션
- **다크 모드**: 토글 버튼으로 전환하며, 선택한 테마를 `localStorage`에 저장해 새로고침 후에도 유지합니다. (보너스) 직접 고른 적이 없으면 시스템 설정을 따릅니다.
- **햄버거 메뉴**: 모바일에서 버튼을 클릭하면 메뉴가 나타나고, 다시 클릭하면 사라집니다. (`classList.toggle('active')`)
- **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동합니다.
- **스크롤 애니메이션**: Intersection Observer로 섹션이 화면에 들어올 때 서서히 나타납니다.
- **네비게이션 스타일 변경**: 스크롤이 60px 이상이면 네비게이션 배경색이 바뀝니다.
- **맨 위로 버튼**: 스크롤이 300px 이상이면 버튼이 나타나고, 클릭하면 맨 위로 부드럽게 이동합니다.
- **폼 유효성 검사**: 이름, 이메일, 메시지 필수 입력과 이메일 형식을 검사하고, 에러 메시지를 입력칸 아래에 표시합니다.
- **폼 실제 전송 (보너스)**: 검사를 통과하면 Formspree로 전송되어 이메일로 전달됩니다. 전송 중에는 버튼이 비활성화되고, 성공/실패 메시지를 표시합니다.
- **타이핑 효과 (보너스)**: Hero 제목이 한 글자씩 나타납니다. 운영체제에서 "동작 줄이기"를 켠 사용자에게는 효과 없이 바로 보여 줍니다.

### 접근성
- 키보드로 이동할 때 포커스 위치가 보이도록 `:focus-visible` 스타일을 적용했습니다.
- 모바일 메뉴는 링크를 누르거나 `Esc` 키를 누르면 닫히고, 버튼의 `aria-expanded`와 `aria-label`이 상태에 맞게 바뀝니다.
- 폼의 에러 메시지는 `aria-describedby`로 입력칸과 연결하고, `aria-invalid`로 오류 상태를 알립니다.
- 운영체제에서 "동작 줄이기"를 켠 사용자에게는 스크롤 애니메이션과 부드러운 스크롤, 타이핑 효과를 적용하지 않습니다.

### GitHub API 연동
- `fetch`와 `async/await`로 저장소 목록을 가져와 카드로 렌더링합니다.
- 4가지 상태를 UI로 표현합니다.
  - 로딩: 스피너와 "로딩 중..."
  - 성공: 저장소 카드 목록
  - 에러: "프로젝트를 불러올 수 없습니다." + 다시 시도 버튼
  - 빈 상태: "표시할 프로젝트가 없습니다."
- (보너스) 언어별 필터: 버튼을 누르면 `array.filter()`로 해당 언어의 저장소만 표시합니다.
- 처음에는 저장소 4개만 표시하고, **더보기** 버튼을 누르면 전체를 보여 줍니다. (`slice`) 다시 누르면 접힙니다.

#### Projects 상태별 화면

| 로딩 | 에러 | 빈 상태 |
|---|---|---|
| ![로딩 상태](images/state-loading.png) | ![에러 상태](images/state-error.png) | ![빈 상태](images/state-empty.png) |

에러 상태는 존재하지 않는 아이디로 요청해서, 빈 상태는 응답 데이터를 빈 배열로 바꿔서 확인했습니다. 로딩 상태는 개발자도구의 네트워크 속도 제한(3G)으로 확인했습니다.

## 기준값

| 동작 | 기준값 | 코드 위치 |
|---|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 | `js/main.js`의 `NAV_SCROLL_LIMIT` |
| 맨 위로 버튼 표시 | 스크롤 **300px** 이상 | `js/main.js`의 `TOP_BTN_LIMIT` |
| 스크롤 등장 애니메이션 | Intersection Observer `threshold` **0.2** | `js/main.js`의 `REVEAL_THRESHOLD` |
| 타이핑 효과 속도 | 한 글자당 **100ms** | `js/main.js`의 `TYPING_SPEED` |

## 보너스 과제 구현 내역

| 보너스 | 구현 여부 | 구현 방식 |
|---|---|---|
| 프로젝트 필터링 | 완료 | `array.filter()`로 언어별 저장소 표시 |
| 타이핑 효과 | 완료 | `setInterval`과 `slice`로 Hero 제목을 한 글자씩 표시 |
| 폼 실제 전송 | 완료 | Formspree에 `fetch`로 POST 전송 |
| 시스템 다크 모드 감지 | 완료 | `prefers-color-scheme`로 시스템 설정 감지 (직접 선택한 값이 우선) |

## 상태 → 렌더링 흐름

이 프로젝트는 "사용자 이벤트 → 상태 변경 → 화면 업데이트" 구조로 동작합니다.

1. **다크 모드**: 토글 클릭 → `data-theme` 값 변경 → CSS 변수가 바뀌어 전체 색상 변경
2. **GitHub API**: 페이지 로드 / 다시 시도 클릭 → `state.status` 변경(loading, success, error) → `render()`가 Projects 영역을 다시 그림
3. **폼 검증**: 입력 / 제출 → 필드별 유효성 결과 → 에러 메시지와 `invalid` 클래스 표시/숨김
4. **언어 필터**: 필터 버튼 클릭 → `state.filter` 변경 → 카드 목록 변경
5. **더보기**: 더보기 버튼 클릭 → `state.showAll` 변경 → 표시 카드 수 변경 (필터를 바꾸면 다시 4개부터)

## 배포

GitHub Pages로 배포했습니다.

- 배포 URL: https://YOUR_GITHUB_ID.github.io/YOUR_REPO_NAME/
- 설정: 저장소 Settings → Pages → Source `Deploy from a branch`, Branch `main` / `/ (root)`

배포된 주소에서 반응형 레이아웃, 인터랙션, GitHub API 연동, 폼 유효성 검사와 전송이 모두 동작하는 것을 확인했습니다.

## 로컬 실행 방법 (개발용)

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/YOUR_GITHUB_ID/YOUR_REPO_NAME.git
   ```
2. VS Code로 폴더를 열고 **Live Server** 확장으로 `index.html`을 실행합니다.

단순히 사이트를 보려면 위의 배포 URL로 접속하면 됩니다.

## 폴더 구조

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── hero-twins.png
│   ├── hero-hwalbal.png
│   ├── about-sujub.png
│   ├── screenshot-*.png
│   └── state-*.png
└── README.md
```

## 과제 목표와 학습 정리

### 1. 시맨틱 태그를 쓰는 이유와 구조 설계 기준
- `header`, `nav`, `main`, `section`, `article`, `footer`처럼 태그 이름이 곧 영역의 역할을 알려 줍니다.
- 스크린리더 같은 보조 기술과 검색엔진이 페이지 구조를 이해하기 쉽고, 코드를 읽는 사람도 어디가 무엇인지 알기 쉽습니다.
- 설계 기준: 페이지를 "상단 메뉴 / 본문 / 하단"으로 나누고, 본문은 내용 주제별로 `section`(Hero, About, Skills, Projects, Contact)으로 나눴습니다. 활발이, 수줍이 소개와 저장소 카드는 그 자체로 독립된 내용이라 `article`을 썼습니다.

### 2. Flexbox와 Grid의 차이와 선택 기준
- **Flexbox**는 한 방향(한 줄 또는 한 열) 정렬에 적합합니다. 이 프로젝트에서는 네비게이션(로고 왼쪽, 메뉴 오른쪽), Skills 태그, 필터 버튼에 썼습니다.
- **Grid**는 행과 열 두 방향의 격자 배치에 적합합니다. 이 프로젝트에서는 Projects 카드 목록(`auto-fit`, `minmax`)과 태블릿 이상의 About 두 칸 배치에 썼습니다.
- 선택 기준: 한 줄로 늘어놓으면 Flexbox, 바둑판처럼 배치하면 Grid를 선택했습니다.

### 3. DOM 선택과 이벤트 연결 흐름
1. `querySelector`로 요소를 찾아 변수에 담습니다.
2. `addEventListener`로 "클릭하면 ~한다"를 등록합니다.
3. 이벤트가 발생하면 `classList.toggle` 등으로 클래스나 내용을 바꾸고, 실제 모양은 CSS가 결정합니다.
- 예: 햄버거 버튼 클릭 → `.nav-menu`에 `active` 클래스 토글 → CSS가 메뉴를 표시

### 4. 화살표 함수, 구조분해 할당, 배열 메서드
- **화살표 함수**: 이벤트 핸들러나 짧은 함수를 간결하게 작성할 수 있습니다. (`() => { ... }`)
- **구조분해 할당**: 객체에서 필요한 값만 바로 꺼냅니다. (`const { name, language } = repo`)
- **`map`**: GitHub 저장소 배열을 카드 HTML 배열로 변환합니다.
- **`filter`**: 선택한 언어의 저장소만 골라냅니다. 빈 값(`null`)을 제거할 때도 썼습니다.
- **`forEach`**: 감시 결과나 요소 목록을 하나씩 순회합니다.

### 5. 비동기 데이터와 로딩/성공/실패 상태 표현
- `fetch`와 `async/await`로 GitHub API를 호출하고, `try/catch`로 실패를 처리합니다.
- 응답이 `ok`가 아니면(403 제한 초과, 404 등) 일부러 에러를 발생시켜 `catch`로 보냅니다.
- 요청 시작 시 `loading`, 성공 시 `success`, 실패 시 `error` 상태를 `state`에 저장하고, `render()`가 상태에 맞는 화면(스피너 / 카드 / 에러와 다시 시도 버튼 / 빈 상태 메시지)을 그립니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트 연결
- 이벤트가 **상태**(변수나 속성값)를 바꾸고, 화면은 그 상태를 보고 다시 그려집니다.
- 다크 모드: 클릭 → `data-theme` 변경 → CSS 변수 교체로 전체 색상 변경
- Projects: 호출 → `state` 변경 → `render()`로 영역 교체
- 이 구조는 이후 React에서 배울 "상태(state)가 바뀌면 화면이 다시 렌더링된다"는 개념의 기초입니다.

## 참고 사항

- 문의 폼에 입력한 이름, 이메일, 메시지는 전달을 위해 외부 서비스(Formspree)를 거쳐 전송됩니다. 테스트에는 가짜 값을 사용했습니다.
- GitHub API는 인증 없이 **시간당 60회**까지 호출할 수 있습니다. 제한을 넘기면(403 응답) 에러 상태 UI가 표시됩니다. 짧은 시간에 새로고침을 반복하지 마세요.
- 최신 Chrome 브라우저 기준으로 확인했습니다.
- 캐릭터 이미지(활발이, 수줍이)는 직접 준비한 가상의 캐릭터입니다.
