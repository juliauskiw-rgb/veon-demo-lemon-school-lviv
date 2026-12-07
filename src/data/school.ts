// Facts only from veon/client.json and audit/source/*.md (snapshot 2026-12-07).
// Prices: audit/source/lviv-pages-seo-2026-12-07.md (course pages of /lviv).

export type Direction = "design" | "marketing" | "dev" | "management";

export interface Course {
  id: string;
  name: string;
  direction: Direction;
  /** One-line focus, taken from the course page H1. */
  focus?: string;
  lessons?: number;
  /** Full price, UAH. */
  full?: number;
  /** Price with −10% for paying the whole course at once, UAH. */
  once?: number;
  /** Monthly amount shown on the course page, UAH. */
  monthly?: number;
}

export const directions: { id: Direction; name: string }[] = [
  { id: "design", name: "Дизайн" },
  { id: "marketing", name: "Маркетинг" },
  { id: "dev", name: "Розробка" },
  { id: "management", name: "Управління" },
];

export const courses: Course[] = [
  { id: "pm-ba", name: "Project Manager + бізнес-аналітик", direction: "management", focus: "Управління IT-проєктами та бізнес-аналіз", lessons: 24, full: 13900, once: 12510, monthly: 2317 },
  { id: "graphic", name: "Графічний дизайн", direction: "design", focus: "Графічний дизайн з нуля", lessons: 22, full: 15300, once: 13770, monthly: 2550 },
  { id: "frontend", name: "Front-end: HTML, CSS + JS", direction: "dev", focus: "Верстка сайтів і основи JavaScript", lessons: 38, full: 15500, once: 13950, monthly: 2583 },
  { id: "qa", name: "QA-тестування", direction: "dev", focus: "Навчання тестувальників з нуля", lessons: 32, full: 17400, once: 15660, monthly: 2900 },
  { id: "js", name: "JavaScript", direction: "dev", focus: "Програмування на JavaScript", lessons: 30, full: 17800, once: 16020, monthly: 2967 },
  { id: "uxui", name: "UX/UI Design (Figma) + Prototyping", direction: "design", focus: "Вебдизайн, UX/UI і прототипи у Figma", lessons: 32, full: 20900, once: 18810, monthly: 3483 },
  // Courses without a price in the sources: name (and lesson count, if known) only.
  { id: "ads", name: "Реклама Google, Instagram, Facebook", direction: "marketing", lessons: 23 },
  { id: "smm", name: "SMM", direction: "marketing", lessons: 24 },
  { id: "seo", name: "SEO", direction: "marketing" },
  { id: "digital", name: "Інтернет-маркетинг", direction: "marketing" },
  { id: "tiktok", name: "TikTok", direction: "marketing" },
  { id: "motion", name: "Motion design (After Effects)", direction: "design" },
  { id: "ps-ai", name: "Photoshop та Illustrator", direction: "design" },
  { id: "java", name: "Java", direction: "dev" },
  { id: "sales", name: "IT Sales", direction: "management" },
];

export const priced = courses.filter((c) => c.full);

const min = (k: "full" | "once" | "monthly") => Math.min(...priced.map((c) => c[k] as number));
const max = (k: "full" | "once" | "monthly") => Math.max(...priced.map((c) => c[k] as number));

export const range = {
  full: [min("full"), max("full")],
  once: [min("once"), max("once")],
  monthly: [min("monthly"), max("monthly")],
} as const;

/** 13 900 with a narrow no-break space, as Ukrainian typography expects. */
export const uah = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, " ");

export const contacts = {
  phone: "+380 99 606 66 77",
  phoneHref: "tel:+380996066677",
  email: "hello@lemon.school",
  telegram: "https://t.me/Lemonschoolit_bot",
  telegramName: "@Lemonschoolit_bot",
  instagram: "https://www.instagram.com/lemon.school/",
  facebook: "https://www.facebook.com/school.lemon",
  youtube: "https://www.youtube.com/channel/UCj0B4vurniAOhLR8Ow8v4qg",
};

export const faq: { q: string; a: string }[] = [
  { q: "Чи є у школи адреса у Львові?", a: "Ні. З початку повномасштабного вторгнення, з 2022 року, школа навчає лише дистанційно. До цього вона вісім років працювала офлайн і мала чотири філії в різних містах України." },
  { q: "Як проходять заняття?", a: "Двічі на тиждень наживо в Zoom: у будні ввечері або в суботу вдень. Спілкування групи — у Telegram, записи занять і домашні завдання — на навчальній платформі." },
  { q: "Скільки людей у групі?", a: "12–15 людей на одного викладача. У групах на 15–30 людей працюють викладач і ментор." },
  { q: "Як оплатити навчання?", a: "Двома частинами, 50% + 50%, протягом перших двох занять, або всю суму одразу зі знижкою 10%. Помісячні суми вказані на сторінці кожного курсу." },
  { q: "Чи повернуть гроші, якщо я передумаю?", a: "За договором: 100%, якщо школа не виконала свої зобов'язання; 50%, якщо ти повідомив про відмову до старту." },
  { q: "Чи може перенестися старт групи?", a: "За даними школи, 98% груп стартують у заявлену дату, перенесення — не більше ніж на 14 днів. Найближчий старт уточнюйте у менеджера." },
  { q: "Який документ я отримаю?", a: "Цифровий диплом українською та англійською. Диплом має три рівні: червоний, жовтий і синій. Друкований — за запитом." },
  { q: "IT-англійська справді безкоштовна?", a: "Так. Студенти курсів безкоштовно вивчають IT-англійську на рівнях A1 і A2." },
];
