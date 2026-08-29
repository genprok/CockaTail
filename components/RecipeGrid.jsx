import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ drinks, onOpen, isFavorite, onToggleFavorite }) {
  if (drinks.length === 0) {
    return (
      <div className="grid">
        <div className="empty-state">
          No recipes match that search. Try a different spirit or ingredient.
        </div>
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
        />
      ))}
    </div>
  );
}
