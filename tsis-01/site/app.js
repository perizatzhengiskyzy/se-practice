const SUPPORTED_LANGS = ["kk", "ru", "en"];

const FALLBACK_TRANSLATIONS = {
  en: {
    meta: {
      title: "Perizat Zhengiskyzy — Software Engineering & Cybersecurity Portfolio",
      description: "Personal portfolio of Perizat Zhengiskyzy, Computer Science student at KBTU."
    },
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      badge: "KBTU · Almaty, Kazakhstan",
      name: "Perizat Zhengiskyzy",
      role: "Computer Science Student · Software Engineering & Cybersecurity",
      bio: "I am a 3rd-year Computer Systems and Software Engineering student at KBTU, building practical web and Python applications with a growing interest in cybersecurity.",
      ctaProjects: "View Projects",
      ctaGithub: "GitHub Profile"
    },
    skills: {
      title: "Technical Skills",
      subtitle: "Core programming languages, web technologies, and computer science foundations",
      catLang: "Languages",
      catWeb: "Web & Tools",
      catCore: "CS Foundations"
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Personal applications and university software engineering repositories",
      filterAll: "All Projects",
      filterPersonal: "Personal Apps",
      filterLabs: "KBTU Labs",
      p1Title: "Personal Finance Tracker",
      p1Desc: "Expense and budget management application with category breakdowns, spending analytics, and structured financial summaries.",
      p1Badge: "Personal App",
      p2Title: "Language Learning Telegram Bot",
      p2Desc: "Interactive Telegram bot for daily vocabulary training, bilingual flashcards, and spaced-repetition quizzes.",
      p2Badge: "Personal App",
      p3Title: "KBTU Computer Science Labs",
      p3Desc: "Structured coursework repositories covering Object-Oriented Programming (OOP), Programming Principles II (PP2), Web Development, and Algorithms & Data Structures (ADS).",
      p3Badge: "University Labs",
      repoLink: "Open on GitHub →"
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Have an internship opportunity or project collaboration? Send a message safely.",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      msgLabel: "Message",
      msgPlaceholder: "Write your message here...",
      submitBtn: "Send Message",
      errName: "Please enter your name (at least 2 characters).",
      errEmail: "Please enter a valid email address.",
      errMsg: "Please enter a message (at least 10 characters).",
      successMsg: "Thank you! Your message has been validated and prepared safely."
    },
    footer: {
      copy: "© 2026 Perizat Zhengiskyzy · KBTU · Privacy-first portfolio"
    }
  },
  ru: {
    meta: {
      title: "Перизат Жеңісқызы — Портфолио разработчика",
      description: "Персональный сайт-портфолио Перизат Жеңісқызы, студентки специальности «Вычислительная техника и программное обеспечение» КБТУ."
    },
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      projects: "Проекты",
      contact: "Контакты"
    },
    hero: {
      badge: "КБТУ · Алматы, Казахстан",
      name: "Перизат Жеңісқызы",
      role: "Студентка Computer Science · Разработка ПО и кибербезопасность",
      bio: "Я студентка 3 курса КБТУ по программе «Вычислительная техника и программное обеспечение». Создаю практические веб- и Python-приложения и интересуюсь информационной безопасностью.",
      ctaProjects: "Смотреть проекты",
      ctaGithub: "Профиль GitHub"
    },
    skills: {
      title: "Технические навыки",
      subtitle: "Языки программирования, веб-технологии и фундаментальные дисциплины Computer Science",
      catLang: "Языки программирования",
      catWeb: "Веб и инструменты",
      catCore: "База Computer Science"
    },
    projects: {
      title: "Избранные проекты",
      subtitle: "Собственные приложения и учебные репозитории по программной инженерии",
      filterAll: "Все проекты",
      filterPersonal: "Личные проекты",
      filterLabs: "Лабораторные КБТУ",
      p1Title: "Финансовый трекер (Personal Finance Tracker)",
      p1Desc: "Приложение для учета ежедневных расходов, планирования бюджета по категориям и анализа финансовых привычек.",
      p1Badge: "Личный проект",
      p2Title: "Telegram-бот для изучения языков",
      p2Desc: "Интерактивный Telegram-бот для пополнения словарного запаса, тренировки фраз и квизов с интервальным повторением.",
      p2Badge: "Личный проект",
      p3Title: "Учебные репозитории КБТУ (OOP, PP2, Web, ADS)",
      p3Desc: "Коллекция лабораторных работ по объектно-ориентированному программированию, принципам программирования II, веб-разработке и алгоритмам.",
      p3Badge: "Лабораторные КБТУ",
      repoLink: "Открыть на GitHub →"
    },
    contact: {
      title: "Связаться со мной",
      subtitle: "Есть предложение о стажировке или совместном проекте? Напишите сообщение.",
      nameLabel: "Ваше имя",
      namePlaceholder: "Введите ваше имя",
      emailLabel: "Электронная почта",
      emailPlaceholder: "name@example.com",
      msgLabel: "Сообщение",
      msgPlaceholder: "Напишите ваше сообщение...",
      submitBtn: "Отправить сообщение",
      errName: "Пожалуйста, введите имя (минимум 2 символа).",
      errEmail: "Пожалуйста, введите корректный адрес электронной почты.",
      errMsg: "Пожалуйста, введите сообщение (минимум 10 символов).",
      successMsg: "Спасибо! Ваше сообщение успешно проверено и подготовлено к отправке."
    },
    footer: {
      copy: "© 2026 Перизат Жеңісқызы · КБТУ · Безопасное портфолио"
    }
  },
  kk: {
    meta: {
      title: "Перизат Жеңісқызы — Жеке портфолио веб-сайты",
      description: "ҚБТУ студенті Перизат Жеңісқызының жеке портфолиосы."
    },
    nav: {
      about: "Мен туралы",
      skills: "Дағдылар",
      projects: "Жобалар",
      contact: "Байланыс"
    },
    hero: {
      badge: "ҚБТУ · Алматы, Қазақстан",
      name: "Перизат Жеңісқызы",
      role: "Computer Science студенті · Бағдарламалық жасақтама және киберқауіпсіздік",
      bio: "Мен ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» бағдарламасының 3-курс студентімін. Python және веб-қосымшалар әзірлеймін, сондай-ақ киберқауіпсіздік саласына қызығамын.", 
      ctaProjects: "Жобаларды көру",
      ctaGithub: "GitHub профилі"
    },
    skills: {
      title: "Техникалық дағдылар",
      subtitle: "Бағдарламалау тілдері, веб-технологиялар және Computer Science негіздері",
      catLang: "Бағдарламалау тілдері",
      catWeb: "Веб және құралдар",
      catCore: "Computer Science негіздері"
    },
    projects: {
      title: "Таңдаулы жобалар",
      subtitle: "Жеке қосымшалар және университеттік зертханалық репозиторийлер",
      filterAll: "Барлық жобалар",
      filterPersonal: "Жеке жобалар",
      filterLabs: "ҚБТУ зертханалары",
      p1Title: "Қаржы трекері (Personal Finance Tracker)",
      p1Desc: "Күнделікті шығындарды бақылауға, бюджетті санаттар бойынша жоспарлауға және қаржылық есептерді талдауға арналған қосымша.",
      p1Badge: "Жеке жоба",
      p2Title: "Тіл үйренуге арналған Telegram-бот",
      p2Desc: "Сөздік қорды молайтуға, күнделікті сөз тіркестерін жаттықтыруға және интерактивті тесттер өтуге арналған Telegram-бот.",
      p2Badge: "Жеке жоба",
      p3Title: "ҚБТУ зертханалық жұмыстары (OOP, PP2, Web, ADS)",
      p3Desc: "Объектіге-бағытталған бағдарламалау, бағдарламалау принциптері II, веб-әзірлеу және алгоритмдер мен деректер құрылымдары бойынша зертханалық репозиторийлер.",
      p3Badge: "ҚБТУ зертханалары",
      repoLink: "GitHub-та ашу →"
    },
    contact: {
      title: "Байланысу",
      subtitle: "Тағылымдама немесе бірлескен жоба бойынша ұсынысыңыз бар ма? Хабарлама қалдырыңыз.",
      nameLabel: "Аты-жөніңіз",
      namePlaceholder: "Атыңызды енгізіңіз",
      emailLabel: "Электрондық пошта",
      emailPlaceholder: "name@example.com",
      msgLabel: "Хабарлама",
      msgPlaceholder: "Хабарламаңызды осында жазыңыз...",
      submitBtn: "Хабарлама жіберу",
      errName: "Аты-жөніңізді енгізіңіз (кемінде 2 таңба).",
      errEmail: "Дұрыс электрондық пошта мекенжайын енгізіңіз.",
      errMsg: "Хабарлама мәтінін енгізіңіз (кемінде 10 таңба).",
      successMsg: "Рақмет! Хабарламаңыз сәтті тексерілді және жіберуге дайындалды."
    },
    footer: {
      copy: "© 2026 Перизат Жеңісқызы · ҚБТУ · Қауіпсіз портфолио"
    }
  }
};

