/* 미션 1-1: 사용자 이벤트 → 상태 변경 → DOM 업데이트 */
const GITHUB_USER = 'hobsonseb';
const PORTFOLIO_REPO = '1-1';
const GITHUB_API = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;
const storageKey = 'jini-portfolio-theme';
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// 1. 햄버거 메뉴: 클릭으로 active 클래스를 전환한다.
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

const closeMenu = () => {
  navMenu.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '메뉴 열기');
};

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('active')) {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);

// 2. 스크롤: CSS scroll-behavior로 앵커 이동을 부드럽게 처리한다.
const header = document.querySelector('.header');
const scrollTopButton = document.querySelector('#scroll-top');

const handleScroll = () => {
  const scrollY = window.scrollY;
  if (scrollY >= 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  scrollTopButton.hidden = scrollY < 300;
};

window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});
handleScroll();

// 3. 테마 상태 → data-theme 변경 → CSS 변수로 화면 색상 변경
const themeToggle = document.querySelector('#theme-toggle');
let savedTheme = null;
try {
  savedTheme = localStorage.getItem(storageKey);
} catch {
  // 저장소가 차단되어 있어도 테마 전환은 동작한다.
}

const detectTheme = () => systemDark.matches ? 'dark' : 'light';
let theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : detectTheme();

const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggle.querySelector('span').textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '다크 모드 끄기' : '다크 모드 켜기');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  savedTheme = theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // 저장 불가 시 현재 화면에만 적용된다.
  }
  renderTheme();
});

systemDark.addEventListener('change', () => {
  if (!['light', 'dark'].includes(savedTheme)) {
    theme = detectTheme();
    renderTheme();
  }
});
renderTheme();

// 4. 스크롤 애니메이션: 요소가 20% 이상 보이면 한 번만 등장한다.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('reveal-pending');
    observer.observe(element);
  });
}

// 5. API 상태: loading/success/error/empty → 프로젝트 영역 렌더링
const projectList = document.querySelector('#project-list');
const projectStatus = document.querySelector('#project-status');
const projectFilters = document.querySelector('#project-filters');

const projectState = {
  status: 'loading',
  repos: [],
  language: 'all',
  errorMessage: ''
};

// 외부 API 문자열을 HTML에 삽입할 때 태그로 해석되지 않도록 처리한다.
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const languageOf = (repo) => repo.language || '기타';

const renderFilters = () => {
  const languages = [...new Set(projectState.repos.map(languageOf))].sort();
  const options = ['all', ...languages];
  projectFilters.innerHTML = options.map((language) => {
    const active = projectState.language === language;
    return `<button type="button" class="filter-button${active ? ' active' : ''}"
      data-language="${escapeHTML(language)}" aria-pressed="${active}">
      ${escapeHTML(language === 'all' ? '전체' : language)}</button>`;
  }).join('');
  // 표시할 언어가 하나뿐이면 불필요한 필터 버튼은 숨긴다.
  projectFilters.hidden = languages.length <= 1;
};

// 구조분해 할당으로 저장소 객체에서 필요한 속성만 꺼낸다.
const createProjectCard = (repo) => {
  const { name, language, stargazers_count, forks_count } = repo;
  const repoUrl = `https://github.com/${GITHUB_USER}/${encodeURIComponent(name)}`;
  return `<article class="project-card">
    <p class="repo-label">GITHUB REPOSITORY</p>
    <h3><a href="${repoUrl}" target="_blank" rel="noopener noreferrer">JINI Creative Portfolio</a></h3>
    <p>저장소 · ${escapeHTML(name)}</p>
    <div class="project-meta">
      ${language ? `<span class="project-language">${escapeHTML(language)}</span>` : ''}
      <span>★ ${Number(stargazers_count) || 0}</span>
      <span>Fork ${Number(forks_count) || 0}</span>
    </div>
    <a class="text-link" href="${repoUrl}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a>
  </article>`;
};

