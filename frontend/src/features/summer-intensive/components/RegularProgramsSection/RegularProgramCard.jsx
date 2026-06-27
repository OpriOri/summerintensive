import { ArrowRight } from "lucide-react";

export function RegularProgramCard({ onSelect, program }) {
  return (
    <article className={`regularProgramCard regularProgramCard-${program.accent}`}>
      <div className="regularProgramMedia">
        <img src={program.image} alt="" />
      </div>

      <div className="regularProgramBody">
        <span className="regularAge">{program.age}</span>
        <h3>{program.title}</h3>
        <p>{program.description}</p>

        <div className="regularLessons" aria-label={`Расписание: ${program.title}`}>
          {program.lessons.map((lesson) => (
            <div className="regularLesson" key={`${lesson.title}-${lesson.schedule}`}>
              <strong>{lesson.title}</strong>
              <span>{lesson.age}</span>
              <p>{lesson.schedule}</p>
            </div>
          ))}
        </div>

        <button className="regularProgramButton" type="button" onClick={() => onSelect(program)}>
          Узнать стоимость
          <ArrowRight size={20} />
        </button>
      </div>
    </article>
  );
}
