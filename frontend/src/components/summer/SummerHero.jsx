import { ArrowRight, GraduationCap, Rocket, ShieldCheck, Sparkles, Users } from "lucide-react";
import heroImage from "../../../assets/herobg.webp";
import "./SummerHero.css";

const heroStats = [
  { icon: Sparkles, label: "Готовый проект домой" },
  { icon: Users, label: "Небольшие группы" },
  { icon: GraduationCap, label: "Опытные преподаватели" },
  { icon: ShieldCheck, label: "Современные программы" },
];

function SummerHeader() {
  return (
    <header className="summerHeader" aria-label="Навигация">
      <a className="brand" href="#top" aria-label="Хочу Всё Знать">
        <span className="brandIcon">
          <Rocket size={25} strokeWidth={2.3} />
        </span>
        <span>
          <strong>Хочу Всё Знать</strong>
          <small>Образовательная сеть</small>
        </span>
      </a>

      <nav className="headerNav" aria-label="Основные разделы">
        <a href="#directions">Направления</a>
        <a href="#programs">Программы</a>
        <a href="#about">О нас</a>
        <a href="#reviews">Отзывы</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <div className="headerContact">
        <a className="phoneLink" href="tel:+79039755050">+7 (903) 975-50-50</a>
        <a className="waLink" href="https://wa.me/79039755050">Связаться в WhatsApp</a>
      </div>
    </header>
  );
}

export function SummerHero() {
  return (
    <section className="heroSection" id="top">
      <SummerHeader />

      <div className="heroContent">
        <div className="heroCopy">
          <span className="seasonPill">ЛЕТО 2026</span>
          <h1>
            Лето, после которого ребёнок скажет:
            <span>«Я сам это сделал»</span>
          </h1>
          <p>
            Летние IT-интенсивы для детей 7-14 лет. Minecraft, анимация, 3D,
            программирование и реальные проекты за 1-2 недели.
          </p>
          <a className="primaryButton" href="#programs">
            Выбрать программу
            <ArrowRight size={22} />
          </a>

          <div className="heroBenefits" aria-label="Преимущества">
            {heroStats.map(({ icon: Icon, label }) => (
              <div className="benefitItem" key={label}>
                <span>
                  <Icon size={21} />
                </span>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <img className="heroImage" src={heroImage} alt="" />
        </div>
      </div>
    </section>
  );
}
