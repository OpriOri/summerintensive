import { CalendarCheck, Clock3, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";
import finalCtaBackground from "../../assets/finalctabg.webp";
import { contactLinks } from "../../data/contact";
import { LeadForm } from "./LeadForm";
import "./FinalCTASection.css";

const finalCtaPoints = [
  {
    icon: Clock3,
    title: "Подберём программу за 2 минуты",
    text: "Уточним возраст, интересы и цели ребёнка",
  },
  {
    icon: CalendarCheck,
    title: "Свободные места на лето",
    text: "Группы формируются уже сейчас",
  },
  {
    icon: MessageSquareText,
    title: "Свяжемся и ответим на вопросы",
    text: "Расскажем обо всём подробно",
  },
  {
    icon: ShieldCheck,
    title: "Ваши данные под защитой",
    text: "Мы не передаём их третьим лицам",
  },
];

export function FinalCTASection({ selectedInterest }) {
  return (
    <section className="finalCtaSection" id="final-lead">
      <div className="finalCtaShell">
        <div className="finalCtaCopy">
          <span className="finalCtaBadge">
            <Sparkles size={18} />
            Финальный шаг
          </span>
          <h2>Осталось только выбрать программу</h2>
          <p>Ответьте на несколько вопросов, и мы подберём подходящий интенсив для вашего ребёнка.</p>

          <div className="finalCtaPoints" aria-label="Что произойдёт после заявки">
            {finalCtaPoints.map(({ icon: Icon, title, text }) => (
              <div className="finalCtaPoint" key={title}>
                <span aria-hidden="true">
                  <Icon size={23} strokeWidth={1.9} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="finalCtaVisual" aria-hidden="true">
          <img src={finalCtaBackground} alt="" />
        </div>

        <div className="finalFormCard">
          <LeadForm maxLink={contactLinks.max} selectedInterest={selectedInterest} />
        </div>
      </div>
    </section>
  );
}
