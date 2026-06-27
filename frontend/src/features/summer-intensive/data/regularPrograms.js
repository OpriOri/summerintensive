import englishImage from "../assets/english.webp";
import programmingImage from "../assets/programming.webp";
import roboticsImage from "../assets/robocard.webp";

export const regularPrograms = [
  {
    id: "robotics",
    title: "Робототехника",
    age: "6-10 лет",
    description: "Конструируем, программируем и оживляем роботов.",
    accent: "purple",
    image: roboticsImage,
    lessons: [
      {
        title: "Базовая робототехника",
        age: "8-10 лет",
        schedule: "Ср и Пт 17:00-18:30",
      },
      {
        title: "Игровая робототехника",
        age: "6-7 лет",
        schedule: "Ср и Чт 19:00-19:45",
      },
    ],
  },
  {
    id: "game-dev",
    title: "Разработка игр",
    age: "10-14 лет",
    description: "Создаём свои игры в Roblox и Unity, изучаем логику и программирование.",
    accent: "green",
    image: programmingImage,
    lessons: [
      {
        title: "Roblox",
        age: "10-14 лет",
        schedule: "Пн 17:00-18:30",
      },
      {
        title: "Unity",
        age: "10-14 лет",
        schedule: "Пт 18:30-20:00",
      },
    ],
  },
  {
    id: "english-club",
    title: "Английский разговорный клуб",
    age: "6-14 лет",
    description: "Практикуем английский в живом общении, играх и проектах.",
    accent: "orange",
    image: englishImage,
    lessons: [
      {
        title: "Разговорная практика",
        age: "6-14 лет",
        schedule: "Расписание уточняется при записи",
      },
    ],
  },
];

export const kindergartenPrograms = [
  {
    id: "kindergarten-robotics",
    title: "Игровая робототехника в детском саду",
    age: "5-6 лет",
    places: [
      {
        address: "Д/с Ракетчиков, 4",
        time: "17:15-17:45",
      },
      {
        address: "Д/с 21, Можайское шоссе, 69",
        time: "16:20-16:50",
      },
    ],
  },
];

export const faqItems = [
  {
    id: "experience",
    icon: "user",
    accent: "purple",
    question: "Мой ребёнок никогда не программировал. Это проблема?",
    answer:
      "Нет. Мы начинаем с самых основ. Даже если ребёнок впервые за компьютером — он справится и создаст свой первый проект.",
  },
  {
    id: "first-lesson",
    icon: "briefcase",
    accent: "blue",
    question: "Что нужно взять с собой на первое занятие?",
    answer: "Только хорошее настроение! Всё оборудование и материалы мы предоставляем.",
  },
  {
    id: "result",
    icon: "laptop",
    accent: "green",
    question: "Что ребёнок сделает за 2 недели?",
    answer:
      "Создаст собственный проект — игру, мультфильм, 3D-модель или мод, который сможет показать вам и друзьям.",
  },
  {
    id: "teacher",
    icon: "users",
    accent: "yellow",
    question: "Будет ли преподаватель успевать помогать каждому?",
    answer:
      "Да. Группы небольшие — до 12 человек. Преподаватель всегда рядом и уделяет внимание каждому.",
  },
  {
    id: "interest",
    icon: "star",
    accent: "pink",
    question: "А если ребёнку не понравится программирование?",
    answer:
      "За 2 недели он попробует разные направления и роли. Это поможет понять, что действительно интересно.",
  },
  {
    id: "places",
    icon: "calendar",
    accent: "orange",
    question: "Остались свободные места?",
    answer:
      "Количество мест ограничено. Уточните наличие в группе и забронируйте место заранее.",
  },
];
