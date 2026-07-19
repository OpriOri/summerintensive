import { Check } from "lucide-react";

export function ScheduleLessonCard({ isSelected, lesson, onToggle }) {
  return (
    <button
      aria-pressed={isSelected}
      className={`scheduleLessonCard scheduleLessonCard-${lesson.accent} ${isSelected ? "isSelected" : ""}`}
      type="button"
      onClick={() => onToggle(lesson.id)}
    >
      <img alt="" aria-hidden="true" className="scheduleLessonBackground" src={lesson.image} />

      <span className="scheduleLessonTime">{lesson.time}</span>

      <span className="scheduleLessonCopy">
        <strong>{lesson.title}</strong>
        <span>{lesson.description}</span>
      </span>

      <span className="scheduleLessonAction">
        {isSelected && <Check aria-hidden="true" size={18} strokeWidth={3} />}
        {isSelected ? "Выбрано" : "Выбрать"}
      </span>
    </button>
  );
}