const renderProjects = () => {
  // 이전 상태의 UI를 지우고 새로운 상태를 표시한다.
  projectList.innerHTML = '';
  projectStatus.classList.remove('success');
  projectStatus.hidden = false;
  projectList.setAttribute('aria-busy', String(projectState.status === 'loading'));
  projectFilters.hidden = true;

  if (projectState.status === 'loading') {
    projectStatus.innerHTML = '<span class="spinner" aria-hidden="true"></span><p>프로젝트를 불러오는 중...</p>';
    return;
  }
  if (projectState.status === 'error') {
    projectStatus.innerHTML = `<p>프로젝트를 불러올 수 없습니다. ${escapeHTML(projectState.errorMessage)}</p>
      <button type="button" class="button button-secondary" id="retry-button">다시 시도</button>`;
    document.querySelector('#retry-button').addEventListener('click', loadProjects);
    return;
  }
  if (projectState.status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
    return;
  }

  // filter는 선택된 언어만 남기고, map은 각 저장소를 HTML 카드로 바꾼다.
  renderFilters();
  const visibleRepos = projectState.repos.filter((repo) =>
    projectState.language === 'all' || languageOf(repo) === projectState.language
  );

  if (visibleRepos.length === 0) {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
    return;
  }

  projectStatus.classList.add('success');
  projectStatus.textContent = `GitHub API 연결 완료 · 저장소 ${visibleRepos.length}개`;
  projectList.innerHTML = visibleRepos.map(createProjectCard).join('');
};

// 이벤트 위임: 필터가 다시 생성되어도 부모 요소의 클릭 이벤트는 유지된다.
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-language]');
  if (!button) return;
  projectState.language = button.dataset.language;
  renderProjects();
  // 버튼이 다시 생성되므로 선택한 버튼으로 키보드 포커스를 복원한다.
  const currentButton = [...projectFilters.querySelectorAll('button')].find(
    (item) => item.dataset.language === projectState.language
  );
  currentButton?.focus();
});

async function loadProjects() {
  projectState.status = 'loading';
  projectState.language = 'all';
  projectState.errorMessage = '';
  renderProjects();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(GITHUB_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal
    });

    // fetch는 403, 404 같은 HTTP 응답에서 자동으로 예외를 던지지 않는다.
    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error('API 요청 제한 또는 접근 제한입니다. 잠시 후 다시 시도해 주세요.');
      }
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) throw new Error('받은 데이터의 형식이 올바르지 않습니다.');

    // 공개 저장소 전체를 가져오되, 이 웹사이트의 저장소만 화면에 표시한다.
    projectState.repos = repos.filter((repo) => repo.name === PORTFOLIO_REPO);
    projectState.status = projectState.repos.length > 0 ? 'success' : 'empty';
  } catch (error) {
    projectState.status = 'error';
    projectState.repos = [];
    projectState.errorMessage = error.name === 'AbortError' ? '요청 시간이 초과되었습니다.' : error.message;
  } finally {
    clearTimeout(timeout);
    renderProjects();
  }
}

// 6. 폼 유효성 상태 → 오류 메시지 및 aria-invalid 업데이트
const contactForm = document.querySelector('#contact-form');
const formResult = document.querySelector('#form-result');
const fields = [...contactForm.querySelectorAll('input, textarea')];
const formState = { name: '', email: '', message: '' };

const getFieldError = (field) => {
  const value = field.value.trim();
  if (!value) {
    const messages = { name: '이름을 입력해 주세요.', email: '이메일을 입력해 주세요.', message: '메시지를 입력해 주세요.' };
    return messages[field.name];
  }
  if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return '올바른 이메일 형식을 입력해 주세요.';
  }
  return '';
};

const validateField = (field) => {
  const error = getFieldError(field);
  formState[field.name] = error;
  document.querySelector(`#${field.name}-error`).textContent = error;
  field.classList.toggle('invalid', Boolean(error));
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    validateField(field);
    formResult.textContent = '';
    formResult.classList.remove('error');
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const results = fields.map(validateField);

  if (results.every(Boolean)) {
    formResult.classList.remove('error');
    formResult.textContent = '입력 내용이 정상적으로 확인되었습니다. (과제용 폼 · 실제 전송 없음)';
    contactForm.reset();
    fields.forEach((field) => {
      formState[field.name] = '';
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
      document.querySelector(`#${field.name}-error`).textContent = '';
    });
  } else {
    formResult.classList.add('error');
    formResult.textContent = '입력 내용을 확인해 주세요.';
    fields.find((field) => formState[field.name])?.focus();
  }
});

