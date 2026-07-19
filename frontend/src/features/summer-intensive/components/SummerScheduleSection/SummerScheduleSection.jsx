import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, MapPin, Navigation } from "lucide-react";
import {
  summerScheduleFacts,
  summerScheduleLessons,
  summerScheduleLocation,
  summerSchedulePackages,
  summerScheduleWeekPackage,
} from "../../data/summerSchedule";
import { LeadFormModal } from "../LeadFormModal/LeadFormModal";
import { ScheduleLessonCard } from "./ScheduleLessonCard";
import { SchedulePricing } from "./SchedulePricing";
import "./SummerScheduleSection.css";

const SCHEDULE_SELECTION_KEY = "summer-intensive-schedule-selection";

function readSavedSelection() {
  if (typeof window === "undefined") {
    return { bookingMode: "day", lessonIds: [] };
  }

  try {
    const savedSelection = JSON.parse(window.localStorage.getItem(SCHEDULE_SELECTION_KEY));
    const knownLessonIds = new Set(summerScheduleLessons.map((lesson) => lesson.id));
    const lessonIds = Array.isArray(savedSelection?.lessonIds)
      ? savedSelection.lessonIds.filter((lessonId) => knownLessonIds.has(lessonId))
      : [];

    const bookingMode = savedSelection?.bookingMode === "week" ? "week" : "day";

    return {
      bookingMode,
      lessonIds: bookingMode === "week" ? summerScheduleLessons.map((lesson) => lesson.id) : lessonIds,
    };
  } catch {
    return { bookingMode: "day", lessonIds: [] };
  }
}

export function SummerScheduleSection() {
  const [selection, setSelection] = useState(readSavedSelection);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  const selectedLessons = useMemo(
    () => summerScheduleLessons.filter((lesson) => selection.lessonIds.includes(lesson.id)),
    [selection.lessonIds],
  );

  const activePackage =
    selection.bookingMode === "week"
      ? summerScheduleWeekPackage
      : summerSchedulePackages.find((item) => item.lessonCount === selectedLessons.length) || null;

  const ctaLabel = useMemo(() => {
    if (selection.bookingMode === "week") {
      return "Записаться на неделю · 15 900 ₽";
    }

    if (selectedLessons.length === 1) {
      return "Записаться на занятие · 2 000 ₽";
    }

    if (selectedLessons.length === 2) {
      return "Записаться на 2 занятия · 3 500 ₽";
    }

    if (selectedLessons.length === 3) {
      return "Записаться на весь день · 4 800 ₽";
    }

    return "Оставить заявку";
  }, [selectedLessons.length, selection.bookingMode]);

  function saveSelection(nextSelection) {
    setSelection(nextSelection);
    window.localStorage.setItem(
      SCHEDULE_SELECTION_KEY,
      JSON.stringify({ ...nextSelection, updatedAt: new Date().toISOString() }),
    );
  }

  function handleToggleLesson(lessonId) {
    const lessonIds = selection.lessonIds.includes(lessonId)
      ? selection.lessonIds.filter((currentId) => currentId !== lessonId)
      : [...selection.lessonIds, lessonId];

    saveSelection({ bookingMode: "day", lessonIds });
  }

  function handleSelectWeek() {
    const isWeekSelected = selection.bookingMode === "week";

    saveSelection({
      bookingMode: isWeekSelected ? "day" : "week",
      lessonIds: isWeekSelected ? [] : summerScheduleLessons.map((lesson) => lesson.id),
    });
  }

  const leadProgram = {
    id: "summer-club-schedule",
    title: selection.bookingMode === "week" ? "Летние занятия на неделю" : "Летние занятия в РОББО Клубе",
    accent: "purple",
    locationFieldLabel: "Место проведения",
    locations: [
      {
        label: `${summerScheduleLocation.name}, ${summerScheduleLocation.address}, ${summerScheduleLocation.metro}`,
      },
    ],
  };

  const leadSelection = {
    type: "summer-schedule",
    bookingMode: selection.bookingMode,
    lessonIds: selectedLessons.map((lesson) => lesson.id),
    lessonTitles: selectedLessons.map((lesson) => lesson.title),
    price: activePackage?.summerPrice || null,
    packageId: activePackage?.id || null,
    packageLabel: activePackage?.label || null,
  };

  return (
    <section className="summerScheduleSection" id="summer-schedule">
      <div className="summerScheduleShell">
        <header className="summerScheduleHeader">
          <div className="summerScheduleTitleRow">
            <div>
              <span className="summerScheduleEyebrow">Лето в РОББО Клубе</span>
              <h2>Расписание летних занятий</h2>
            </div>
            <span className="summerScheduleJoinBadge">
              <CheckCircle2 aria-hidden="true" size={18} />
              Можно присоединиться в любой момент
            </span>
          </div>

          <div className="summerScheduleAddress">
            <span className="summerScheduleAddressIcon" aria-hidden="true">
              <MapPin size={25} />
            </span>
            <div>
              <strong>{summerScheduleLocation.name}</strong>
              <span>{summerScheduleLocation.address}</span>
              <span>{summerScheduleLocation.metro}</span>
            </div>
            <a href={summerScheduleLocation.mapUrl} rel="noreferrer" target="_blank">
              <Navigation aria-hidden="true" size={18} />
              Открыть на карте
            </a>
          </div>

          <p className="summerScheduleIntro">
            Всё лето в клубе проходят тематические занятия по 3D-моделированию, робототехнике и программированию
            в Minecraft. Дети выполняют практические задания, создают собственные проекты и применяют новые знания
            на практике.
          </p>
        </header>

        <div className="summerScheduleLayout">
          <div className="summerScheduleLessons" aria-label="Выбор летних занятий">
            {summerScheduleLessons.map((lesson) => (
              <ScheduleLessonCard
                isSelected={selection.lessonIds.includes(lesson.id)}
                key={lesson.id}
                lesson={lesson}
                onToggle={handleToggleLesson}
              />
            ))}

            <div className="summerScheduleFacts">
              <CalendarDays aria-hidden="true" size={22} />
              <ul>
                {summerScheduleFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </div>

          <SchedulePricing
            activePackageId={activePackage?.id || null}
            ctaLabel={ctaLabel}
            onSelectWeek={handleSelectWeek}
            onSubmit={() => setIsLeadFormOpen(true)}
            packages={summerSchedulePackages}
            weekPackage={summerScheduleWeekPackage}
          />
        </div>

      </div>

      <LeadFormModal
        hideProgramTitle
        isOpen={isLeadFormOpen}
        onClose={() => setIsLeadFormOpen(false)}
        program={leadProgram}
        selection={leadSelection}
      />
    </section>
  );
}
