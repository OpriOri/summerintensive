import { useState } from "react";
import {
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
  X,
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

const detailIcons = {
  result: Gift,
  skills: Sparkles,
  format: CalendarDays,
};

function ProgramDetailsPanel({ onClose, onOpenLeadForm, program }) {
  return (
    <section
      aria-labelledby={`programDetailsTitle-${program.id}`}
      className={`programDetailsPanel programDetailsPanel-${program.accent}`}
      id={`program-details-${program.id}`}
    >
      <header className="programDetailsHeader">
        <div>
          <span className="programBadge">{program.badge}</span>
          <h3 id={`programDetailsTitle-${program.id}`}>{program.title}</h3>
          <div className="programDetailsMeta" aria-label="Возраст и длительность">
            <span>{program.age}</span>
            <span>{program.duration}</span>
          </div>
          <p>{program.description}</p>
        </div>

        <button className="programDetailsClose" type="button" aria-label="Свернуть подробности" onClick={onClose}>
          <X aria-hidden="true" size={22} />
        </button>
      </header>

      <div className="programDetailsLayout">
        <div className="programDetailsGroups">
          {program.details.map((group, index) => {
            const Icon = detailIcons[group.id] || CheckCircle2;

            return (
              <section className="programDetailsGroup" key={group.id}>
                <div className="programDetailsGroupHeading">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <Icon aria-hidden="true" size={21} />
                  <h4>{group.title}</h4>
                </div>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 aria-hidden="true" size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className="programDetailsBooking" aria-label="Расписание и стоимость">
          <div className="programDetailsBookingSection">
            <div className="programDetailsBookingTitle">
              <CalendarDays aria-hidden="true" size={21} />
              <h4>Где и когда</h4>
            </div>

            <div className="programDetailsLocations">
              {program.locations.map((location) => (
                <div className="programDetailsLocation" key={`${location.city}-${location.dates}`}>
                  <MapPin aria-hidden="true" size={18} />
                  <div>
                    <strong>{location.city}</strong>
                    <span>{location.address}</span>
                    <span>{location.dates} · {location.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="programDetailsBookingSection">
            <div className="programDetailsBookingTitle">
              <WalletCards aria-hidden="true" size={21} />
              <h4>Стоимость</h4>
            </div>

            <div className={`programDetailsPrices priceCount-${program.prices.length}`}>
              {program.prices.map((price) => (
                <div className="programDetailsPrice" key={price.label}>
                  <span>{price.label}</span>
                  <strong>{price.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <button className="programCta programDetailsCta" type="button" onClick={onOpenLeadForm}>
            Оставить заявку
            <ArrowRight aria-hidden="true" size={20} />
          </button>
        </aside>
      </div>
    </section>
  );
}

function FeaturedProgramCard({ isActive, onToggleDetails, program }) {
  return (
    <article className={`featuredProgramCard featuredProgramCard-${program.accent} ${isActive ? "isActive" : ""}`}>
      <div className="programCardFront">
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
            aria-controls={`program-details-${program.id}`}
            aria-expanded={isActive}
            className="programCta"
            type="button"
            onClick={onToggleDetails}
          >
            {isActive ? "Свернуть" : program.cta}
            <ArrowRight aria-hidden="true" size={20} />
          </button>
        </div>

        <div className="featuredProgramVisual" aria-hidden="true">
          <img src={program.image} alt="" />
        </div>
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

function ProgramSelectorSection({ activeProgramId, onOpenLeadForm, onToggleDetails }) {
  const activeProgram = featuredPrograms.find((program) => program.id === activeProgramId) || null;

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
            isActive={program.id === activeProgramId}
            key={program.id}
            onToggleDetails={() => onToggleDetails(program.id)}
            program={program}
          />
        ))}

        {activeProgram && (
          <ProgramDetailsPanel
            onClose={() => onToggleDetails(activeProgram.id)}
            onOpenLeadForm={() => onOpenLeadForm(activeProgram.id)}
            program={activeProgram}
          />
        )}
      </div>
    </>
  );
}

export function ProgramCatalog() {
  const [activeProgramId, setActiveProgramId] = useState(null);
  const [leadProgramId, setLeadProgramId] = useState(featuredPrograms[0].id);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const leadProgram = featuredPrograms.find((program) => program.id === leadProgramId) || featuredPrograms[0];

  function handleOpenLeadForm(programId) {
    setLeadProgramId(programId);
    setIsLeadFormOpen(true);
  }

  function handleToggleDetails(programId) {
    setActiveProgramId((currentProgramId) => (currentProgramId === programId ? null : programId));
  }

  return (
    <section className="programsSection" id="programs">
      <div className="programsShell">
        <ProgramSelectorSection
          activeProgramId={activeProgramId}
          onOpenLeadForm={handleOpenLeadForm}
          onToggleDetails={handleToggleDetails}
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
