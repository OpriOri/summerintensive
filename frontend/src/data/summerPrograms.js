import animationImage from "../../assets/multasset.jpeg";
import minecraftImage from "../../assets/minecraftcart.webp";

export const summerPrograms = [
  {
    id: "minecraft",
    tone: "green",
    age: "8-14 лет",
    title: "Создай свой мод для Minecraft!",
    description:
      "Придумаем идею, создадим 3D-модели, напишем код с помощью ИИ, протестируем и соберем настоящий мод.",
    image: minecraftImage,
    features: [
      "Собственный мод (.jar-файл)",
      "3D-модели и текстуры",
      "Код с помощью нейросети",
      "Тестирование и сборка проекта",
      "Презентация и защита работы",
    ],
    locations: [
      {
        city: "Заречье",
        address: "ул. Березовая, д. 1, каб. 10",
        dates: "1-14 июля",
        time: "10:00-13:00",
      },
      {
        city: "Москва",
        address: "ул. Оршанская, 10, корп. 2",
        dates: "17-28 августа",
        time: "10:00-13:00",
      },
    ],
    prices: [
      { label: "1 неделя", value: "12 900 ₽" },
      { label: "2 недели", value: "21 900 ₽" },
    ],
  },
  {
    id: "animation",
    tone: "orange",
    age: "7-14 лет",
    title: "Создай свой мультфильм!",
    description:
      "От 2D-анимации до 3D-персонажей и спецэффектов. Каждый ребенок создаст собственный мультфильм.",
    image: animationImage,
    features: [
      "2D-анимация в векторе",
      "Покадровая анимация",
      "3D-моделирование и риг персонажей",
      "Монтаж и спецэффекты",
      "Озвучка и финальный фильм",
    ],
    locations: [
      {
        city: "Одинцово",
        address: "ул. Ракетчиков, д. 4 (СОШ N3)",
        dates: "17-28 августа",
        time: "10:00-13:00",
      },
    ],
    prices: [{ label: "2 недели", value: "21 900 ₽" }],
  },
];
