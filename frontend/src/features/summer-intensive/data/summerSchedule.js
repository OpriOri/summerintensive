import modelingImage from "../assets/3dmodel.jpeg";
import minecraftImage from "../assets/minecraft.jpeg";
import roboticsImage from "../assets/robo.jpeg";

export const summerScheduleLocation = {
  name: "РОББО Клуб",
  address: "ул. Партизанская, 40",
  metro: "м. Молодёжная",
  mapUrl: `https://yandex.ru/maps/?text=${encodeURIComponent("РОББО Клуб, Москва, улица Партизанская, 40")}`,
};

export const summerScheduleLessons = [
  {
    id: "3d-modeling",
    title: "3D-моделирование",
    time: "13:00–14:30",
    description: "3D-модели, подготовка к печати, практические проекты",
    accent: "purple",
    image: modelingImage,
  },
  {
    id: "robotics",
    title: "Робототехника",
    time: "14:45–16:15",
    description: "Сборка и программирование роботов, инженерные задачи",
    accent: "blue",
    image: roboticsImage,
  },
  {
    id: "minecraft-programming",
    title: "Программирование в Minecraft",
    time: "16:30–18:00",
    description: "Игровые миры, логика, код и собственные проекты",
    accent: "green",
    image: minecraftImage,
  },
];

export const summerSchedulePackages = [
  {
    id: "one-lesson",
    lessonCount: 1,
    label: "1 занятие",
    separatePrice: null,
    summerPrice: 2000,
  },
  {
    id: "two-lessons",
    lessonCount: 2,
    label: "2 занятия в день",
    separatePrice: 4000,
    summerPrice: 3500,
  },
  {
    id: "full-day",
    lessonCount: 3,
    label: "3 занятия в день",
    separatePrice: 6000,
    summerPrice: 4800,
  },
];

export const summerScheduleWeekPackage = {
  id: "full-week",
  label: "Неделя, 3 занятия ежедневно",
  separatePrice: 20000,
  summerPrice: 15900,
};

export const summerScheduleFacts = [
  "Занятия проходят по будням",
  "Можно выбрать 1, 2 или 3 занятия в день",
  "Группы формируются по возрасту и уровню",
  "Начать можно в любой момент",
];