let currentDict = FALLBACK_TRANSLATIONS.en;
let currentLang = "en";

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function applyTranslations(dict, targetLang) {
  currentDict = dict;
  currentLang = targetLang;
  document.documentElement.lang = targetLang;

  try {
    localStorage.setItem("preferred_lang", targetLang);
  } catch (_) {}

  if (dict.meta) {
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = getNestedValue(dict, key);
    if (text) el.textContent = text;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const text = getNestedValue(dict, key);
    if (text) el.setAttribute("placeholder", text);
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === targetLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

async function setLanguage(lang) {
  const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  try {
    const response = await fetch(`lang/${targetLang}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const dict = await response.json();
    applyTranslations(dict, targetLang);
  } catch (_) {
    // Fallback when opened locally via file:// protocol
    applyTranslations(FALLBACK_TRANSLATIONS[targetLang], targetLang);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "en";
  try {
    const stored = localStorage.getItem("preferred_lang");
    if (SUPPORTED_LANGS.includes(stored)) savedLang = stored;
  } catch (_) {}
  setLanguage(savedLang);

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
    });
  }

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".projects-grid .card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const msgInput = document.getElementById("message");
      const errName = document.getElementById("err-name");
      const errEmail = document.getElementById("err-email");
      const errMsg = document.getElementById("err-message");
      const status = document.getElementById("form-status");

      const c = (currentDict && currentDict.contact) || {};
      let valid = true;

      if (nameInput.value.trim().length < 2) {
        errName.textContent = c.errName || "Please enter your name.";
        valid = false;
      } else {
        errName.textContent = "";
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = c.errEmail || "Please enter a valid email.";
        valid = false;
      } else {
        errEmail.textContent = "";
      }

      if (msgInput.value.trim().length < 10) {
        errMsg.textContent = c.errMsg || "Please enter a message.";
        valid = false;
      } else {
        errMsg.textContent = "";
      }

      status.textContent = "";
      if (valid) {
        status.textContent = c.successMsg || "Message validated.";
        form.reset();
      }
    });
  }
});