import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { summerPrograms } from "../../data/summerPrograms";
import "./ProgramCatalog.css";

function ProgramCard({ program }) {
  return (
    <article className={`programCard programCard-${program.tone}`}>
      <div className="programMedia">
        <div className="programIntro">
          <span>{program.age}</span>
          <h3>{program.title}</h3>
          <p>{program.description}</p>
        </div>
        <img src={program.image} alt="" />
      </div>

      <div className="programBody">
        <ul className="featureList">
          {program.features.map((feature) => (
            <li key={feature}>
              <ShieldCheck size={18} />
              {feature}
            </li>
          ))}
        </ul>

        <div className="locationGrid">
          {program.locations.map((location) => (
            <div className="locationItem" key={`${location.city}-${location.dates}`}>
              <MapPin size={22} />
              <div>
                <strong>{location.city}</strong>
                <small>{location.address}</small>
                <p>{location.dates}</p>
                <p>{location.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`priceGrid priceCount-${program.prices.length}`}>
          {program.prices.map((price) => (
            <div className="priceItem" key={price.label}>
              <span>{price.label}</span>
              <strong>{price.value}</strong>
            </div>
          ))}
        </div>

        <a className="programButton" href="#lead">
          Подробнее о программе
          <ArrowRight size={24} />
        </a>
      </div>
    </article>
  );
}

export function ProgramCatalog() {
  return (
    <section className="programsSection" id="programs">
      <div className="programsPanel">
        <div className="sectionHeading">
          <h2>Выберите программу</h2>
          <p>Две крутые программы, десятки новых навыков и море впечатлений этим летом</p>
        </div>

        <div className="programCards">
          {summerPrograms.map((program) => (
            <ProgramCard program={program} key={program.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
