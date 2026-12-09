const story = [
  {
    year: 2026,
    age: 18,
    overview:
      "В 2026 году мне 18 лет. Учусь в университете, привыкаю к новой жизни, хожу на языковые курсы и откладываю 44% стипендии на IELTS.",
    title: "Университет и новая глава",
    description:
      "Первый месяц в университете был тяжёлым. Я продолжаю привыкать к новому ритму и регулярно хожу на языковые курсы. В конце года планирую сдавать IELTS.",
    finance:
      "Каждый месяц фиксирую сумму стипендии и расходы. 44% сразу перевожу на отдельный депозит для IELTS; оставшуюся сумму распределяю между обязательными и повседневными расходами.",
    tag: "44% стипендии — на IELTS",
  },
  {
    year: 2027,
    age: 19,
    overview:
      "В 2027 году мне 19 лет. Планирую время, развиваюсь в IT и AI, продолжаю откладывать на IELTS и открываю второй депозит.",
    title: "Больше уверенности и своего ритма",
    description:
      "Мне становится легче: я учусь планировать время, продолжаю языковые курсы и глубже погружаюсь в IT и AI. На IELTS откладываю немного больше, чем раньше, и открываю второй депозит для финансовой подушки.",
    finance:
      "Разделяю накопления по целям: депозит №1 — IELTS, депозит №2 — подушка безопасности. Отмечаю оба взноса в бюджете отдельно. Цель подушки — сумма необходимых расходов за 3–6 месяцев; пополняю её постепенно.",
    tag: "Два депозита: IELTS и подушка",
  },
  {
    year: 2028,
    age: 20,
    overview:
      "В 2028 году мне 20 лет. Продолжаю языковые курсы и коплю на IELTS; в конце года планирую сдавать IELTS и TOPIK.",
    title: "Новые цели в языках",
    description:
      "Языковые курсы продолжаются. В конце года я планирую снова сдавать IELTS, а также сдать TOPIK.",
    finance:
      "Заранее учитываю в бюджете оплату языковых курсов и экзаменов. Продолжаю пополнять депозит для IELTS, отслеживаю накопленную сумму и планирую расходы на экзамены отдельно.",
    tag: "IELTS и TOPIK в конце года",
  },
  {
    year: 2029,
    age: 21,
    overview:
      "В 2029 году мне 21 год. На третьем курсе планирую полететь на учёбу в Корею и подготовиться к новой адаптации.",
    title: "Учёба в Корее",
    description:
      "На третьем курсе я полечу в Корею на обучение. Адаптация в новой стране и учёба будут непростыми, но я буду постепенно привыкать и справляться с трудностями.",
    finance:
      "Заранее составляю смету поездки: перелёт, проживание, обучение и повседневные расходы. Уточняю стоимость и планирую накопления отдельно, не используя подушку безопасности на запланированные траты.",
    tag: "Новый опыт и новая адаптация",
  },
  {
    year: 2030,
    age: 22,
    overview:
      "В 2030 году мне 22 года. Начинаю изучать Data Science и планирую пройти профильные курсы на каникулах.",
    title: "Первые шаги в Data Science",
    description:
      "Я начну изучать направление Data Science и разбираться, какие знания нужны Data Scientist. На каникулах планирую пройти курсы и уделить время освоению новой специальности.",
    finance:
      "Заранее включаю стоимость курсов и учебных материалов в бюджет. Сравниваю программы и стоимость, планирую расходы на обучение отдельно от денег, отложенных на финансовую подушку.",
    tag: "Учёба и развитие в Data Science",
  },
  {
    year: 2031,
    age: 23,
    overview:
      "В 2031 году мне 23 года. Подрабатываю по специальности, выпускаюсь из университета и сначала формирую подушку на 3–6 месяцев, затем коплю на квартиру.",
    title: "Выпуск и самостоятельная жизнь",
    description:
      "Я начну понемногу подрабатывать по освоенной специальности, набираться опыта и окончу университет. После выпуска начнётся самостоятельная жизнь: сначала я накоплю финансовую подушку на 3–6 месяцев, а затем начну откладывать на собственную квартиру.",
    finance:
      "Учитываю доход от подработки и ежемесячные расходы. Сначала довожу резерв до суммы необходимых расходов за 3–6 месяцев. Только после этого начинаю регулярно откладывать на отдельную цель — собственную квартиру.",
    tag: "Опыт, подушка безопасности, квартира",
  },
];