// 7. 보너스: 타이핑 효과. 움직임 감소 설정에서는 정적 문장을 유지한다.
const typingText = document.querySelector('#typing-text');
const phrase = '새로운 가능성을 탐구합니다.';
if (!reducedMotion.matches) {
  let index = 0;
  typingText.textContent = '';
  const typeNext = () => {
    index += 1;
    typingText.textContent = phrase.slice(0, index);
    if (index < phrase.length) setTimeout(typeNext, 90);
  };
  typeNext();
}


// 8. Creative Lab: 스타일 버튼 클릭 → 선택 상태 변경 → 이미지와 상세 내용 변경
const creativeStyles = {
  cinematic: {
    name: '시네마틱',
    imageClass: 'top-left',
    alt: '푸른 안개와 산 사이의 길이 펼쳐진 영화적인 풍경',
    description: '영화 같은 구도와 빛을 활용해 장면의 깊이와 몰입감을 높이는 스타일입니다.',
    mood: '서정적 · 극적인 · 몰입감',
    color: '차분한 청색 · 깊은 대비',
    direction: '넓은 풍경, 느린 카메라 움직임, 자연광의 대비'
  },
  fantasy: {
    name: '판타지',
    imageClass: 'top-right',
    alt: '공중에 떠 있는 섬과 황금빛 노을의 몽환적인 풍경',
    description: '상상 속 세계를 감각적으로 표현해 일상에서 벗어난 특별한 경험을 만드는 스타일입니다.',
    mood: '몽환적 · 신비로운 · 상상력',
    color: '황금빛 · 보랏빛 · 부드러운 하이라이트',
    direction: '비현실적인 공간, 떠다니는 오브제, 부드러운 장면 전환'
  },
  warm: {
    name: '감성',
    imageClass: 'bottom-left',
    alt: '따뜻한 햇살이 비치는 창가와 차 한 잔',
    description: '일상의 작은 순간과 섬세한 감정을 포근하게 담아내는 스타일입니다.',
    mood: '따뜻한 · 편안한 · 여운',
    color: '크림색 · 햇살의 금빛 · 자연스러운 톤',
    direction: '가까운 디테일, 부드러운 조명, 인물 없이도 느껴지는 이야기'
  },
  future: {
    name: '미래지향적',
    imageClass: 'bottom-right',
    alt: '푸른 빛이 흐르는 미래적인 건축물과 수면의 반사',
    description: '새로운 기술과 정교한 디자인이 만나는 공간을 독창적으로 표현하는 스타일입니다.',
    mood: '세련된 · 혁신적인 · 정교한',
    color: '차가운 청색 · 은빛 · 선명한 빛',
    direction: '기하학적 구도, 반사광, 정밀한 카메라 이동'
  }
};

let selectedStyle = 'cinematic';
const styleButtons = document.querySelectorAll('.style-card');
const stylePreview = document.querySelector('#style-preview');

const renderCreativeStyle = () => {
  const { name, imageClass, alt, description, mood, color, direction } = creativeStyles[selectedStyle];
  styleButtons.forEach((button) => {
    const isSelected = button.dataset.style === selectedStyle;
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  stylePreview.classList.remove('top-left', 'top-right', 'bottom-left', 'bottom-right');
  stylePreview.classList.add(imageClass);
  document.querySelector('#style-preview-image').alt = alt;
  document.querySelector('#style-name').textContent = name;
  document.querySelector('#style-description').textContent = description;
  document.querySelector('#style-mood').textContent = mood;
  document.querySelector('#style-color').textContent = color;
  document.querySelector('#style-direction').textContent = direction;
};

styleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedStyle = button.dataset.style;
    renderCreativeStyle();
  });
});
renderCreativeStyle();

loadProjects();
