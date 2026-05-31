import { Restaurant } from "@/types";

type ListOfRestaurantsProps = {
  restaurants: Restaurant[];
};

const PRICE_MAP: Record<string, string> = {
  PRICE_LEVEL_FREE: "Free",
  PRICE_LEVEL_INEXPENSIVE: "$",
  PRICE_LEVEL_MODERATE: "$$",
  PRICE_LEVEL_EXPENSIVE: "$$$",
  PRICE_LEVEL_VERY_EXPENSIVE: "$$$$",
};

function formatCuisine(types: string[]): string {
  const exclude = ["restaurant", "food", "point_of_interest", "establishment"];
  const cleaned = types
    .filter((t) => !exclude.some((e) => t === e))
    .map((t) => t.replace(/_restaurant|_food/g, "").replace(/_/g, " "))
    .slice(0, 2);
  return cleaned.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(" · ");
}

export default function LikedRestaurants({
  restaurants,
}: ListOfRestaurantsProps) {
  return (
    <>
      <div className="flex flex-row w-full justify-between items-center">
        <p>MATCHES</p>
        <span
          className="px-3 py-1 rounded-3xl"
          style={{
            background: "var(--border)",
            color: "var(--fg-muted)",
          }}
        >
          {restaurants.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {restaurants.map((r) => (
          <div
            key={r.id}
            className="flex flex-row items-center gap-4 p-4 rounded-3xl"
            style={{
              background: "var(--bg-card)",
            }}
          >
            {/* Thumbnail */}
            <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
              {/* <div className="h-full aspect-square rounded-lg overflow-hidden shrink-0"> */}
              {r.photoUrl && (
                <img
                  src={r.photoUrl}
                  alt={r.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <p
                className="font-medium truncate"
                style={{ color: "var(--fg)" }}
              >
                {r.name}
              </p>

              {/* Cuisine tags */}
              {r.cuisine.length > 0 && (
                <p
                  className="truncate uppercase"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {formatCuisine(r.cuisine)}
                </p>
              )}

              {/* Rating · Price · Open */}
              <div
                className="flex flex-row w-full justify-center items-center gap-2"
                style={{ color: "var(--fg-muted)" }}
              >
                {r.rating && <span>★ {r.rating}</span>}
                {r.priceLevel && (
                  <>
                    <span>·</span>
                    <span>{PRICE_MAP[r.priceLevel]}</span>
                  </>
                )}
                {r.openNow !== null && (
                  <>
                    <span>·</span>
                    <span
                      style={{
                        color: r.openNow
                          ? "var(--accent-green)"
                          : "var(--accent)",
                      }}
                    >
                      {r.openNow ? "Open" : "Closed"}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
