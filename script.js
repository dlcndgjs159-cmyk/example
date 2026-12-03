const SERVICES = [
  {
    id: 'mail-standard',
    category: 'mail',
    categoryLabel: '우편·물류',
    icon: '✉️',
    title: '일반우편 · 등기우편',
    summary: '편지, 서류 등 기본적인 우편물부터 배달 증명과 위치 추적이 가능한 등기우편까지 제공합니다.',
    target: '개인 및 기업·기관 누구나',
    how: '가까운 우체국 창구 방문 또는 무인우편창구, 우체통(일반우편) 이용',
    benefit: '등기우편은 접수부터 배달까지 전 과정 실시간 조회 및 수취인 서명 확인 가능'
  },
  {
    id: 'mail-parcel',
    category: 'mail',
    categoryLabel: '우편·물류',
    icon: '📦',
    title: '우체국 택배 · 소포',
    summary: '전국 어디서나 빠르고 안전하게 물품을 보낼 수 있는 대한민국 대표 소포 서비스입니다.',
    target: '국내 소포 발송이 필요한 모든 국민',
    how: '우체국 앱·웹에서 방문접수 예약 또는 창구 직접 방문 접수',
    benefit: '도서·산간 지역 포함 전국 균일 네트워크, 토요일 정상 배달 및 안심소포 지원'
  },
  {
    id: 'mail-ems',
    category: 'mail',
    categoryLabel: '우편·물류',
    icon: '✈️',
    title: '국제특급우편 (EMS)',
    summary: '전 세계 주요 국가로 서류와 물품을 가장 빠르고 안전하게 보내는 국제 특송 서비스입니다.',
    target: '해외 유학생, 가족, 수출입 기업 등',
    how: '인터넷우체국 사전 통관정보 입력 후 우체국 창구 접수',
    benefit: '전 세계 100여 개국 연결, 실시간 국제 배송 추적 및 신속한 통관 지원'
  },
  {
    id: 'finance-deposit',
    category: 'finance',
    categoryLabel: '예금·금융',
    icon: '🏦',
    title: '우체국 예금 · 적금',
    summary: '국가가 원리금을 전액 지급 보장하는 가장 안전한 입출금 통장, 정기예금 및 적금 상품입니다.',
    target: '개인, 청소년, 시니어, 소상공인 등',
    how: '신분증 지참 후 우체국 금융창구 방문 또는 우체국 잇다(Itda) 앱 비대면 개설',
    benefit: '예금자보호 한도 제한 없이 정부 전액 보장, 전국 우체국 ATM 수수료 우대'
  },
  {
    id: 'finance-card',
    category: 'finance',
    categoryLabel: '예금·금융',
    icon: '💳',
    title: '우체국 체크카드 · 공과금',
    summary: '우편·생활 밀착 할인 혜택을 담은 체크카드와 전기·수도·세금 등 공과금 수납 업무를 지원합니다.',
    target: '우체국 예금 계좌 보유 고객 및 일반 국민',
    how: '우체국 창구 또는 모바일 앱을 통해 카드 발급 및 자동이체 신청',
    benefit: '우체국 이용 시 캐시백, 전통시장·대중교통 할인 및 편리한 공과금 납부'
  },
  {
    id: 'insurance-life',
    category: 'insurance',
    categoryLabel: '우체국 보험',
    icon: '🛡️',
    title: '우체국 생명 · 건강보험',
    summary: '합리적인 보험료로 질병, 상해, 사망, 노후 연금까지 든든하게 대비하는 국영 보험입니다.',
    target: '어린이부터 어르신까지 전 세대',
    how: '우체국 보험창구 상담, 우체국 보험 앱 또는 고객센터(1588-1900) 문의',
    benefit: '국가가 지급을 보장하는 높은 안정성, 비과세·세액공제 등 세제 혜택'
  },
  {
    id: 'public-cert',
    category: 'public',
    categoryLabel: '공공·생활',
    icon: '📄',
    title: '내용증명 · 배달증명',
    summary: '계약 해지, 채권·채무 통지 등 법적 효력이 필요한 문서 발송 사실을 우체국이 공적으로 증명합니다.',
    target: '임대차·계약 등 법적 증빙이 필요한 국민',
    how: '동일 문서 3부 지참 후 창구 접수 또는 인터넷우체국 온라인 발송',
    benefit: '우체국이 발송 내용과 일시를 공식 보관·증명하여 분쟁 예방에 활용'
  },
  {
    id: 'public-welfare',
    category: 'public',
    categoryLabel: '공공·생활',
    icon: '🤝',
    title: '복지등기 · 안부살핌',
    summary: '집배원이 복지 사각지대 가구에 우편물을 배달하며 안부를 확인하고 지자체에 전달하는 공공 서비스입니다.',
    target: '지자체 연계 취약계층 및 1인 가구',
    how: '거주지 시·군·구 및 읍·면·동 행정복지센터와 우체국 협력을 통해 운영',
    benefit: '촘촘한 우정 네트워크를 활용한 지역사회 돌봄 및 위기가구 조기 발굴'
  },
  {
    id: 'public-shopping',
    category: 'public',
    categoryLabel: '공공·생활',
    icon: '🍎',
    title: '우체국 쇼핑 · 알뜰폰',
    summary: '전국 팔도의 우수한 농수축특산물 직거래 쇼핑과 합리적인 요금의 우체국 알뜰폰 수탁 판매를 운영합니다.',
    target: '합리적 소비를 원하는 모든 국민',
    how: '우체국 쇼핑몰(mall.epost.go.kr) 및 전국 알뜰폰 취급 우체국 방문',
    benefit: '생산자 직송 신선 먹거리 제공 및 통신비 절감에 기여'
  }
];

