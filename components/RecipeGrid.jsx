import RecipeCard from "./RecipeCard";
import { t } from "@/lib/i18n";

export default function RecipeGrid({ drinks, onOpen, isFavorite, onToggleFavorite, lang }) {
  if (drinks.length === 0) {
    return (
      <div className="grid">
        <div className="empty-state">{t(lang, "emptyState")}</div>
      </div>
    );
  }

  return (
    <div className="grid">
      {drinks.map((d) => (
        <RecipeCard
          key={d.id}
          drink={d}
          onOpen={onOpen}
          isFavorite={isFavorite(d.id)}
          onToggleFavorite={onToggleFavorite}
          lang={lang}
        />
      ))}
    </div>
  );
}