const previewFrame = document.querySelector("#preview-frame");
const viewButtons = document.querySelectorAll("[data-view-option]");
const fullscreenButton = document.querySelector("#fullscreen-toggle");
const defaultView = window.matchMedia("(max-width: 640px)").matches ? "phone" : "desktop";

function setView(view) {
  previewFrame.dataset.view = view;
  viewButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.viewOption === view));
  });
}

setView(defaultView);
viewButtons.forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.viewOption));
});

function updateFullscreenButton() {
  const isFullscreen = document.fullscreenElement !== null;
  const label = isFullscreen ? "Выйти из полноэкранного режима" : "Включить полноэкранный режим";

  fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  fullscreenButton.setAttribute("aria-label", label);
  fullscreenButton.title = label;
}

fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen();
    } else {
      throw new Error("Полноэкранный режим не поддерживается этим браузером.");
    }
  } catch (error) {
    fullscreenButton.title = "Не удалось переключить полноэкранный режим.";
    console.error("Не удалось переключить полноэкранный режим.", error);
  }
});

document.addEventListener("fullscreenchange", updateFullscreenButton);
updateFullscreenButton();

const yearList = document.querySelector("#year-list");
if (yearList) {
  const card = document.querySelector("#year-card");
  const railProgress = document.querySelector("#rail-progress");
  let changeTimeout;
  const fields = {
    overview: document.querySelector("#year-overview"),
    chapter: document.querySelector("#chapter-label"),
    age: document.querySelector("#age-label"),
    date: document.querySelector("#date-label"),
    title: document.querySelector("#year-title"),
    description: document.querySelector("#year-description"),
    finance: document.querySelector("#finance-description"),
    tag: document.querySelector("#year-tag"),
    index: document.querySelector("#card-index"),
  };

  function formatAge(age) {
    const lastTwoDigits = age % 100;
    const lastDigit = age % 10;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
      return `${age} лет`;
    }

    if (lastDigit === 1) {
      return `${age} год`;
    }

    return lastDigit >= 2 && lastDigit <= 4 ? `${age} года` : `${age} лет`;
  }

  function showYear(index) {
    const entry = story[index];
    const number = String(index + 1).padStart(2, "0");
    const total = String(story.length).padStart(2, "0");

    card.classList.add("is-changing");
    window.clearTimeout(changeTimeout);
    changeTimeout = window.setTimeout(() => {
      fields.overview.textContent = entry.overview;
      fields.chapter.textContent = `Глава ${number} / ${total}`;
      fields.age.textContent = formatAge(entry.age);
      fields.date.textContent = entry.year;
      fields.title.textContent = entry.title;
      fields.description.textContent = entry.description;
      fields.finance.textContent = entry.finance;
      fields.tag.textContent = entry.tag;
      fields.index.innerHTML = `${number} <span>/ ${total}</span>`;

      yearList.querySelectorAll(".year-option").forEach((button, buttonIndex) => {
        if (buttonIndex === index) {
          button.setAttribute("aria-current", "true");
        } else {
          button.removeAttribute("aria-current");
        }
      });

      railProgress.style.height = `${(index / (story.length - 1)) * 100}%`;
      card.classList.remove("is-changing");
    }, 160);
  }

  story.forEach((entry, index) => {
    const button = document.createElement("button");
    button.className = "year-option";
    button.type = "button";
    button.setAttribute("role", "listitem");
    button.setAttribute("aria-label", `Показать ${entry.year} год`);
    button.innerHTML = `<span>${entry.year}</span>`;
    button.addEventListener("click", () => showYear(index));
    yearList.append(button);
  });

  showYear(0);
}