const servicesGrid = document.getElementById('servicesGrid');
const tabButtons = document.querySelectorAll('.tab-btn');

// Modal elements
const modal = document.getElementById('serviceModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalConfirmBtn = document.getElementById('modalConfirmBtn');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTarget = document.getElementById('modalTarget');
const modalHow = document.getElementById('modalHow');
const modalBenefit = document.getElementById('modalBenefit');

function renderServices(category = 'all') {
  const filtered = category === 'all'
    ? SERVICES
    : SERVICES.filter((item) => item.category === category);

  servicesGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="service-card">
        <div>
          <div class="service-icon" aria-hidden="true">${item.icon}</div>
          <span class="service-cat">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <button type="button" class="service-more-btn" data-id="${item.id}">
          자세히 보기 &rarr;
        </button>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.service-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => openServiceModal(btn.dataset.id));
  });
}

function openServiceModal(id) {
  const service = SERVICES.find((s) => s.id === id);
  if (!service) return;

  modalCategory.textContent = service.categoryLabel;
  modalTitle.textContent = service.title;
  modalDesc.textContent = service.summary;
  modalTarget.textContent = service.target;
  modalHow.textContent = service.how;
  modalBenefit.textContent = service.benefit;

  modal.hidden = false;
  modalCloseBtn.focus();
}

function closeServiceModal() {
  modal.hidden = true;
}

modalCloseBtn.addEventListener('click', closeServiceModal);
modalConfirmBtn.addEventListener('click', closeServiceModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeServiceModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeServiceModal();
});

// Category Tabs
tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderServices(btn.dataset.category);
  });
});

// Quick Tracking / Keyword Search
const trackingForm = document.getElementById('trackingForm');
const trackingInput = document.getElementById('trackingInput');
const trackingResult = document.getElementById('trackingResult');

