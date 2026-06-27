import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { LeadFormModal } from "../LeadFormModal/LeadFormModal";
import { kindergartenPrograms, regularPrograms } from "../../data/regularPrograms";
import { KindergartenProgramCard } from "./KindergartenProgramCard";
import { RegularProgramCard } from "./RegularProgramCard";
import "./RegularProgramsSection.css";

function buildLeadProgram(program) {
  const lessons = program.lessons || [];
  const places = program.places || [];

  return {
    id: program.id,
    title: program.title,
    accent: program.accent || "purple",
    locations: lessons.length
      ? lessons.map((lesson) => ({
          city: lesson.title,
          dates: lesson.schedule,
        }))
      : places.map((place) => ({
          city: place.address,
          dates: place.time,
        })),
  };
}

export function RegularProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  function handleOpenLead(program) {
    setSelectedProgram(buildLeadProgram(program));
  }

  return (
    <section className="regularProgramsSection" id="regular-programs">
      <div className="regularProgramsShell">
        <div className="regularHeading">
          <span className="regularBadge">Регулярные занятия</span>
          <h2>Лето заканчивается. Развитие продолжается.</h2>
          <p>Регулярные занятия помогают детям углублять знания, развивать навыки и уверенно двигаться к своим целям.</p>
        </div>

        <div className="regularProgramsGrid">
          {regularPrograms.map((program) => (
            <RegularProgramCard key={program.id} onSelect={handleOpenLead} program={program} />
          ))}
        </div>

        <div className="regularBottomGrid">
          {kindergartenPrograms.map((program) => (
            <KindergartenProgramCard key={program.id} onSelect={handleOpenLead} program={program} />
          ))}

          <div className="regularCtaCard">
            <div className="regularCtaIcon" aria-hidden="true">
              <span>
                <i />
                <i />
                <i />
              </span>
            </div>
            <div>
              <h3>Не знаете, что выбрать? Поможем подобрать занятие по возрасту и интересам.</h3>
              <p>Свяжемся с вами и подскажем лучший вариант для вашего ребёнка.</p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleOpenLead({
                  id: "regular-programs",
                  title: "Регулярные занятия",
                  accent: "purple",
                  lessons: [{ title: "Подбор программы", schedule: "Уточним удобное расписание" }],
                })
              }
            >
              Узнать стоимость
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <LeadFormModal
        isOpen={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        program={selectedProgram}
      />
    </section>
  );
}
