// ===== 1. 햄버거 메뉴 =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// 메뉴를 열거나 닫고, 버튼의 접근성 정보도 함께 갱신
const setMenu = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('active'));
});

// 메뉴 안의 링크를 누르면 닫기
navMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenu(false);
  }
});

// Esc 키로 닫기
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('active')) {
    setMenu(false);
    hamburger.focus();   // 키보드 사용자가 길을 잃지 않게 버튼으로 돌려보냄
  }
});

// ===== 2. 다크 모드 =====
const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// 화면에만 적용 (저장은 하지 않음)
const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

// 처음 테마 정하기: 저장된 값 > 시스템 설정 > 라이트
const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved) return saved;
  return systemDarkQuery.matches ? 'dark' : 'light';
};

applyTheme(getInitialTheme());

// 토글 클릭: 적용하고 + 사용자가 직접 고른 값으로 저장
themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// 시스템 설정이 바뀌면, 직접 고른 적이 없을 때만 따라감
systemDarkQuery.addEventListener('change', (event) => {
  if (!localStorage.getItem('theme')) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

// ===== 3. 스크롤 효과 =====
const header = document.querySelector('.header');
const scrollTopBtn = document.querySelector('.scroll-top');

const NAV_SCROLL_LIMIT = 60;    // 네비 배경 변경 기준(px)
const TOP_BTN_LIMIT = 300;      // 맨 위로 버튼 표시 기준(px)

window.addEventListener('scroll', () => {
  const { scrollY } = window;   // 구조분해 할당

  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_LIMIT);
  scrollTopBtn.classList.toggle('show', scrollY >= TOP_BTN_LIMIT);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

// ===== 4. 스크롤 등장 애니메이션 =====
const REVEAL_THRESHOLD = 0.2;   // 요소가 20% 보이면 등장

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);   // 한 번 나타나면 감시 종료
    }
  });
}, { threshold: REVEAL_THRESHOLD });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== 5. GitHub 프로젝트 =====
const GITHUB_ID = 'cherry5525';   // 본인 아이디로 교체
const API_URL = `https://api.github.com/users/${GITHUB_ID}/repos?sort=updated&per_page=100`;

const projectContainer = document.querySelector('#project-container');

// 상태: 이 변수 하나가 화면을 결정합니다
const INITIAL_COUNT = 4;   // 처음에 보여 줄 카드 수

let state = { status: 'loading', repos: [], filter: 'All', showAll: false };

// 특수문자가 HTML로 해석되지 않게 바꿔 주는 함수
const escapeHTML = (text) =>
  String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// 저장소 하나를 카드 HTML로 바꾸기
