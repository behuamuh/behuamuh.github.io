export type Lang = 'ru' | 'en';

export type ExperienceCategory = 'all' | 'engineering' | 'mentorship';

export interface ExperienceItem {
  id: string;
  company: string;
  companyBadge: string;
  accent: string;
  role: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  category: 'engineering' | 'mentorship';
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
}

export interface MentorshipTopic {
  icon: 'code' | 'git' | 'compass' | 'layers' | 'terminal' | 'sparkles';
  title: string;
  description: string;
  accent: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  accent: string;
  items: { name: string; core?: boolean }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  badge: string;
  accent: string;
  note: string;
}

export interface ContentSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    experience: string;
    mentorship: string;
    skills: string;
    education: string;
    contact: string;
  };
  hero: {
    status: string;
    name: string;
    lastName: string;
    roleLine: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    locationLabel: string;
    followersLabel: string;
    stats: {
      value: string;
      label: string;
      accent: string;
    }[];
    portraitCaption: string;
    portraitMeta: string;
    floatingChips: {
      top: string;
      bottom: string;
    };
  };
  marquee: string[];
  about: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    lead: string;
    cards: {
      missionTitle: string;
      missionBody: string;
      approachTitle: string;
      approachQuote: string;
      approachBody: string;
      approachTags: string[];
      locationTitle: string;
      locationCity: string;
      locationSub: string;
      languagesTitle: string;
      languages: { name: string; level: string }[];
      impactTitle: string;
      impactValue: string;
      impactSub: string;
    };
  };
  experience: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    filters: {
      id: ExperienceCategory;
      label: string;
    }[];
    currentBadge: string;
    items: ExperienceItem[];
  };
  mentorship: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    platforms: {
      name: string;
      period: string;
      note: string;
      accent: string;
    }[];
    topicsTitle: string;
    topics: MentorshipTopic[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  skills: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    legendCore: string;
    groups: SkillGroup[];
  };
  education: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    items: EducationItem[];
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    bullets: string[];
    primaryCta: string;
    copyCta: string;
    copied: string;
    handleNote: string;
  };
  footer: {
    rights: string;
    madeWith: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Lang, ContentSchema> = {
  ru: {
    meta: {
      title: 'Вениамин Шитиков — Senior Fullstack Developer & Tech Lead',
      description:
        'Senior Fullstack Developer (React, TypeScript, Node.js) и Tech Lead в Yandex, ex-Team Lead в Unlimint, ex-Mail.ru. Ментор в Яндекс Практикуме, GetMentor и OpenMentor. Открыт к интересным проектам и менторству.',
    },
    nav: {
      about: 'Обо мне',
      experience: 'Опыт',
      mentorship: 'Менторство',
      skills: 'Стек',
      education: 'Образование',
      contact: 'LinkedIn',
    },
    hero: {
      status: 'Открыт к новым проектам, ролям и менторству',
      name: 'Вениамин',
      lastName: 'Шитиков',
      roleLine: 'Senior Fullstack Developer · Tech Lead · Mentor',
      subtitle:
        'Создаю сложные, быстрые и надёжные веб-приложения — от интерфейсов на React и TypeScript до серверной части на Node.js. Работаю в Yandex, последние 3 года в роли техлида; ранее лидил фронтенд в Unlimint и разрабатывал продукты в Mail.ru Group. Более 6 лет помогаю инженерам расти.',
      primaryCta: 'Обсудить проект или роль',
      secondaryCta: 'Записаться на менторство',
      locationLabel: 'Суботица, Сербия · Remote',
      followersLabel: '2 471 подписчик · 500+ контактов в LinkedIn',
      stats: [
        { value: '8+', label: 'лет в коммерческой разработке', accent: 'cyan' },
        { value: '6+', label: 'лет опыта менторства', accent: 'violet' },
        { value: '~5', label: 'лет в роли Tech / Team Lead', accent: 'magenta' },
        { value: '31+', label: 'ключевых технологий и практик', accent: 'amber' },
      ],
      portraitCaption: 'Veniamin Shitikov',
      portraitMeta: 'Yandex · Ex-Unlimit · Ex-Mail.ru',
      floatingChips: {
        top: 'React · TS · Node.js',
        bottom: 'OpenMentor · Практикум',
      },
    },
    marquee: [
      'React.js',
      'TypeScript',
      'Node.js',
      'ECMAScript',
      'Express.js',
      'Redux',
      'GraphQL',
      'Apollo',
      'REST API',
      'Webpack',
      'Jest',
      'React Testing Library',
      'React Native',
      'SCSS / BEM',
      'styled-components',
      'Hasura',
      'Material UI',
      'MongoDB',
      'System Design',
      'Mentorship',
    ],
    about: {
      eyebrow: '01 / ОБО МНЕ',
      titleStart: 'Инженерный подход к',
      titleHighlight: 'fullstack-системам',
      lead:
        'Мой фокус — предсказуемая архитектура, высокая производительность и культура чистого кода на клиенте и сервере, которая помогает командам двигаться быстро и без лишнего риска.',
      cards: {
        missionTitle: 'Чем могу быть полезен',
        missionBody:
          'Проектирую и развиваю масштабируемые веб-приложения end-to-end — от UI на React и TypeScript до API и сервисов на Node.js. Умею как глубоко погружаться в сложный код и оптимизацию, так и выстраивать процессы, архитектуру и рост команды в роли Tech / Team Lead.',
        approachTitle: 'Принцип на код-ревью и в работе',
        approachQuote: '«Ракету пока не запускай. Сначала покажи дифф.»',
        approachBody:
          'Люблю разбираться в корневой причине проблемы, проверять гипотезы фактами и отделять аккуратный фикс от «ну я заодно поправил». Убедительная история никогда не заменит проверку.',
        approachTags: ['Root Cause', 'Clean Diff', 'Performance First', 'Reliability'],
        locationTitle: 'Локация и формат',
        locationCity: 'Суботица, Сербия',
        locationSub: 'Удалённая работа с распределёнными командами по всему миру (CET).',
        languagesTitle: 'Языки',
        languages: [
          { name: 'Русский', level: 'Родной / профильный' },
          { name: 'English', level: 'Рабочий профессиональный' },
        ],
        impactTitle: 'Сообщество',
        impactValue: '2 471',
        impactSub: 'подписчиков в LinkedIn — делюсь опытом разработки и менторства',
      },
    },
    experience: {
      eyebrow: '02 / ОПЫТ РАБОТЫ',
      titleStart: 'Карьерный путь в',
      titleHighlight: 'продуктовых командах',
      subtitle:
        'От Junior-разработчика до Team Lead, Tech Lead и Senior Fullstack Engineer в крупных международных и технологических компаниях.',
      filters: [
        { id: 'all', label: 'Весь опыт' },
        { id: 'engineering', label: 'Разработка' },
        { id: 'mentorship', label: 'Менторство' },
      ],
      currentBadge: 'Сейчас',
      items: [
        {
          id: 'yandex-senior',
          company: 'Yandex',
          companyBadge: 'Y',
          accent: '#f97316',
          role: 'Senior Fullstack Developer · Tech Lead',
          type: 'Full-time',
          period: 'Ноя 2022 — настоящее время',
          duration: '4+ года (3 года Tech Lead)',
          location: 'Сербия · Remote',
          category: 'engineering',
          current: true,
          summary:
            'Fullstack-разработка сложных высоконагруженных веб-приложений на React, TypeScript и Node.js. Последние 3 года — в роли Tech Lead: отвечаю за архитектуру, техническую стратегию и стабильность продукта.',
          highlights: [
            'Проектирование end-to-end архитектуры: клиентская часть на React/TypeScript и серверные сервисы на Node.js / Express.',
            'Техлидство команды последние 3 года: декомпозиция сложных задач, технические решения, код-ревью и развитие инженерных практик.',
            'Оптимизация производительности, надёжности и поддерживаемости критичных пользовательских сценариев.',
          ],
          stack: ['TypeScript', 'React.js', 'Node.js', 'Express.js', 'ECMAScript', 'Webpack', 'SASS'],
        },
        {
          id: 'yandex-mentor',
          company: 'Yandex.Practikum',
          companyBadge: 'YP',
          accent: '#8b5cf6',
          role: 'Ментор (Mentor at Yandex.Practikum)',
          type: 'Part-time',
          period: 'Апр 2020 — настоящее время',
          duration: '6+ лет',
          location: 'Remote',
          category: 'mentorship',
          current: true,
          summary:
            'Долгосрочное сопровождение студентов и начинающих разработчиков: передача практического опыта, мотивация и помощь в профессиональном росте.',
          highlights: [
            'Детальный разбор кода, архитектуры учебных и портфолио-проектов.',
            'Помощь в освоении фронтенд-стека, HTML/CSS, JavaScript и основ бэкенда (MongoDB).',
            'Поддержка в прохождении сложных тем, сохранении фокуса и выходе на первую работу.',
          ],
          stack: ['HTML / CSS', 'JavaScript', 'React', 'MongoDB', 'Code Review', 'Mentoring'],
        },
        {
          id: 'unlimint-lead',
          company: 'Unlimint',
          companyBadge: 'UN',
          accent: '#22d3ee',
          role: 'Frontend Team Lead → Frontend Engineer',
          type: 'Full-time',
          period: 'Ноя 2020 — Ноя 2022',
          duration: '2 года 1 мес',
          location: 'Remote / Fintech',
          category: 'engineering',
          summary:
            'За 3 месяца вырос из Frontend Engineer до Frontend Team Lead (Фев 2021 — Ноя 2022). Руководил фронтенд-разработкой финтех-продуктов и поддерживал высокий стандарт качества кода.',
          highlights: [
            'Лидирование фронтенд-команды, декомпозиция задач и выстраивание процессов разработки.',
            'Развитие клиентской архитектуры на TypeScript, React + hooks, Redux и Apollo/GraphQL.',
            'Внедрение и поддержка тестового покрытия на Jest и React Testing Library.',
          ],
          stack: [
            'TypeScript',
            'React + Hooks',
            'Redux',
            'Apollo',
            'GraphQL',
            'SCSS / BEM',
            'Jest',
            'RTL',
            'Webpack',
          ],
        },
        {
          id: 'protocol-one',
          company: 'Protocol One',
          companyBadge: 'P1',
          accent: '#6366f1',
          role: 'Frontend Developer',
          type: 'Full-time',
          period: 'Сен 2019 — Окт 2020',
          duration: '1 год 2 мес',
          location: 'Сингапур',
          category: 'engineering',
          summary:
            'Разработка клиентских интерфейсов и административных панелей для международной продуктовой команды.',
          highlights: [
            'Создание сложных UI-модулей с использованием React Admin, Material UI и styled-components.',
            'Интеграция GraphQL API на базе Hasura и Apollo Client.',
            'Покрытие ключевой бизнес-логики тестами на Jest и React Testing Library.',
          ],
          stack: [
            'TypeScript',
            'React',
            'Redux',
            'Apollo',
            'GraphQL',
            'Hasura',
            'Material UI',
            'React Admin',
            'styled-components',
          ],
        },
        {
          id: 'mailru',
          company: 'Mail.ru Group',
          companyBadge: '@',
          accent: '#ec4899',
          role: 'Front-end Developer',
          type: 'Full-time',
          period: 'Фев 2019 — Сен 2019',
          duration: '8 мес',
          location: 'Москва, Россия · On-site',
          category: 'engineering',
          summary:
            'Разработка веб- и мобильных интерфейсов в экосистеме Mail.ru Group на современном React-стеке.',
          highlights: [
            'Работа над веб-приложениями (React + hooks, TypeScript) и мобильной разработкой на React Native.',
            'Интеграция с GraphQL/Apollo и стилизация через styled-components.',
            'Написание модульных и интеграционных тестов (Jest, React Testing Library).',
          ],
          stack: [
            'TypeScript',
            'React + Hooks',
            'React Native',
            'Redux',
            'Apollo',
            'GraphQL',
            'styled-components',
            'Webpack',
          ],
        },
        {
          id: 'car-parking',
          company: 'Car-Parking',
          companyBadge: 'CP',
          accent: '#34d399',
          role: 'Junior Frontend Developer',
          type: 'Full-time',
          period: 'Ноя 2018 — Фев 2019',
          duration: '4 мес',
          location: 'Иркутск, Россия',
          category: 'engineering',
          summary:
            'Успешный старт в коммерческой фронтенд-разработке и быстрый переход к задачам на стеке React / Redux.',
          highlights: [
            'Разработка пользовательских интерфейсов и маршрутизации на React, Redux и React Router.',
            'Работа в команде, быстрое погружение в продакшен-код и инженерные стандарты.',
          ],
          stack: ['React', 'Redux', 'React Router', 'JavaScript', 'HTML'],
        },
      ],
    },
    mentorship: {
      eyebrow: '03 / МЕНТОРСТВО',
      titleStart: 'Помогаю разработчикам',
      titleHighlight: 'расти быстрее',
      subtitle:
        'Более 6 лет менторю инженеров от первых шагов до уверенного Middle/Senior: без воды, на реальных задачах, с честным разбором кода и стратегии карьеры.',
      platforms: [
        {
          name: 'Yandex.Practikum',
          period: '2020 — сейчас',
          note: 'Наставник на курсах по фронтенд-разработке: разборы, мотивация и профессиональный рост студентов.',
          accent: '#f97316',
        },
        {
          name: 'GetMentor → OpenMentor.io',
          period: 'Многолетний опыт',
          note: 'Индивидуальное менторство разработчиков: теперь платформа вышла на международный уровень как OpenMentor.',
          accent: '#ec4899',
        },
      ],
      topicsTitle: 'С чем можно прийти на встречу',
      topics: [
        {
          icon: 'code',
          title: 'React, TypeScript и Node.js',
          description: 'Разбор fullstack-архитектуры, хуков, типизации, серверных API на Node.js и производительности.',
          accent: '#22d3ee',
        },
        {
          icon: 'git',
          title: 'Глубокое код-ревью',
          description: 'Научу писать чистый, предсказуемый код и делать аккуратные диффы, которые легко поддерживать.',
          accent: '#8b5cf6',
        },
        {
          icon: 'terminal',
          title: 'Подготовка к собеседованиям',
          description: 'Мок-интервью по фронтенду/фулстеку и JS/TS/Node.js, разбор типичных вопросов и алгоритмов.',
          accent: '#ec4899',
        },
        {
          icon: 'layers',
          title: 'Проекты для портфолио',
          description: 'Помощь с выбором, проектированием и доведением пет-проектов до уровня сильного резюме.',
          accent: '#f97316',
        },
        {
          icon: 'compass',
          title: 'Карьерный план и грейды',
          description: 'Пошаговый план перехода Junior → Middle → Senior или подготовки к роли Tech / Team Lead.',
          accent: '#34d399',
        },
        {
          icon: 'sparkles',
          title: 'Переход в IT и поддержка',
          description: 'Сам прошёл путь смены профессии в 2018-м и знаю, как не выгореть и дойти до оффера.',
          accent: '#6366f1',
        },
      ],
      ctaTitle: 'Нужен ментор или разовый разбор?',
      ctaSubtitle: 'Выберите удобный слот на GetMentor — опишите задачу, и мы проведём встречу с конкретным планом действий.',
      ctaButton: 'Записаться на GetMentor',
    },
    skills: {
      eyebrow: '04 / ТЕХНОЛОГИИ И ЭКСПЕРТИЗА',
      titleStart: 'Инструменты, на которых',
      titleHighlight: 'строю продукты',
      subtitle: 'Проверенный стек из продакшен-опыта в Yandex, Unlimint, Protocol One и Mail.ru Group.',
      legendCore: 'Основной фокус',
      groups: [
        {
          title: 'Frontend & UI',
          description: 'Быстрые, доступные и типобезопасные пользовательские интерфейсы.',
          accent: '#22d3ee',
          items: [
            { name: 'TypeScript', core: true },
            { name: 'JavaScript / ECMAScript', core: true },
            { name: 'React.js + Hooks', core: true },
            { name: 'Redux', core: true },
            { name: 'React Router' },
            { name: 'React Native' },
            { name: 'HTML5 / CSS3' },
            { name: 'Material UI' },
            { name: 'React Admin' },
          ],
        },
        {
          title: 'Backend, Data & Tooling',
          description: 'Серверная часть на Node.js, API-слои, сборка и работа с данными.',
          accent: '#8b5cf6',
          items: [
            { name: 'Node.js', core: true },
            { name: 'Express.js', core: true },
            { name: 'GraphQL', core: true },
            { name: 'Apollo Client', core: true },
            { name: 'REST API' },
            { name: 'Hasura' },
            { name: 'MongoDB' },
            { name: 'Webpack', core: true },
            { name: 'SASS / SCSS' },
            { name: 'BEM' },
            { name: 'styled-components' },
          ],
        },
        {
          title: 'Quality & Leadership',
          description: 'Надёжность систем, тестирование и техлидство команд.',
          accent: '#ec4899',
          items: [
            { name: 'Tech / Team Leadership', core: true },
            { name: 'Architecture Design', core: true },
            { name: 'Jest', core: true },
            { name: 'React Testing Library', core: true },
            { name: 'Performance Optimization', core: true },
            { name: 'Code Review', core: true },
            { name: 'Algorithms & DS' },
            { name: 'Mentoring' },
          ],
        },
      ],
    },
    education: {
      eyebrow: '05 / ОБРАЗОВАНИЕ',
      titleStart: 'Фундамент и',
      titleHighlight: 'непрерывное развитие',
      items: [
        {
          institution: 'GeekBrains · Mail.ru Group',
          degree: 'Повышение квалификации, Frontend-разработка',
          period: '2018',
          badge: 'GB',
          accent: '#22d3ee',
          note: 'Точка входа в коммерческий фронтенд: интенсивная практика и стажировка с переходом в Mail.ru Group.',
        },
        {
          institution: 'Tashkent State Technical University',
          degree: 'Степень бакалавра, Телекоммуникации',
          period: '1997 — 2001',
          badge: 'TSTU',
          accent: '#8b5cf6',
          note: 'Системное техническое образование и инженерная база в области сетей и телекоммуникаций.',
        },
      ],
    },
    contact: {
      eyebrow: '06 / СВЯЗАТЬСЯ',
      titleStart: 'Давайте создадим',
      titleHighlight: 'что\u2011то сильное вместе',
      subtitle:
        'Открыт к предложениям о сотрудничестве, Senior Fullstack / Tech Lead позициям, интересным проектам и индивидуальному менторству.',
      bullets: [
        'Senior Fullstack / Tech Lead роли (Remote)',
        'Архитектура, Node.js API и сложные UI-задачи',
        'Менторство, код-ревью и подготовка к интервью',
      ],
      primaryCta: 'Открыть LinkedIn',
      copyCta: 'Скопировать ссылку',
      copied: 'Ссылка скопирована!',
      handleNote: 'linkedin.com/in/veniamin-shitikov',
    },
    footer: {
      rights: '© 2026 Вениамин Шитиков',
      madeWith: 'Собрано на React, TypeScript & Vite',
      backToTop: 'Наверх',
    },
  },
  en: {
    meta: {
      title: 'Veniamin Shitikov — Senior Fullstack Developer & Tech Lead',
      description:
        'Senior Fullstack Developer (React, TypeScript, Node.js) and Tech Lead at Yandex, ex-Team Lead at Unlimint, ex-Mail.ru. Mentor at Yandex Practikum, GetMentor, and OpenMentor. Open to projects, roles, and mentoring.',
    },
    nav: {
      about: 'About',
      experience: 'Experience',
      mentorship: 'Mentorship',
      skills: 'Stack',
      education: 'Education',
      contact: 'LinkedIn',
    },
    hero: {
      status: 'Open to new projects, roles & mentoring',
      name: 'Veniamin',
      lastName: 'Shitikov',
      roleLine: 'Senior Fullstack Developer · Tech Lead · Mentor',
      subtitle:
        'I build complex, high-performance, and reliable web applications — from React and TypeScript interfaces to Node.js backends. Currently at Yandex (Tech Lead for the past 3 years), previously Frontend Team Lead at Unlimint and engineer at Mail.ru Group. 6+ years mentoring developers.',
      primaryCta: 'Discuss a project or role',
      secondaryCta: 'Book mentorship',
      locationLabel: 'Subotica, Serbia · Remote',
      followersLabel: '2,471 followers · 500+ LinkedIn connections',
      stats: [
        { value: '8+', label: 'years in commercial development', accent: 'cyan' },
        { value: '6+', label: 'years of mentoring experience', accent: 'violet' },
        { value: '~5', label: 'yrs as Tech / Team Lead', accent: 'magenta' },
        { value: '31+', label: 'core technologies & practices', accent: 'amber' },
      ],
      portraitCaption: 'Veniamin Shitikov',
      portraitMeta: 'Yandex · Ex-Unlimit · Ex-Mail.ru',
      floatingChips: {
        top: 'React · TS · Node.js',
        bottom: 'OpenMentor · Practikum',
      },
    },
    marquee: [
      'React.js',
      'TypeScript',
      'Node.js',
      'ECMAScript',
      'Express.js',
      'Redux',
      'GraphQL',
      'Apollo',
      'REST API',
      'Webpack',
      'Jest',
      'React Testing Library',
      'React Native',
      'SCSS / BEM',
      'styled-components',
      'Hasura',
      'Material UI',
      'MongoDB',
      'System Design',
      'Mentorship',
    ],
    about: {
      eyebrow: '01 / ABOUT ME',
      titleStart: 'Engineering rigor for',
      titleHighlight: 'full-stack systems',
      lead:
        'My focus is predictable architecture, rock-solid performance, and a clean-code culture across client and server that helps teams move fast without unnecessary risk.',
      cards: {
        missionTitle: 'How I can help',
        missionBody:
          'I design and ship scalable web applications end-to-end — from React and TypeScript UIs to Node.js APIs and backend services. Comfortable both diving deep into complex code and performance bottlenecks, and leading teams through clear architecture, reviews, and coaching.',
        approachTitle: 'My code review & engineering principle',
        approachQuote: '“Hold the rocket launch. Show me the diff first.”',
        approachBody:
          'I like finding the true root cause, verifying hypotheses with proof, and keeping fixes focused rather than mixing in drive-by changes. A convincing story never replaces verification.',
        approachTags: ['Root Cause', 'Clean Diff', 'Performance First', 'Reliability'],
        locationTitle: 'Location & setup',
        locationCity: 'Subotica, Serbia',
        locationSub: 'Working remotely with distributed teams worldwide (CET timezone).',
        languagesTitle: 'Languages',
        languages: [
          { name: 'Russian', level: 'Native / Professional' },
          { name: 'English', level: 'Working proficiency' },
        ],
        impactTitle: 'Community',
        impactValue: '2,471',
        impactSub: 'followers on LinkedIn sharing full-stack & mentoring insights',
      },
    },
    experience: {
      eyebrow: '02 / EXPERIENCE',
      titleStart: 'Track record across',
      titleHighlight: 'product teams',
      subtitle:
        'From Junior Developer to Team Lead, Tech Lead, and Senior Fullstack Engineer across international and major tech companies.',
      filters: [
        { id: 'all', label: 'All roles' },
        { id: 'engineering', label: 'Engineering' },
        { id: 'mentorship', label: 'Mentorship' },
      ],
      currentBadge: 'Present',
      items: [
        {
          id: 'yandex-senior',
          company: 'Yandex',
          companyBadge: 'Y',
          accent: '#f97316',
          role: 'Senior Fullstack Developer · Tech Lead',
          type: 'Full-time',
          period: 'Nov 2022 — Present',
          duration: '4+ yrs (3 yrs Tech Lead)',
          location: 'Serbia · Remote',
          category: 'engineering',
          current: true,
          summary:
            'Fullstack engineering of complex, high-scale web applications with React, TypeScript, and Node.js. Serving as Tech Lead for the past 3 years: owning architecture, technical direction, and reliability.',
          highlights: [
            'Designing end-to-end architecture across React/TypeScript frontends and Node.js / Express backend services.',
            'Acting as Tech Lead for the past 3 years: decomposing complex initiatives, guiding technical decisions, code reviews, and engineering standards.',
            'Optimizing runtime performance, reliability, and maintainability of critical user flows.',
          ],
          stack: ['TypeScript', 'React.js', 'Node.js', 'Express.js', 'ECMAScript', 'Webpack', 'SASS'],
        },
        {
          id: 'yandex-mentor',
          company: 'Yandex.Practikum',
          companyBadge: 'YP',
          accent: '#8b5cf6',
          role: 'Mentor at Yandex.Practikum',
          type: 'Part-time',
          period: 'Apr 2020 — Present',
          duration: '6+ yrs',
          location: 'Remote',
          category: 'mentorship',
          current: true,
          summary:
            'Long-term mentorship for aspiring and junior developers: sharing practical experience, motivation, and guidance for sustainable career growth.',
          highlights: [
            'In-depth reviews of code structure and portfolio projects.',
            'Helping students master HTML/CSS, JavaScript, React, and foundational backend tooling (MongoDB).',
            'Coaching engineers through challenging milestones toward their first industry role.',
          ],
          stack: ['HTML / CSS', 'JavaScript', 'React', 'MongoDB', 'Code Review', 'Mentoring'],
        },
        {
          id: 'unlimint-lead',
          company: 'Unlimint',
          companyBadge: 'UN',
          accent: '#22d3ee',
          role: 'Frontend Team Lead → Frontend Engineer',
          type: 'Full-time',
          period: 'Nov 2020 — Nov 2022',
          duration: '2 yrs 1 mo',
          location: 'Remote / Fintech',
          category: 'engineering',
          summary:
            'Promoted from Frontend Engineer to Frontend Team Lead in 3 months (Feb 2021 — Nov 2022). Led frontend delivery for fintech products while keeping code quality high.',
          highlights: [
            'Led the frontend engineering team, task decomposition, and delivery workflows.',
            'Built client architecture using TypeScript, React + hooks, Redux, and Apollo/GraphQL.',
            'Maintained automated testing standards with Jest and React Testing Library.',
          ],
          stack: [
            'TypeScript',
            'React + Hooks',
            'Redux',
            'Apollo',
            'GraphQL',
            'SCSS / BEM',
            'Jest',
            'RTL',
            'Webpack',
          ],
        },
        {
          id: 'protocol-one',
          company: 'Protocol One',
          companyBadge: 'P1',
          accent: '#6366f1',
          role: 'Frontend Developer',
          type: 'Full-time',
          period: 'Sep 2019 — Oct 2020',
          duration: '1 yr 2 mos',
          location: 'Singapore',
          category: 'engineering',
          summary:
            'Developed customer-facing interfaces and internal admin platforms for an international product team.',
          highlights: [
            'Built complex UI modules with React Admin, Material UI, and styled-components.',
            'Integrated GraphQL APIs powered by Hasura and Apollo Client.',
            'Covered core business logic with Jest and React Testing Library tests.',
          ],
          stack: [
            'TypeScript',
            'React',
            'Redux',
            'Apollo',
            'GraphQL',
            'Hasura',
            'Material UI',
            'React Admin',
            'styled-components',
          ],
        },
        {
          id: 'mailru',
          company: 'Mail.ru Group',
          companyBadge: '@',
          accent: '#ec4899',
          role: 'Front-end Developer',
          type: 'Full-time',
          period: 'Feb 2019 — Sep 2019',
          duration: '8 mos',
          location: 'Moscow, Russia · On-site',
          category: 'engineering',
          summary:
            'Engineered web and mobile experiences inside the Mail.ru Group ecosystem on a modern React stack.',
          highlights: [
            'Delivered features across web apps (React + hooks, TypeScript) and React Native.',
            'Connected GraphQL/Apollo data layers and styled interfaces with styled-components.',
            'Wrote unit and integration tests using Jest and React Testing Library.',
          ],
          stack: [
            'TypeScript',
            'React + Hooks',
            'React Native',
            'Redux',
            'Apollo',
            'GraphQL',
            'styled-components',
            'Webpack',
          ],
        },
        {
          id: 'car-parking',
          company: 'Car-Parking',
          companyBadge: 'CP',
          accent: '#34d399',
          role: 'Junior Frontend Developer',
          type: 'Full-time',
          period: 'Nov 2018 — Feb 2019',
          duration: '4 mos',
          location: 'Irkutsk, Russia',
          category: 'engineering',
          summary:
            'First commercial frontend engineering role focused on rapid growth with React and Redux.',
          highlights: [
            'Built UI views and client-side routing with React, Redux, and React Router.',
            'Collaborated closely with the team on production code and best practices.',
          ],
          stack: ['React', 'Redux', 'React Router', 'JavaScript', 'HTML'],
        },
      ],
    },
    mentorship: {
      eyebrow: '03 / MENTORSHIP',
      titleStart: 'Helping engineers',
      titleHighlight: 'level up faster',
      subtitle:
        'Over 6 years of mentoring developers from first steps to confident Middle/Senior engineers — practical feedback, honest code reviews, and clear career strategy.',
      platforms: [
        {
          name: 'Yandex.Practikum',
          period: '2020 — Present',
          note: 'Frontend course mentor focused on code reviews, motivation, and real-world engineering habits.',
          accent: '#f97316',
        },
        {
          name: 'GetMentor → OpenMentor.io',
          period: 'Multi-year mentor',
          note: '1-on-1 developer mentoring that grew internationally from GetMentor into OpenMentor.',
          accent: '#ec4899',
        },
      ],
      topicsTitle: 'How we can work together',
      topics: [
        {
          icon: 'code',
          title: 'React, TypeScript & Node.js',
          description: 'Full-stack architecture, hooks, strong typing, Node.js APIs, and web performance tuning.',
          accent: '#22d3ee',
        },
        {
          icon: 'git',
          title: 'Deep Code Reviews',
          description: 'Practical feedback to write clean, reliable code and ship focused, maintainable diffs.',
          accent: '#8b5cf6',
        },
        {
          icon: 'terminal',
          title: 'Interview Preparation',
          description: 'Mock frontend/fullstack & JS/TS/Node.js interviews, core theory breakdowns, and algorithms.',
          accent: '#ec4899',
        },
        {
          icon: 'layers',
          title: 'Portfolio Projects',
          description: 'Guidance on scoping, building, and polishing projects that stand out to hiring teams.',
          accent: '#f97316',
        },
        {
          icon: 'compass',
          title: 'Career Roadmap & Growth',
          description: 'Clear plan for moving Junior → Middle → Senior or stepping into a Tech / Team Lead role.',
          accent: '#34d399',
        },
        {
          icon: 'sparkles',
          title: 'Career Switch Support',
          description: 'Having transitioned into software engineering in 2018 myself, I help navigate the journey sustainably.',
          accent: '#6366f1',
        },
      ],
      ctaTitle: 'Looking for a mentor or focused review?',
      ctaSubtitle: 'Book a session directly on OpenMentor — share your goal and we’ll build a clear action plan.',
      ctaButton: 'Book on OpenMentor',
    },
    skills: {
      eyebrow: '04 / TECH STACK & EXPERTISE',
      titleStart: 'Tools I use to',
      titleHighlight: 'ship reliable products',
      subtitle: 'Battle-tested stack honed across Yandex, Unlimint, Protocol One, and Mail.ru Group.',
      legendCore: 'Core focus',
      groups: [
        {
          title: 'Frontend & UI',
          description: 'Fast, accessible, and type-safe user interfaces.',
          accent: '#22d3ee',
          items: [
            { name: 'TypeScript', core: true },
            { name: 'JavaScript / ECMAScript', core: true },
            { name: 'React.js + Hooks', core: true },
            { name: 'Redux', core: true },
            { name: 'React Router' },
            { name: 'React Native' },
            { name: 'HTML5 / CSS3' },
            { name: 'Material UI' },
            { name: 'React Admin' },
          ],
        },
        {
          title: 'Backend, Data & Tooling',
          description: 'Node.js backends, API layers, build tooling, and data stores.',
          accent: '#8b5cf6',
          items: [
            { name: 'Node.js', core: true },
            { name: 'Express.js', core: true },
            { name: 'GraphQL', core: true },
            { name: 'Apollo Client', core: true },
            { name: 'REST API' },
            { name: 'Hasura' },
            { name: 'MongoDB' },
            { name: 'Webpack', core: true },
            { name: 'SASS / SCSS' },
            { name: 'BEM' },
            { name: 'styled-components' },
          ],
        },
        {
          title: 'Quality & Leadership',
          description: 'System reliability, testing discipline, and technical leadership.',
          accent: '#ec4899',
          items: [
            { name: 'Tech / Team Leadership', core: true },
            { name: 'Architecture Design', core: true },
            { name: 'Jest', core: true },
            { name: 'React Testing Library', core: true },
            { name: 'Performance Optimization', core: true },
            { name: 'Code Review', core: true },
            { name: 'Algorithms & DS' },
            { name: 'Mentoring' },
          ],
        },
      ],
    },
    education: {
      eyebrow: '05 / EDUCATION',
      titleStart: 'Foundation and',
      titleHighlight: 'continuous learning',
      items: [
        {
          institution: 'GeekBrains · Mail.ru Group',
          degree: 'Professional Retraining, Frontend Development',
          period: '2018',
          badge: 'GB',
          accent: '#22d3ee',
          note: 'Launchpad into commercial frontend engineering through intensive practice leading directly to Mail.ru Group.',
        },
        {
          institution: 'Tashkent State Technical University',
          degree: "Bachelor's Degree, Telecommunications",
          period: '1997 — 2001',
          badge: 'TSTU',
          accent: '#8b5cf6',
          note: 'Strong engineering and systems background in communications and technical fundamentals.',
        },
      ],
    },
    contact: {
      eyebrow: '06 / GET IN TOUCH',
      titleStart: 'Let’s build',
      titleHighlight: 'something great together',
      subtitle:
        'Open to Senior Fullstack / Tech Lead opportunities, challenging end-to-end web projects, and 1-on-1 mentorship.',
      bullets: [
        'Senior Fullstack / Tech Lead roles (Remote)',
        'Architecture, Node.js APIs & complex UI delivery',
        'Mentorship, code reviews & interview prep',
      ],
      primaryCta: 'Connect on LinkedIn',
      copyCta: 'Copy profile link',
      copied: 'Link copied!',
      handleNote: 'linkedin.com/in/veniamin-shitikov',
    },
    footer: {
      rights: '© 2026 Veniamin Shitikov',
      madeWith: 'Built with React, TypeScript & Vite',
      backToTop: 'Back to top',
    },
  },
};
