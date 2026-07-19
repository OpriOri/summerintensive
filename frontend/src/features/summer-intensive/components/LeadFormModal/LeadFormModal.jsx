import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Phone, UserRound, X } from "lucide-react";
import "./LeadFormModal.css";

const STORAGE_KEY = "summer-intensive-lead-draft";
const SELECTED_PROGRAM_KEY = "summer-intensive-selected-program";

const initialFormState = {
  parentName: "",
  phone: "",
  childAge: "",
  preferredLocation: "",
  comment: "",
};

function readSavedDraft() {
  try {
    const savedDraft = window.localStorage.getItem(STORAGE_KEY);
    return savedDraft ? JSON.parse(savedDraft) : null;
  } catch {
    return null;
  }
}

async function sendLeadRequest(payload) {
  // Endpoint integration point:
  // return fetch("/api/summer-intensive/leads", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // });
  return Promise.resolve({ ok: true, payload });
}

export function LeadFormModal({ hideProgramTitle = false, isOpen, onClose, program, selection = null }) {
  const dialogRef = useRef(null);
  const [formState, setFormState] = useState(initialFormState);
  const [status, setStatus] = useState("idle");

  const availableLocations = useMemo(() => {
    if (!program) {
      return [];
    }

    return program.locations.map((location) => location.label || `${location.city}, ${location.dates}`);
  }, [program]);

  useEffect(() => {
    if (!isOpen || !program) {
      return;
    }

    const parsedDraft = readSavedDraft();

    window.localStorage.setItem(
      SELECTED_PROGRAM_KEY,
      JSON.stringify({
        id: program.id,
        title: program.title,
        selection,
        selectedAt: new Date().toISOString(),
      }),
    );

    setFormState({
      ...initialFormState,
      ...(parsedDraft?.formState || {}),
      preferredLocation: parsedDraft?.formState?.preferredLocation || availableLocations[0] || "",
    });
    setStatus("idle");

    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });
  }, [availableLocations, isOpen, program, selection]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("leadModalOpen");
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("leadModalOpen");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !program) {
    return null;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextState = { ...formState, [name]: value };

    setFormState(nextState);
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        formState: nextState,
        programId: program.id,
        selection,
        updatedAt: new Date().toISOString(),
      }),
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    const payload = {
      parent: {
        name: formState.parentName.trim(),
        phone: formState.phone.trim(),
      },
      child: {
        age: formState.childAge,
      },
      program: {
        id: program.id,
        title: program.title,
        preferredLocation: formState.preferredLocation,
        selection,
      },
      comment: formState.comment.trim(),
      source: "summer-intensive-landing",
      createdAt: new Date().toISOString(),
    };

    window.localStorage.setItem(SELECTED_PROGRAM_KEY, JSON.stringify(payload.program));
    window.localStorage.setItem("summer-intensive-last-lead", JSON.stringify(payload));

    await sendLeadRequest(payload);
    setStatus("success");
  }

  return (
    <div className="leadModalLayer" role="presentation">
      <button className="leadModalBackdrop" type="button" aria-label="Закрыть форму" onClick={onClose} />

      <section
        className={`leadModal leadModal-${program.accent}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="leadModalTitle"
        ref={dialogRef}
        tabIndex="-1"
      >
        <button className="leadModalClose" type="button" aria-label="Закрыть форму" onClick={onClose}>
          <X size={22} />
        </button>

        <div className={`leadModalHeader ${hideProgramTitle ? "leadModalHeaderSingleTitle" : ""}`}>
          <span className="leadModalIcon">
            {status === "success" ? <CheckCircle2 size={28} /> : <UserRound size={28} />}
          </span>
          <div>
            {!hideProgramTitle && <span className="leadModalProgram">{program.title}</span>}
            <h3 id="leadModalTitle">Оставить заявку</h3>
            <p>Оставьте контакты родителя, и мы поможем выбрать удобную группу.</p>
          </div>
        </div>

        {selection?.lessonTitles?.length > 0 && (
          <div className="leadModalSelection" aria-label="Выбранный формат занятий">
            <strong>{selection.bookingMode === "week" ? "Занятия на неделю" : "Выбранные занятия"}</strong>
            <span>{selection.lessonTitles.join(", ")}</span>
            {selection.price && <b>{new Intl.NumberFormat("ru-RU").format(selection.price)} ₽</b>}
          </div>
        )}

        {status === "success" ? (
          <div className="leadSuccess">
            <CheckCircle2 size={42} />
            <strong>Заявка сохранена</strong>
            <p>Данные готовы к отправке в будущий endpoint. Мы также сохранили выбранную программу локально.</p>
            <button className="leadSubmitButton" type="button" onClick={onClose}>
              Отлично
              <ArrowRight size={20} />
            </button>
          </div>
        ) : (
          <form className="leadForm" onSubmit={handleSubmit}>
            <label>
              <span>Имя родителя</span>
              <input
                autoComplete="name"
                name="parentName"
                onChange={handleChange}
                placeholder="Например, Анна"
                required
                value={formState.parentName}
              />
            </label>

            <label>
              <span>Телефон</span>
              <input
                autoComplete="tel"
                inputMode="tel"
                name="phone"
                onChange={handleChange}
                placeholder="+7 (___) ___-__-__"
                required
                type="tel"
                value={formState.phone}
              />
            </label>

            <div className="leadFormRow">
              <label>
                <span>Возраст ребёнка</span>
                <input
                  inputMode="numeric"
                  max="17"
                  min="5"
                  name="childAge"
                  onChange={handleChange}
                  placeholder="10"
                  type="number"
                  value={formState.childAge}
                />
              </label>

              <label>
                <span>{program.locationFieldLabel || "Город и даты"}</span>
                <select name="preferredLocation" onChange={handleChange} value={formState.preferredLocation}>
                  {availableLocations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              <span>Комментарий</span>
              <textarea
                name="comment"
                onChange={handleChange}
                placeholder="Можно указать удобное время звонка или вопрос"
                rows="3"
                value={formState.comment}
              />
            </label>

            <button className="leadSubmitButton" disabled={status === "sending"} type="submit">
              {status === "sending" ? "Сохраняем..." : "Отправить заявку"}
              <Phone size={20} />
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
