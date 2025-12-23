import { useMemo, useState } from "react";
import { SERVICES, type Service } from "./services";

export default function App() {
  const [selected, setSelected] = useState<Service[]>([]);

  const selectedIds = useMemo(() => new Set(selected.map((s) => s.id)), [selected]);

  const total = useMemo(() => selected.reduce((sum, s) => sum + s.price, 0), [selected]);

  const addService = (service: Service) => {
    setSelected((prev) => {
      if (prev.some((s) => s.id === service.id)) return prev; 
      return [...prev, service];
    });
  };

  const removeService = (id: string) => {
    setSelected((prev) => prev.filter((s) => s.id !== id));
  };

  const checkout = () => {

    const list = selected.map((s) => `• ${s.name} — ${s.price} ₽`).join("\n");
    alert(`Заказ оформлен (демо)\n\n${list || "—"}\n\nИтого: ${total} ₽`);
  };

  return (
    <div className="page">
      <div className="container grid">
        <section className="panel">
          <h1 className="h1">Дополнительные услуги</h1>

          <div className="list">
            {SERVICES.map((service) => {
              const isSelected = selectedIds.has(service.id);

              return (
                <div className="card" key={service.id}>
                  <div className="card__info">
                    <div className="card__title">{service.name}</div>
                    <div className="card__price">{service.price.toLocaleString("ru-RU")} ₽</div>
                  </div>

                  <button
                    className="btn"
                    onClick={() => addService(service)}
                    disabled={isSelected}
                    aria-disabled={isSelected}
                  >
                    {isSelected ? "Добавлено" : "Добавить"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="panel summary">
          <h2 className="h2">Итого</h2>

          {selected.length === 0 ? (
            <div className="muted">Пока ничего не выбрано</div>
          ) : (
            <ul className="summary__list">
              {selected.map((s) => (
                <li className="summary__item" key={s.id}>
                  <div className="summary__row">
                    <div className="summary__name">{s.name}</div>
                    <div className="summary__price">{s.price.toLocaleString("ru-RU")} ₽</div>
                  </div>

                  <button className="link" onClick={() => removeService(s.id)}>
                    Удалить
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="summary__total">
            <span>Сумма</span>
            <strong>{total.toLocaleString("ru-RU")} ₽</strong>
          </div>

          <button className="btn btn--primary" onClick={checkout} disabled={selected.length === 0}>
            Оформить заказ
          </button>
        </aside>
      </div>
    </div>
  );
}
