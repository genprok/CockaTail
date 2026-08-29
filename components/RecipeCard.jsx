import { TYPE_COLOR, buildBarSegments } from "@/lib/drinks";

export default function RecipeCard({ drink, onOpen }) {
  const segments = buildBarSegments(drink);

  return (
    <div className="card" onClick={() => onOpen(drink.id)}>
      <span className="card-no">No. {String(drink.id + 1).padStart(2, "0")}</span>
      <h3>{drink.name}</h3>
      <div className="tags">
        {drink.base} · {drink.method} · {drink.glass}
      </div>
      <p className="desc">{drink.desc}</p>
      <div className="mini-bar">
        {segments.map((s, i) => (
          <span key={i} style={{ width: `${s.pct}%`, background: TYPE_COLOR[s.type] }} />
        ))}
      </div>
    </div>
  );
}
