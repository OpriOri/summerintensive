import {
  BriefcaseBusiness,
  CalendarDays,
  Laptop,
  MessageCircle,
  Star,
  UserRound,
  Users,
} from "lucide-react";
import faqBackground from "../../assets/faqsectionbg.webp";
import { contactLinks } from "../../data/contact";
import { faqItems } from "../../data/regularPrograms";
import "./FAQSection.css";

const faqIconMap = {
  briefcase: BriefcaseBusiness,
  calendar: CalendarDays,
  laptop: Laptop,
  star: Star,
  user: UserRound,
  users: Users,
};

function FAQCard({ item }) {
  const Icon = faqIconMap[item.icon] || MessageCircle;

  return (
    <article className={`faqCard faqCard-${item.accent}`}>
      <span className="faqCardIcon" aria-hidden="true">
        <Icon size={30} strokeWidth={1.9} />
      </span>
      <div>
        <h3>{item.question}</h3>
        <p>{item.answer}</p>
      </div>
    </article>
  );
}

export function FAQSection() {
  return (
    <section className="faqSection" id="faq" style={{ "--faq-bg": `url(${faqBackground})` }}>
      <div className="faqShell">
        <div className="faqHero">
          <div className="faqHeading">
            <span className="faqBadge">
              <MessageCircle size={18} />
              Родители спрашивают
            </span>
            <h2>Отвечаем на важные вопросы</h2>
            <p>
              Мы знаем, как важно чувствовать уверенность, когда речь идёт о развитии вашего ребёнка. Вот ответы на то,
              что больше всего волнует родителей.
            </p>
          </div>
        </div>

        <div className="faqCardsGrid">
          {faqItems.map((item) => (
            <FAQCard item={item} key={item.id} />
          ))}
        </div>

        <div className="faqChatCard">
          <div>
            <h3>Остались вопросы?</h3>
            <p>Мы с радостью ответим в чате и поможем подобрать программу.</p>
          </div>
          <a className="faqChatButton" href={contactLinks.max}>
            Написать в Max
          </a>
        </div>
      </div>
    </section>
  );
}
