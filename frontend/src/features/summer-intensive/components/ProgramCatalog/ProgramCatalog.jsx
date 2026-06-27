import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Box,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Code2,
  Gift,
  Luggage,
  MapPin,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { LeadFormModal } from "../LeadFormModal/LeadFormModal";
import { featuredPrograms, otherDirections } from "../../data/programs";
import "./ProgramCatalog.css";

const directionIcons = {
  bot: Bot,
  code: Code2,
  cube: Box,
  luggage: Luggage,
};

function ProgramBackFace({ isFlipped, onBack, onOpenLeadForm, program }) {
  const resultItems = program.details.find((group) => group.id === "result")?.items || [];

  return (
    <div className="programCardBack" aria-hidden={!isFlipped}>
      <div className="programBackHeader">
        <button className="programBackButton" disabled={!isFlipped} type="button" onClick={onBack}>
          <ArrowLeft size={19} />
          Назад
        </button>
        <span className="programBadge">{program.badge}</span>
      </div>

      <div className="programBackIntro">
        <h3>{program.title}</h3>
        <p>{program.description}</p>
      </div>

      <div className="programBackGrid">
        <div className="programBackBlock programBackResult">
          <div className="programBackTitle">
            <Gift size={20} />
            <strong>Что ребёнок заберёт домой</strong>
          </div>
          <ul>
            {resultItems.slice(0, 3).map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="programBackBlock">
          <div className="programBackTitle">
            <CalendarDays size={20} />
            <strong>Когда и где</strong>
          </div>
          <div className="programBackLocations">
            {program.locations.map((location) => (
              <div className="programBackLocation" key={`${location.city}-${location.dates}`}>
                <MapPin size={17} />
                <div>
                  <strong>{location.city}</strong>
                  <span>{location.dates} · {location.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="programBackBlock programBackPrices">
          <div className="programBackTitle">
            <WalletCards size={20} />
            <strong>Стоимость</strong>
          </div>
          <div className={`programBackPriceGrid priceCount-${program.prices.length}`}>
            {program.prices.map((price) => (
              <div className="programBackPrice" key={price.label}>
                <span>{price.label}</span>
                <strong>{price.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button className="programCta programBackCta" disabled={!isFlipped} type="button" onClick={onOpenLeadForm}>
        Оставить заявку
        <ArrowRight size={20} />
      </button>
    </div>
  );
}

function FeaturedProgramCard({ isFlipped, onFlip, onOpenLeadForm, onReset, program }) {
  return (
    <article className={`featuredProgramCard featuredProgramCard-${program.accent} ${isFlipped ? "isFlipped" : ""}`}>
      <div className="featuredProgramCardInner">
        <div className="programCardFront" aria-hidden={isFlipped}>
          <div className="featuredProgramCopy">
            <span className="programBadge">{program.badge}</span>
            <h3>{program.title}</h3>

            <div className="programMeta" aria-label="Возраст и длительность">
              <span>{program.age}</span>
              <span>{program.duration}</span>
            </div>

            <ul className="programBullets">
              {program.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckCircle2 size={17} />
                  {bullet}
                </li>
              ))}
            </ul>

            <button
              aria-expanded={isFlipped}
              className="programCta"
              disabled={isFlipped}
              type="button"
              onClick={onFlip}
            >
              {program.cta}
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="featuredProgramVisual" aria-hidden="true">
            <img src={program.image} alt="" />
          </div>
        </div>

        <ProgramBackFace
          isFlipped={isFlipped}
          onBack={onReset}
          onOpenLeadForm={onOpenLeadForm}
          program={program}
        />
      </div>
    </article>
  );
}

function OtherDirectionCard({ direction }) {
  const Icon = directionIcons[direction.icon] || Sparkles;

  return (
    <a className="otherDirectionCard" href={direction.href}>
      <span className="directionIcon" aria-hidden="true">
        <Icon size={38} strokeWidth={2} />
      </span>
      <span className="directionText">
        <strong>{direction.title}</strong>
        <small>{direction.description}</small>
      </span>
      <ChevronRight className="directionArrow" size={22} aria-hidden="true" />
    </a>
  );
}

function ProgramSelectorSection({ flippedProgramId, onFlip, onOpenLeadForm, onReset }) {
  return (
    <>
      <div className="sectionHeading">
        <div>
          <h2>Каким станет это лето?</h2>
          <p>Выберите интенсив, который подарит ребёнку новые навыки и собственный проект.</p>
        </div>

        <div className="programHint">
          <Gift size={32} />
          <span>Каждый ребёнок забирает домой готовый проект и ценный опыт!</span>
        </div>
      </div>

      <div className="featuredProgramsGrid" aria-label="Основные интенсивы">
        {featuredPrograms.map((program) => (
          <FeaturedProgramCard
            isFlipped={program.id === flippedProgramId}
            key={program.id}
            onFlip={() => onFlip(program.id)}
            onOpenLeadForm={() => onOpenLeadForm(program.id)}
            onReset={onReset}
            program={program}
          />
        ))}
      </div>
    </>
  );
}

export function ProgramCatalog() {
  const [flippedProgramId, setFlippedProgramId] = useState(null);
  const [leadProgramId, setLeadProgramId] = useState(featuredPrograms[0].id);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const leadProgram = featuredPrograms.find((program) => program.id === leadProgramId) || featuredPrograms[0];

  function handleOpenLeadForm(programId) {
    setLeadProgramId(programId);
    setIsLeadFormOpen(true);
  }

  return (
    <section className="programsSection" id="programs">
      <div className="programsShell">
        <ProgramSelectorSection
          flippedProgramId={flippedProgramId}
          onFlip={setFlippedProgramId}
          onOpenLeadForm={handleOpenLeadForm}
          onReset={() => setFlippedProgramId(null)}
        />

        <div className="otherDirectionsSection">
          <div className="otherDirectionsHeading">
            <h3>Ищете другое направление?</h3>
            <p>В нашей образовательной сети есть программы на каждый интерес.</p>
          </div>

          <div className="otherDirectionsGrid">
            {otherDirections.map((direction) => (
              <OtherDirectionCard direction={direction} key={direction.id} />
            ))}
          </div>

          <a className="allDirectionsLink" href="https://goroda.robboclub.ru/program"> 
            <Sparkles size={22} />
            Смотреть все направления на основном сайте
            <ArrowRight size={20} />
          </a>
        </div>
      </div>

      <LeadFormModal isOpen={isLeadFormOpen} onClose={() => setIsLeadFormOpen(false)} program={leadProgram} />
    </section>
  );
}
