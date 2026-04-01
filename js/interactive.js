// ===== QUIZ ENGINE =====
// Ищет на странице .quiz-block и инициализирует логику
// HTML должен иметь data-атрибуты:
//   quiz-container: #quiz-container
//   кнопка .quiz-submit[data-correct="q1:b,q2:b,..."]
//   результаты .quiz-results

function initQuiz(block) {
  const submitBtn = block.querySelector('.quiz-submit');
  const resultsEl = block.querySelector('.quiz-results');
  if (!submitBtn || !resultsEl) return;

  const correctStr = submitBtn.dataset.correct || '';
  const correct = {};
  correctStr.split(',').forEach(pair => {
    const [k, v] = pair.trim().split(':');
    if (k && v) correct[k] = v.trim();
  });
  const total = Object.keys(correct).length;

  const messages = [
    [100, '🎉 Отлично! Все верно!'],
    [75,  '✨ Хороший результат! Закрепите материал.'],
    [50,  '📚 Хороший старт — перечитайте раздел.'],
    [0,   '💪 Продолжайте учиться!'],
  ];

  submitBtn.addEventListener('click', () => {
    const labels = block.querySelectorAll('.quiz-label');
    let answered = true;

    // Проверяем, что на каждый вопрос дан ответ
    Object.keys(correct).forEach(name => {
      if (!block.querySelector(`input[name="${name}"]:checked`)) answered = false;
    });
    if (!answered) {
      submitBtn.style.outline = '2px solid var(--clr-accent3)';
      setTimeout(() => submitBtn.style.outline = '', 800);
      return;
    }

    let score = 0;
    const wrongNums = [];

    Object.entries(correct).forEach(([name, ans]) => {
      const chosen = block.querySelector(`input[name="${name}"]:checked`);
      const num = name.replace(/\D/g, '');
      if (chosen && chosen.value === ans) {
        score++;
        // подсветить правильный
        chosen.closest('.quiz-label').classList.add('is-correct');
      } else {
        wrongNums.push(num);
        if (chosen) chosen.closest('.quiz-label').classList.add('is-incorrect');
        // показать правильный
        const rightLabel = block.querySelector(`input[name="${name}"][value="${ans}"]`);
        if (rightLabel) rightLabel.closest('.quiz-label').classList.add('is-correct');
      }
    });

    // заблокировать все
    block.querySelectorAll('.quiz-question input').forEach(i => i.disabled = true);

    const pct = Math.round((score / total) * 100);
    const msg = messages.find(([t]) => pct >= t)[1];
    const wrongHtml = wrongNums.map(n =>
      `<div class="quiz-results__wrong">❌ Вопрос ${n}: неверный ответ</div>`
    ).join('');

    const scoreEl = resultsEl.querySelector('.quiz-results__score');
    const feedbackEl = resultsEl.querySelector('.quiz-results__feedback');
    if (scoreEl) scoreEl.textContent = `${score}/${total} правильно (${pct}%)`;
    if (feedbackEl) feedbackEl.innerHTML = `<div style="margin-bottom:8px">${msg}</div>${wrongHtml}`;

    resultsEl.classList.add('is-open');
    submitBtn.style.display = 'none';
    resultsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // кнопка «ещё раз»
  const retryBtn = resultsEl.querySelector('.quiz-retry');
  if (retryBtn) retryBtn.addEventListener('click', () => location.reload());
}

document.querySelectorAll('.quiz-block').forEach(initQuiz);


// ===== TIMELINE ENGINE =====
function initTimeline(wrap) {
  const infoEl  = wrap.querySelector('.timeline-info');
  const titleEl = wrap.querySelector('.timeline-info__title');
  const textEl  = wrap.querySelector('.timeline-info__text');
  if (!infoEl) return;

  const data = {
    '1990': {
      title: '1990 — Intel 80386SL',
      text:  'Первая адаптация x86-архитектуры для портативных ПК. Процессор на 20–25 МГц с техпроцессом 250 нм включал динамическое масштабирование частоты и режимы сна. Использовался в ранних ноутбуках, но уступал ARM по энергоэффективности.',
      color: 'var(--clr-accent1)',
    },
    '1991': {
      title: '1991 — ARM 610 в Apple Newton',
      text:  'Первое коммерческое применение ARM в мобильном устройстве. Apple Newton MessagePad стал поворотной точкой истории мобильных вычислений. Процессор 20 МГц значительно экономичнее x86 благодаря RISC-архитектуре.',
      color: 'var(--clr-accent2)',
    },
    '1996': {
      title: '1996 — StrongARM & Palm Pilot',
      text:  'StrongARM SA-110 (Intel + DEC, 206 МГц, ~1 Вт) — золотой стандарт КПК, использовался в Compaq iPAQ. Palm Pilot на Motorola DragonBall (16 МГц) доказал рентабельность специализированных чипов.',
      color: 'var(--clr-accent3)',
    },
    '2002': {
      title: '2002 — Texas Instruments OMAP',
      text:  'Первый серьёзный SoC: OMAP 5910 объединил ARM925T и DSP TMS320C55x на одном кристалле. Гетерогенная архитектура позволила эффективно обрабатывать мультимедиа при низком энергопотреблении.',
      color: 'var(--clr-accent4)',
    },
    '2007': {
      title: '2007 — iPhone и мобильная революция',
      text:  'Первый iPhone с ARM11 (412 МГц) задал новые стандарты интеграции и пользовательского опыта. Запустил экосистему App Store и гонку за мощностью мобильных чипов.',
      color: 'var(--clr-accent1)',
    },
    '2013': {
      title: '2013 — Apple A7 (64-бит)',
      text:  'Первый массовый мобильный процессор на ARMv8 с 64-битной архитектурой. Открыл возможности для приложений с большими объёмами памяти и стал отраслевым стандартом.',
      color: 'var(--clr-accent2)',
    },
    '2026': {
      title: '2026 — 2 нм и нейропроцессоры',
      text:  'Флагманы Apple A19 Pro, Snapdragon 8 Elite Gen 5, Dimensity 9500, Exynos 2600 на 2 нм. NPU 200+ TOPS, 5G/6G-модемы, backside power delivery. Мобильные чипы стали центром on-device ИИ.',
      color: 'var(--clr-accent3)',
    },
  };

  wrap.querySelectorAll('.timeline-point').forEach(pt => {
    pt.addEventListener('click', function () {
      const d = data[this.dataset.year];
      if (!d) return;
      titleEl.textContent = d.title;
      textEl.textContent  = d.text;
      infoEl.style.borderLeftColor = d.color;
      titleEl.style.color = d.color;
      infoEl.classList.add('is-open');
      infoEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      // сброс активности у всех
      wrap.querySelectorAll('.timeline-point').forEach(p => p.setAttribute('opacity', '1'));
    });
    pt.addEventListener('mouseenter', function () { this.setAttribute('r', '13'); });
    pt.addEventListener('mouseleave', function () { this.setAttribute('r', '10'); });
  });
}

document.querySelectorAll('.timeline-wrap').forEach(w => initTimeline(w.closest('.iblock') || w.parentElement));
// также инициализируем если timeline-info прямо рядом
const tWrap = document.querySelector('.timeline-wrap');
if (tWrap) initTimeline(tWrap.parentElement);
