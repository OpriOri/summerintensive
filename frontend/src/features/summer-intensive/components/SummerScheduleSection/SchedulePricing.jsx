import { ArrowRight, Check } from "lucide-react";

function formatPrice(price) {
  return price ? `${new Intl.NumberFormat("ru-RU").format(price)} ₽` : "—";
}

export function SchedulePricing({ activePackageId, ctaLabel, onSelectWeek, onSubmit, packages, weekPackage }) {
  return (
    <aside className="schedulePricing" aria-labelledby="schedulePricingTitle">
      <div className="schedulePricingHeading">
        <div>
          <span>Стоимость</span>
          <h3 id="schedulePricingTitle">Выберите удобный формат</h3>
        </div>
        <strong>Экономия до 20%</strong>
      </div>

      <div className="schedulePriceTable" aria-label="Стоимость летних занятий">
        <div className="schedulePriceHeader">
          <span>Пакет</span>
          <span>При покупке занятий отдельно</span>
          <span>Летняя стоимость</span>
        </div>

        {packages.map((item) => (
          <div
            className={`schedulePriceRow ${activePackageId === item.id ? "isActive" : ""}`}
            key={item.id}
          >
            <span>{item.label}</span>
            <s>{formatPrice(item.separatePrice)}</s>
            <strong>{formatPrice(item.summerPrice)}</strong>
          </div>
        ))}

        <button
          aria-pressed={activePackageId === weekPackage.id}
          className={`schedulePriceRow scheduleWeekRow ${activePackageId === weekPackage.id ? "isActive" : ""}`}
          type="button"
          onClick={onSelectWeek}
        >
          <span>
            {activePackageId === weekPackage.id && <Check aria-hidden="true" size={16} />}
            {weekPackage.label}
          </span>
          <s>{formatPrice(weekPackage.separatePrice)}</s>
          <strong>{formatPrice(weekPackage.summerPrice)}</strong>
        </button>
      </div>

      <button className="scheduleSubmitButton" type="button" onClick={onSubmit}>
        <span>{ctaLabel}</span>
        <ArrowRight aria-hidden="true" size={20} />
      </button>

      <p className="scheduleWeekHint">Нажмите на недельный пакет, чтобы выбрать занятия на пять будних дней.</p>
    </aside>
  );
}