const createCard = (repo) => {
  const { name, description, language, stargazers_count, html_url } = repo;  // 구조분해 할당
  return `
    <article class="project-card">
      <h3>${escapeHTML(name)}</h3>
      <p>${escapeHTML(description || '설명이 없습니다.')}</p>
      <p class="project-meta">
        ${escapeHTML(language || '언어 정보 없음')} · ⭐ ${stargazers_count}
      </p>
      <a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

// 상태 → 화면 (렌더링)
const render = () => {
  const { status, repos, filter, showAll } = state;

  if (status === 'loading') {
    projectContainer.innerHTML = `
      <div class="state-box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>`;
  } else if (status === 'error') {
    projectContainer.innerHTML = `
      <div class="state-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button class="retry-btn">다시 시도</button>
      </div>`;
  } else if (repos.length === 0) {
    projectContainer.innerHTML = `
      <div class="state-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
  } else {
    // 언어 목록 만들기 (중복 제거)
    const languages = [
      'All',
      ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
    ];

    // 1단계: 선택된 언어로 걸러내기
    const filteredRepos =
      filter === 'All' ? repos : repos.filter((repo) => repo.language === filter);

    // 2단계: 더보기 상태에 따라 앞에서 몇 개만 자르기
    const visibleRepos = showAll
      ? filteredRepos
      : filteredRepos.slice(0, INITIAL_COUNT);

    const hiddenCount = filteredRepos.length - INITIAL_COUNT;

    const filterButtons = languages
      .map(
        (lang) => `
        <button class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">
          ${escapeHTML(lang)}
        </button>`
      )
      .join('');

    const moreButton =
      hiddenCount > 0
        ? `<div class="more-wrap">
             <button class="more-btn" aria-expanded="${showAll}">
               ${showAll ? '접기' : `더보기 (${hiddenCount}개)`}
             </button>
           </div>`
        : '';

    projectContainer.innerHTML = `
      <div class="filter-bar">${filterButtons}</div>
      <div class="project-grid">
        ${visibleRepos.map(createCard).join('')}
      </div>
      ${moreButton}`;
  }
};

// 데이터 가져오기
const loadRepos = async () => {
  state = { status: 'loading', repos: [], filter: 'All', showAll: false };
  render();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);   // 403(제한 초과) 포함
    }
    const repos = await response.json();
    state = { status: 'success', repos, filter: 'All', showAll: false };
  } catch (error) {
    console.error(error);
    state = { status: 'error', repos: [], filter: 'All', showAll: false };
  }

  render();
};

// 다시 시도 버튼 (나중에 생기는 요소라서 부모에 이벤트를 연결)
projectContainer.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) {
    loadRepos();
    return;
  }

  if (event.target.closest('.more-btn')) {
    state = { ...state, showAll: !state.showAll };   // true ↔ false 뒤집기
    render();
    return;
  }

  const filterBtn = event.target.closest('.filter-btn');
  if (filterBtn) {
    state = { ...state, filter: filterBtn.dataset.lang, showAll: false };
    render();
  }
});  

loadRepos();

// ===== 6. Contact 폼 =====
const form = document.querySelector('#contact-form');
const successMsg = document.querySelector('#form-success');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드별 검사 규칙: 문제가 있으면 메시지를, 없으면 빈 문자열을 돌려줍니다
const validators = {
  name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다.';
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

// 한 필드를 검사하고 화면에 반영 (상태 → 렌더링)
const validateField = (fieldName) => {
  const input = form.elements[fieldName];
  const errorText = validators[fieldName](input.value);

  document.querySelector(`#${fieldName}-error`).textContent = errorText;
  input.closest('.form-group').classList.toggle('invalid', errorText !== '');
  input.setAttribute('aria-invalid', errorText !== '');

  return errorText === '';
};

// 입력할 때마다 해당 필드 다시 검사 (이미 에러가 있던 필드만)
form.addEventListener('input', (event) => {
  const { name } = event.target;
  if (event.target.closest('.form-group').classList.contains('invalid')) {
    validateField(name);
  }
  successMsg.textContent = '';
});

// 실제 전송
const FORM_ENDPOINT = 'https://formspree.io/f/xgaykbaj';   // 본인 주소로 교체
const submitBtn = form.querySelector('button[type="submit"]');
const formError = document.querySelector('#form-error');
const submitLabel = submitBtn.textContent;

const sendForm = async () => {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new FormData(form),
  });

  if (!response.ok) {
    throw new Error(`전송 실패: ${response.status}`);
  }
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const results = Object.keys(validators).map(validateField);
  if (!results.every(Boolean)) {
    successMsg.textContent = '';
    const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid textarea');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // 전송 중 상태
  submitBtn.disabled = true;
  submitBtn.textContent = '보내는 중...';
  successMsg.textContent = '';
  formError.textContent = '';

  try {
    await sendForm();
    successMsg.textContent = '메시지가 전달되었어요! 감사합니다 🍒';
    form.reset();
  } catch (error) {
    console.error(error);
    formError.textContent = '전송에 실패했어요. 잠시 후 다시 시도해 주세요.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = submitLabel;
  }
});

// ===== 7. 타이핑 효과 =====
const typingEl = document.querySelector('.typing');
const TYPING_SPEED = 100;   // 한 글자당 시간(ms)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const typeText = (element, text, speed) => {
  let count = 0;                       // 상태: 지금까지 보여 준 글자 수
  element.textContent = '';
  element.classList.add('is-typing');

  const timer = setInterval(() => {
    count += 1;
    element.textContent = text.slice(0, count);   // 렌더링

    if (count >= text.length) {
      clearInterval(timer);
      element.classList.remove('is-typing');      // 끝나면 커서 제거
    }
  }, speed);
};

// 움직임을 줄이는 설정을 쓰는 사용자에게는 효과 없이 그대로 보여 줌
if (typingEl && !reduceMotion.matches) {
  typeText(typingEl, typingEl.textContent.trim(), TYPING_SPEED);
}