import { useEffect, useState } from "react";
import { Send, ShieldCheck } from "lucide-react";

const initialLeadState = {
  parentName: "",
  childAge: "",
  contact: "",
  interest: "",
};

async function sendFinalLead(payload) {
  // Endpoint integration point:
  // return fetch("/api/summer-intensive/final-leads", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // });
  return Promise.resolve({ ok: true, payload });
}

export function LeadForm({ maxLink, selectedInterest }) {
  const [formState, setFormState] = useState(initialLeadState);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!selectedInterest) {
      return;
    }

    setFormState((currentState) => ({
      ...currentState,
      interest: selectedInterest,
    }));
  }, [selectedInterest]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((currentState) => ({ ...currentState, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");

    const payload = {
      parent: {
        name: formState.parentName.trim(),
        contact: formState.contact.trim(),
      },
      child: {
        age: formState.childAge,
      },
      interest: formState.interest || selectedInterest || "Подбор программы",
      source: "summer-intensive-final-form",
      createdAt: new Date().toISOString(),
    };

    window.localStorage.setItem("summer-intensive-final-lead", JSON.stringify(payload));
    await sendFinalLead(payload);
    setStatus("success");
  }

  return (
    <form className="finalLeadForm" onSubmit={handleSubmit}>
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
        <span>Возраст ребёнка</span>
        <select name="childAge" onChange={handleChange} required value={formState.childAge}>
          <option value="" disabled>
            Выберите возраст
          </option>
          <option value="5">5 лет</option>
          <option value="6">6 лет</option>
          <option value="7">7 лет</option>
          <option value="8">8 лет</option>
          <option value="9">9 лет</option>
          <option value="10">10 лет</option>
          <option value="11">11 лет</option>
          <option value="12">12 лет</option>
          <option value="13">13 лет</option>
          <option value="14">14 лет</option>
          <option value="15">15 лет</option>
          <option value="16">16 лет</option>
          <option value="17">17 лет</option>
        </select>
      </label>

      <label className="finalLeadFormWide">
        <span>Телефон или мессенджер</span>
        <input
          autoComplete="tel"
          inputMode="tel"
          name="contact"
          onChange={handleChange}
          placeholder="+7 или @username"
          required
          value={formState.contact}
        />
      </label>

      <label className="finalLeadFormWide">
        <span>Интерес ребёнка</span>
        <input
          name="interest"
          onChange={handleChange}
          placeholder="Например: Minecraft, роботы, 3D-моделирование..."
          value={formState.interest}
        />
      </label>

      <div className="finalLeadActions">
        <button className="finalSubmitButton" disabled={status === "sending"} type="submit">
          {status === "success" ? "Заявка сохранена" : status === "sending" ? "Отправляем..." : "Подобрать программу"}
          <Send size={18} />
        </button>

        <a className="finalMaxButton" href={maxLink}>
          Написать в Max
        </a>
      </div>

      <p className="finalLeadPrivacy">
        <ShieldCheck size={18} />
        Мы не передаём ваши данные третьим лицам
      </p>
    </form>
  );
}