function handleLookup(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    trackingResult.hidden = false;
    trackingResult.innerHTML = '등기번호(숫자 13자리) 또는 찾으시는 업무 키워드를 입력해 주세요.';
    return;
  }

  if (/^\d{13}$/.test(trimmed)) {
    trackingResult.hidden = false;
    trackingResult.innerHTML = `
      <strong>등기번호 ${trimmed} 조회 안내</strong><br />
      현재 포털은 업무 안내용입니다. 실시간 배송 조회는 <strong>인터넷우체국(epost.go.kr)</strong> 또는 고객센터(1588-1300)에서 확인하실 수 있습니다.
    `;
    return;
  }

  const matched = SERVICES.find(
    (s) => s.title.includes(trimmed) || s.summary.includes(trimmed) || s.categoryLabel.includes(trimmed)
  );

  trackingResult.hidden = false;
  if (matched) {
    trackingResult.innerHTML = `
      <strong>'${trimmed}' 관련 업무: ${matched.title}</strong><br />
      ${matched.summary}
      <div style="margin-top:6px;">
        <button type="button" class="service-more-btn" id="quickDetailBtn">상세 안내 열기 &rarr;</button>
      </div>
    `;
    document.getElementById('quickDetailBtn').addEventListener('click', () => openServiceModal(matched.id));
  } else {
    trackingResult.innerHTML = `'${trimmed}'에 대한 직접 일치 항목이 없습니다. 아래 <strong>우체국 4대 주요 업무</strong> 탭에서 분야별로 확인해 보세요.`;
  }
}

trackingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleLookup(trackingInput.value);
});

document.querySelectorAll('.tag-btn').forEach((tag) => {
  tag.addEventListener('click', () => {
    trackingInput.value = tag.dataset.keyword;
    handleLookup(tag.dataset.keyword);
  });
});

// Fee Calculator
const feeCalcForm = document.getElementById('feeCalcForm');
const mailType = document.getElementById('mailType');
const mailWeight = document.getElementById('mailWeight');
const mailRegion = document.getElementById('mailRegion');
const estimatedFee = document.getElementById('estimatedFee');
const estimatedDays = document.getElementById('estimatedDays');

function calculateFee() {
  const type = mailType.value;
  const weight = Number(mailWeight.value);
  const region = mailRegion.value;

  let fee = 430;
  let days = '영업일 기준 3~4일';

  if (type === 'standard') {
    if (weight <= 25) fee = 430;
    else if (weight <= 50) fee = 520;
    else if (weight <= 500) fee = 1300;
    else fee = 2500;
    days = region === 'jeju' ? '영업일 기준 4~5일' : '영업일 기준 3~4일';
  } else if (type === 'registered') {
    const base = weight <= 25 ? 430 : weight <= 50 ? 520 : 1300;
    fee = base + 2100;
    days = region === 'jeju' ? '영업일 기준 2~3일' : '익일~2일 이내';
  } else if (type === 'parcel') {
    if (weight <= 2000) fee = 4000;
    else if (weight <= 5000) fee = 4500;
    else fee = 5500;
    if (region === 'jeju') fee += 2500;
    days = region === 'jeju' ? '영업일 기준 2~3일' : '익일 배달 (토요일 포함)';
  } else if (type === 'ems') {
    if (weight <= 500) fee = 23000;
    else if (weight <= 2000) fee = 31500;
    else if (weight <= 5000) fee = 47000;
    else fee = 72000;
    days = '해외 3~6일 (국가·통관별 상이)';
  }

  estimatedFee.textContent = `${fee.toLocaleString('ko-KR')}원`;
  estimatedDays.textContent = days;
}

feeCalcForm.addEventListener('submit', (e) => {
  e.preventDefault();
  calculateFee();
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');

    btn.setAttribute('aria-expanded', String(!expanded));
    answer.hidden = expanded;
    icon.textContent = expanded ? '+' : '−';
  });
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

mobileMenuBtn.addEventListener('click', () => {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
  mobileNav.hidden = isExpanded;
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  });
});

// Initial render
renderServices('all');
calculateFee();
