import { ArrowRight, MapPin } from "lucide-react";
import kidsRoboticsImage from "../../assets/kidsrobo.webp";

export function KindergartenProgramCard({ onSelect, program }) {
  return (
    <article className="kindergartenCard">
      <div className="kindergartenCopy">
        <span>{program.age}</span>
        <h3>{program.title}</h3>

        <div className="kindergartenPlaces">
          {program.places.map((place) => (
            <div className="kindergartenPlace" key={`${place.address}-${place.time}`}>
              <MapPin size={18} />
              <p>
                {place.address} <strong>{place.time}</strong>
              </p>
            </div>
          ))}
        </div>

        <button className="kindergartenButton" type="button" onClick={() => onSelect(program)}>
          Узнать стоимость
          <ArrowRight size={20} />
        </button>
      </div>

      <div className="kindergartenMedia" aria-hidden="true">
        <img src={kidsRoboticsImage} alt="" />
      </div>
    </article>
  );
}
