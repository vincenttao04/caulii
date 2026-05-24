import { Restaurant } from "@/types";

type ListOfRestaurantsProps = {
  restaurants: Restaurant[];
};

export default function LikedRestaurants({
  restaurants,
}: ListOfRestaurantsProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {restaurants.map((restaurant) => (
        <div
          key={restaurant.id}
          className="rounded-3xl p-6"
          style={{ background: "var(--bg-card)" }}
        >
          <p className="text-left">{restaurant.name}</p>
        </div>
      ))}
    </div>
  );
}
