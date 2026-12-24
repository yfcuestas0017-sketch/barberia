// Selector de hora en formato de 12 h. Recibe y entrega el valor como "HH:MM" (24 h),
// así el backend y la base de datos no cambian.
const pad = (n) => String(n).padStart(2, "0");

function TimeSelect({ name, value, onChange }) {
  const [h, m] = value.split(":").map(Number);
  const hour = h % 12 || 12;
  const period = h < 12 ? "AM" : "PM";

  const emit = (newHour, newMinute, newPeriod) => {
    const h24 = (Number(newHour) % 12) + (newPeriod === "PM" ? 12 : 0);
    onChange({ target: { name, value: `${pad(h24)}:${pad(newMinute)}` } });
  };

  return (
    <div className="time-select">
      <select aria-label="Hora" value={hour} onChange={(e) => emit(e.target.value, m, period)}>
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
      <select aria-label="Minutos" value={m} onChange={(e) => emit(hour, Number(e.target.value), period)}>
        {Array.from({ length: 60 }, (_, i) => i).map((n) => (
          <option key={n} value={n}>{pad(n)}</option>
        ))}
      </select>
      <select aria-label="AM o PM" value={period} onChange={(e) => emit(hour, m, e.target.value)}>
        <option value="AM">AM</option>
        <option value="PM">PM</option>
      </select>
    </div>
  );
}

export default TimeSelect;
